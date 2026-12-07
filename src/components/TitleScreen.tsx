import { useEffect, useState } from 'react';
import { BookOpen, Play, RotateCcw, X } from 'lucide-react';
import { TIER_LABELS, UI_STRINGS, t } from '../engine/localization';
import { GameState, Language, LegacySummary } from '../engine/types';
import { LanguageToggle } from './LanguageToggle';
import { PHOTO_PATHS } from './SceneArtwork';

interface TitleScreenProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  savedCareer: GameState | null;
  legacies: LegacySummary[];
  onContinueCareer: () => void;
  onStartNewSetup: () => void;
}

export function TitleScreen({
  lang,
  onChangeLang,
  savedCareer,
  legacies,
  onContinueCareer,
  onStartNewSetup,
}: TitleScreenProps) {
  const [showLegacies, setShowLegacies] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showLegacies) {
        if (e.key === 'Escape') setShowLegacies(false);
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag === 'button') return;
        e.preventDefault();
        if (savedCareer) {
          onContinueCareer();
        } else {
          onStartNewSetup();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [savedCareer, showLegacies, onContinueCareer, onStartNewSetup]);

  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0B121B] text-[#E8ECF2]">
      <img
        src={PHOTO_PATHS.dawn}
        alt="Dawn across an Indian cricket ground with red soil, coconut matting, and wooden stumps"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(11, 18, 27, 0.92) 0%, rgba(11, 18, 27, 0.72) 48%, rgba(11, 18, 27, 0.25) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 36 36"
              className="h-8 w-8 shrink-0 text-[#C9A45C]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="15" />
              <path d="M11 8.5c4.5 5 4.5 14 0 19M25 8.5c-4.5 5-4.5 14 0 19" strokeDasharray="2.5 2" />
              <path d="M18 6v24" strokeOpacity="0.45" />
            </svg>
            <span className="text-sm font-medium tracking-wide text-[#CBD4DF]">
              {t(UI_STRINGS.appSubtitle, lang)}
            </span>
          </div>

          <LanguageToggle lang={lang} onChange={onChangeLang} />
        </div>

        <section className="my-auto max-w-xl py-10">
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-[#F3F5F8] text-balance sm:text-5xl lg:text-6xl">
            {t(UI_STRINGS.appTitle, lang)}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#C2CCD8] sm:text-lg">
            {t(UI_STRINGS.tagline, lang)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {savedCareer ? (
              <>
                <button
                  type="button"
                  data-start="true"
                  onClick={onContinueCareer}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#2F6F4E] px-6 py-3 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] whitespace-nowrap shrink-0"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  {lang === 'ml'
                    ? `${savedCareer.profile.name} — ${t(UI_STRINGS.continuePrefix, lang)}`
                    : `${t(UI_STRINGS.continuePrefix, lang)} ${savedCareer.profile.name}’s Life`}
                </button>
                <button
                  type="button"
                  onClick={onStartNewSetup}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#324357] bg-[#121B26]/85 px-5 py-3 text-sm font-medium text-[#E8ECF2] transition-colors hover:bg-[#1B2736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {t(UI_STRINGS.beginNewLife, lang)}
                </button>
              </>
            ) : (
              <button
                type="button"
                data-start="true"
                onClick={onStartNewSetup}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#2F6F4E] px-6 py-3 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {t(UI_STRINGS.beginNewLife, lang)}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowLegacies(true)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#324357] bg-[#0B121B]/65 px-4 py-3 text-sm font-medium text-[#D0D8E2] transition-colors hover:bg-[#162231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
              {t(UI_STRINGS.pastLegacies, lang)} ({legacies.length})
            </button>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#233041] pt-5 text-xs text-[#A9B4C2]">
          <span>{t(UI_STRINGS.enterHint, lang)}</span>
          {savedCareer && (
            <span className="tabular-nums">
              {savedCareer.profile.name} · {t(UI_STRINGS.ageLabel, lang)} {savedCareer.age} ·{' '}
              {t(TIER_LABELS[savedCareer.stats.selectionTier], lang)}
            </span>
          )}
        </div>
      </div>

      {showLegacies && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B11]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legacies-title"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#233041] bg-[#121B26] p-6 text-[#E8ECF2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#233041] pb-4">
              <div>
                <h2 id="legacies-title" className="font-display text-2xl font-semibold">
                  {t(UI_STRINGS.pastLegacies, lang)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowLegacies(false)}
                aria-label={t(UI_STRINGS.close, lang)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-[#A9B4C2] transition-colors hover:bg-[#1A2533] hover:text-[#E8ECF2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {legacies.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-lg text-[#E8ECF2]">
                  {t(UI_STRINGS.noLegaciesTitle, lang)}
                </p>
                <p className="mt-2 text-sm text-[#A9B4C2]">
                  {t(UI_STRINGS.noLegaciesBody, lang)}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#233041]">
                {legacies.map((item) => (
                  <li key={item.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#E8ECF2]">
                        {item.playerName}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-[#8FA0B3]">
                        {t(UI_STRINGS.ageLabel, lang)} {item.finalAge} · {item.recordedAt}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#C9A45C]">
                      {t(item.endingTitle, lang)} · {t(TIER_LABELS[item.finalTier], lang)}
                    </p>
                    <p className="mt-1.5 text-xs tabular-nums text-[#A9B4C2]">
                      {item.hometown} · {item.runs.toLocaleString()} {t(UI_STRINGS.runs, lang)} ·{' '}
                      {item.internationalCaps} {t(UI_STRINGS.intlCaps, lang)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
