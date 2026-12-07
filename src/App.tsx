import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BookMarked,
  BookOpen,
  Pause,
  Users,
} from 'lucide-react';
import {
  requestCustomActionInterpretation,
  requestNextLifeEvent,
} from './engine/aiClient';
import { canRetireFromCricket, computeLegacySummary } from './engine/career';
import { TIER_LABELS, UI_STRINGS, t } from './engine/localization';
import {
  applyChoice,
  applyCustomAction,
  attachExternalNextEvent,
  completeMatchAndAdvance,
  createInitialGameState,
  getResolvedChoices,
  resolveMatchBall,
  retireAndSelectGoal,
} from './engine/narrativeEngine';
import {
  clearActiveCareer,
  loadActiveCareer,
  loadLanguagePreference,
  loadLegacies,
  saveActiveCareer,
  saveLanguagePreference,
  saveLegacy,
} from './engine/persistence';
import { STORY_NODES } from './engine/storyData';
import {
  GameState,
  Language,
  LegacySummary,
  OriginConfig,
  PostRetirementGoal,
} from './engine/types';
import { TitleScreen } from './components/TitleScreen';
import { OriginSetup } from './components/OriginSetup';
import { SceneArtwork } from './components/SceneArtwork';
import { MatchEncounterPanel } from './components/MatchEncounterPanel';
import { CompanionLedger, LedgerTab } from './components/CompanionLedger';
import { PauseModal } from './components/PauseModal';
import { PostRetirementModal } from './components/PostRetirementModal';
import { LanguageToggle } from './components/LanguageToggle';

type AppScreenState = 'title' | 'setup' | 'playing' | 'paused';
type MobileSection = 'story' | LedgerTab;

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguagePreference());
  const [savedCareer, setSavedCareer] = useState<GameState | null>(() =>
    loadActiveCareer()
  );
  const [legacies, setLegacies] = useState<LegacySummary[]>(() => loadLegacies());
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [screen, setScreen] = useState<AppScreenState>('title');
  const [desktopTab, setDesktopTab] = useState<LedgerTab>('form');
  const [mobileSection, setMobileSection] = useState<MobileSection>('story');
  const [customActionInput, setCustomActionInput] = useState('');
  const [isResolvingAction, setIsResolvingAction] = useState(false);
  const [showRetireModal, setShowRetireModal] = useState(false);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    saveLanguagePreference(nextLang);
    document.documentElement.lang = nextLang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const existing = loadActiveCareer();
      const initial =
        existing ??
        createInitialGameState({
          name: 'Arjun Menon',
          hometown: 'Kochi',
          background: 'AcademicFamily',
          role: 'OpeningBatter',
        });
      saveActiveCareer(initial);
      setSavedCareer(initial);
      setGameState(initial);
      setScreen('playing');
    }
  }, []);

  useEffect(() => {
    document.body.dataset.state = screen;
    document.body.dataset.lang = lang;
  }, [screen, lang]);

  const updateGame = useCallback((next: GameState) => {
    setGameState(next);
    setSavedCareer(next);
    saveActiveCareer(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'playing' && screen !== 'paused') return;
      const targetTag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea') return;
      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        e.preventDefault();
        if (showRetireModal) {
          setShowRetireModal(false);
          return;
        }
        setScreen((prev) => (prev === 'playing' ? 'paused' : 'playing'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, showRetireModal]);

  const handleContinueCareer = useCallback(() => {
    const loaded = loadActiveCareer();
    if (!loaded) {
      setScreen('setup');
      return;
    }
    setGameState(loaded);
    setScreen('playing');
    setMobileSection('story');
  }, []);

  const handleStartNewSetup = useCallback(() => {
    setScreen('setup');
  }, []);

  const handleStartCareer = useCallback(
    (origin: OriginConfig) => {
      const fresh = createInitialGameState(origin);
      setDesktopTab('form');
      setMobileSection('story');
      setCustomActionInput('');
      setScreen('playing');
      updateGame(fresh);
    },
    [updateGame]
  );

  const handleChoose = useCallback(
    async (choiceId: string) => {
      if (!gameState || isResolvingAction) return;
      const wasDynamic = Boolean(gameState.currentEvent);
      setIsResolvingAction(true);

      try {
        const next = applyChoice(gameState, choiceId);
        // When inside the open-ended dynamic loop (and not inside a live match), try AI narrative enrichment with deterministic fallback
        if (wasDynamic && next.currentEvent && !next.activeMatch) {
          const { event } = await requestNextLifeEvent(next);
          updateGame(attachExternalNextEvent(next, event));
        } else {
          updateGame(next);
        }
        setMobileSection('story');
      } finally {
        setIsResolvingAction(false);
      }
    },
    [gameState, isResolvingAction, updateGame]
  );

  const handleSubmitCustomAction = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!gameState || isResolvingAction) return;
      const trimmed = customActionInput.trim();
      if (!trimmed) return;

      setIsResolvingAction(true);
      try {
        const { interpretation } = await requestCustomActionInterpretation(
          gameState,
          trimmed
        );
        const result = applyCustomAction(gameState, trimmed, interpretation);
        if (!result.accepted) {
          setGameState(result.nextState);
          setSavedCareer(result.nextState);
          saveActiveCareer(result.nextState);
          return;
        }

        setCustomActionInput('');
        setMobileSection('story');
        updateGame(result.nextState);
      } finally {
        setIsResolvingAction(false);
      }
    },
    [customActionInput, gameState, isResolvingAction, updateGame]
  );

  const handleMatchTactic = useCallback(
    (actionId: string) => {
      if (!gameState) return;
      const next = resolveMatchBall(gameState, actionId);
      setGameState(next);
      setSavedCareer(next);
      saveActiveCareer(next);
    },
    [gameState]
  );

  const handleMatchContinue = useCallback(() => {
    if (!gameState) return;
    const next = completeMatchAndAdvance(gameState);
    setMobileSection('story');
    updateGame(next);
  }, [gameState, updateGame]);

  const handleConfirmPostRetirementGoal = useCallback(
    async (goal: PostRetirementGoal) => {
      if (!gameState) return;
      setShowRetireModal(false);
      setScreen('playing');
      setIsResolvingAction(true);
      try {
        const next = retireAndSelectGoal(gameState, goal);
        const { event } = await requestNextLifeEvent(next);
        updateGame(attachExternalNextEvent(next, event));
      } finally {
        setIsResolvingAction(false);
      }
    },
    [gameState, updateGame]
  );

  const handleReturnTitle = useCallback(() => {
    setScreen('title');
  }, []);

  const handleResetAndSetup = useCallback(() => {
    if (gameState && (gameState.age >= 16 || gameState.stats.matches >= 1)) {
      saveLegacy(computeLegacySummary(gameState));
      setLegacies(loadLegacies());
    }
    clearActiveCareer();
    setSavedCareer(null);
    setGameState(null);
    setCustomActionInput('');
    setScreen('setup');
  }, [gameState]);

  if (screen === 'title') {
    return (
      <TitleScreen
        lang={lang}
        onChangeLang={handleLanguageChange}
        savedCareer={savedCareer}
        legacies={legacies}
        onContinueCareer={handleContinueCareer}
        onStartNewSetup={handleStartNewSetup}
      />
    );
  }

  if (screen === 'setup' || !gameState) {
    return (
      <OriginSetup
        lang={lang}
        onChangeLang={handleLanguageChange}
        onBack={() => setScreen('title')}
        onStartCareer={handleStartCareer}
      />
    );
  }

  const currentNode = STORY_NODES[gameState.currentNodeId] ?? STORY_NODES.age_14_dawn;
  const activeScene = gameState.currentEvent;
  const sceneTitle = activeScene ? activeScene.chapterTitle : currentNode.chapterTitle;
  const sceneLocation = activeScene ? activeScene.location : currentNode.location;
  const sceneMood = activeScene ? activeScene.mood : currentNode.mood;
  const sceneArtKey = activeScene ? activeScene.scenarioKey : currentNode.id;
  const paragraphs = activeScene
    ? activeScene.paragraphs
    : currentNode.paragraphs(gameState);
  const resolvedChoices = getResolvedChoices(currentNode, gameState);
  const retireEligible = canRetireFromCricket(gameState);

  return (
    <div className="min-h-screen bg-[#0B121B] pb-20 text-[#E8ECF2] lg:pb-12">
      <header className="sticky top-0 z-30 border-b border-[#233041] bg-[#0B121B]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:h-14">
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span className="truncate font-display text-[13px] font-semibold tracking-tight text-[#F3F5F8] sm:text-lg">
              {t(UI_STRINGS.appTitle, lang)}
            </span>
            <span
              aria-hidden="true"
              className="hidden text-[#536275] sm:inline"
            >
              ·
            </span>
            <span className="hidden truncate text-xs text-[#A9B4C2] sm:inline">
              {gameState.profile.name} · {t(UI_STRINGS.ageLabel, lang)}{' '}
              <span className="font-mono tabular-nums">{gameState.age}</span> ·{' '}
              {t(TIER_LABELS[gameState.stats.selectionTier], lang)}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageToggle lang={lang} onChange={handleLanguageChange} />
            <button
              type="button"
              onClick={() => setScreen('paused')}
              aria-label={t(UI_STRINGS.menu, lang)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#2A394D] bg-[#121B26] px-3 py-1.5 text-xs font-medium text-[#E8ECF2] transition-colors hover:bg-[#1B2736] whitespace-nowrap shrink-0"
            >
              <Pause className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
              <span>{t(UI_STRINGS.menu, lang)}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-12 lg:pt-8">
        <div
          className={`space-y-6 lg:col-span-7 ${
            mobileSection === 'story' ? 'block' : 'hidden lg:block'
          }`}
        >
          {!gameState.activeMatch && (
            <SceneArtwork
              mood={sceneMood}
              nodeId={sceneArtKey}
              location={t(sceneLocation, lang)}
              seasonLabel={t(gameState.timeline.seasonTag, lang)}
            />
          )}

          <article className="rounded-xl border border-[#233041] bg-[#121B26] p-5 sm:p-7">
            <p className="text-xs font-medium text-[#C9A45C]">
              {t(sceneTitle, lang)} · {t(UI_STRINGS.ageLabel, lang)}{' '}
              <span className="font-mono tabular-nums">{gameState.age}</span>
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F3F5F8] text-balance sm:text-3xl">
              {t(sceneLocation, lang)}
            </h1>

            {gameState.lastOutcomeText && !gameState.activeMatch && (
              <div className="mt-4 rounded-lg border border-[#263446] bg-[#0F1722] px-4 py-3 text-sm leading-relaxed text-[#CBD4DF]">
                {t(gameState.lastOutcomeText, lang)}
              </div>
            )}

            <div className="mt-5 max-w-[65ch] space-y-4 text-[15px] leading-[1.75] text-[#D8E0EA] sm:text-base">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{t(paragraph, lang)}</p>
              ))}
            </div>
          </article>

          {gameState.activeMatch ? (
            <MatchEncounterPanel
              lang={lang}
              match={gameState.activeMatch}
              onSelectTactic={handleMatchTactic}
              onContinueAfterMatch={handleMatchContinue}
            />
          ) : (
            <section aria-label={t(UI_STRINGS.whatDoYouDo, lang)} className="space-y-4">
              <h2 className="text-xs font-semibold tracking-wide text-[#8FA0B3]">
                {t(UI_STRINGS.whatDoYouDo, lang)}
              </h2>
              <div className="space-y-2.5">
                {resolvedChoices.map(({ choice, unlocked, lockReason }) => (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={!unlocked || isResolvingAction}
                    onClick={() => handleChoose(choice.id)}
                    className={`group flex min-h-[58px] w-full flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${
                      unlocked && !isResolvingAction
                        ? 'border-[#233041] bg-[#121B26] hover:border-[#C9A45C] hover:bg-[#172230]'
                        : 'cursor-not-allowed border-[#1B2635] bg-[#0F1722]/60 opacity-65'
                    }`}
                  >
                    <div className="flex w-full flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#E8ECF2] group-hover:text-[#D6B46E] sm:text-[15px]">
                        {t(choice.label, lang)}
                      </span>
                      {unlocked && choice.consequenceHint && (
                        <span className="text-xs font-medium text-[#8FA0B3]">
                          {t(choice.consequenceHint, lang)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs leading-relaxed text-[#A9B4C2] sm:text-sm">
                      {unlocked
                        ? t(choice.subtext, lang)
                        : lockReason
                          ? t(lockReason, lang)
                          : ''}
                    </span>
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleSubmitCustomAction}
                className="rounded-xl border border-[#233041] bg-[#121B26] p-4"
              >
                <label
                  htmlFor="custom-action-input"
                  className="block text-xs font-medium text-[#A9B4C2]"
                >
                  {t(UI_STRINGS.customActionLabel, lang)}
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="custom-action-input"
                    type="text"
                    maxLength={220}
                    disabled={isResolvingAction}
                    value={customActionInput}
                    onChange={(e) => setCustomActionInput(e.target.value)}
                    placeholder={t(UI_STRINGS.customActionPlaceholder, lang)}
                    className="min-h-[44px] flex-1 rounded-lg border border-[#2B3A4E] bg-[#0B121B] px-3.5 py-2 text-sm text-[#F3F5F8] placeholder:text-[#657588] focus:border-[#C9A45C] focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isResolvingAction || customActionInput.trim().length < 3}
                    className="min-h-[44px] shrink-0 rounded-lg bg-[#2F6F4E] px-5 py-2 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
                  >
                    {isResolvingAction
                      ? t(UI_STRINGS.customActionProcessing, lang)
                      : t(UI_STRINGS.customActionSubmit, lang)}
                  </button>
                </div>
                {gameState.lastActionFeedback && !gameState.lastActionFeedback.accepted && (
                  <p
                    role="status"
                    className="mt-2.5 text-xs leading-relaxed text-[#E07A7A]"
                  >
                    {t(gameState.lastActionFeedback.message, lang)}
                  </p>
                )}
              </form>
            </section>
          )}
        </div>

        <div
          className={`lg:col-span-5 ${
            mobileSection !== 'story' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="lg:sticky lg:top-20">
            <div className="hidden lg:block">
              <CompanionLedger
                lang={lang}
                state={gameState}
                activeTab={desktopTab}
                onTabChange={setDesktopTab}
                canRetire={retireEligible}
                onOpenRetireModal={() => setShowRetireModal(true)}
              />
            </div>
            <div className="lg:hidden">
              {mobileSection !== 'story' && (
                <CompanionLedger
                  lang={lang}
                  state={gameState}
                  activeTab={mobileSection}
                  onTabChange={(tab) => setMobileSection(tab)}
                  canRetire={retireEligible}
                  onOpenRetireModal={() => setShowRetireModal(true)}
                  hideTabBar
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <nav
        aria-label="Mobile chronicle sections"
        className="fixed right-0 bottom-0 left-0 z-40 grid h-14 grid-cols-4 border-t border-[#233041] bg-[#0F1722]/95 backdrop-blur-xs lg:hidden"
      >
        {(
          [
            { id: 'story', label: t(UI_STRINGS.tabStory, lang), icon: BookOpen },
            { id: 'form', label: t(UI_STRINGS.tabForm, lang), icon: Activity },
            { id: 'people', label: t(UI_STRINGS.tabPeople, lang), icon: Users },
            { id: 'diary', label: t(UI_STRINGS.tabDiary, lang), icon: BookMarked },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = mobileSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMobileSection(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active ? 'text-[#C9A45C]' : 'text-[#8FA0B3]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="truncate px-1">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {screen === 'paused' && (
        <PauseModal
          lang={lang}
          onChangeLang={handleLanguageChange}
          playerName={gameState.profile.name}
          canRetire={retireEligible}
          retired={gameState.retired}
          onOpenRetireModal={() => {
            setScreen('playing');
            setShowRetireModal(true);
          }}
          onResume={() => setScreen('playing')}
          onRestart={handleResetAndSetup}
          onExitToTitle={handleReturnTitle}
        />
      )}

      {showRetireModal && (
        <PostRetirementModal
          lang={lang}
          currentGoal={gameState.postRetirementGoal}
          alreadyRetired={gameState.retired}
          onConfirmGoal={handleConfirmPostRetirementGoal}
          onClose={() => setShowRetireModal(false)}
        />
      )}
    </div>
  );
}
