import { Home, RotateCcw } from 'lucide-react';
import { TIER_LABELS, UI_STRINGS, t } from '../engine/localization';
import { STORY_NODES } from '../engine/storyData';
import { GameState, Language, Relationship } from '../engine/types';
import { LanguageToggle } from './LanguageToggle';
import { SceneArtwork } from './SceneArtwork';

interface EndingEpilogueProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  state: GameState;
  onStartAnotherLife: () => void;
  onReturnTitle: () => void;
}

export function EndingEpilogue({
  lang,
  onChangeLang,
  state,
  onStartAnotherLife,
  onReturnTitle,
}: EndingEpilogueProps) {
  const node = STORY_NODES[state.currentNodeId];
  if (!node) return null;

  const paragraphs = node.paragraphs(state);
  const closeOnes = (Object.values(state.relationships) as Relationship[]).filter(
    (r) => r.closeness >= 40
  );

  return (
    <main className="min-h-screen bg-[#0B121B] px-4 py-10 text-[#E8ECF2] sm:px-8 lg:py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex justify-end">
          <LanguageToggle lang={lang} onChange={onChangeLang} />
        </div>

        <SceneArtwork
          mood={node.mood}
          nodeId={node.id}
          location={t(node.location, lang)}
          seasonLabel={t(state.timeline.seasonTag, lang)}
        />

        <article className="rounded-xl border border-[#233041] bg-[#121B26] p-6 sm:p-8">
          <p className="text-xs font-medium text-[#C9A45C]">
            {t(node.chapterTitle, lang)} · {state.profile.name} ({state.profile.hometown})
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F3F5F8] text-balance sm:text-4xl">
            {state.endingTitle ? t(state.endingTitle, lang) : t(UI_STRINGS.appTitle, lang)}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-[1.72] text-[#D8E0EA]">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{t(p, lang)}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#233041] py-5 font-mono tabular-nums sm:grid-cols-4">
            <div>
              <span className="block text-[11px] text-[#7C8898]">TIER</span>
              <span className="mt-0.5 block font-sans text-sm font-semibold text-[#E8ECF2]">
                {t(TIER_LABELS[state.stats.selectionTier], lang)}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#7C8898]">{t(UI_STRINGS.runs, lang)}</span>
              <span className="mt-0.5 block text-lg font-semibold text-[#E8ECF2]">
                {state.stats.runs.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#7C8898]">
                {t(UI_STRINGS.intlCaps, lang)}
              </span>
              <span className="mt-0.5 block text-lg font-semibold text-[#52B080]">
                {state.stats.internationalCaps}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#7C8898]">
                {t(UI_STRINGS.dropped, lang)}
              </span>
              <span className="mt-0.5 block text-lg font-semibold text-[#E07A7A]">
                {state.stats.timesDropped}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-xs font-semibold tracking-wide text-[#8FA0B3]">
              {t(UI_STRINGS.peopleWhoStayed, lang)}
            </h2>
            {closeOnes.length > 0 ? (
              <p className="mt-2 text-sm leading-relaxed text-[#E8ECF2]">
                {closeOnes
                  .map((r) => `${t(r.name, lang)} (${t(r.relation, lang)})`)
                  .join(' · ')}
              </p>
            ) : (
              <p className="mt-2 text-sm text-[#A9B4C2]">
                {t(UI_STRINGS.nobodyClose, lang)}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              data-start="true"
              onClick={onStartAnotherLife}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#2F6F4E] px-5 py-3 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t(UI_STRINGS.beginAnotherLife, lang)}
            </button>
            <button
              type="button"
              onClick={onReturnTitle}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#324357] bg-[#0F1722] px-5 py-3 text-sm font-medium text-[#E8ECF2] transition-colors hover:bg-[#182331]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              {t(UI_STRINGS.returnToTitle, lang)}
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
