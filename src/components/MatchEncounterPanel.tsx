import { ArrowRight } from 'lucide-react';
import { UI_STRINGS, t } from '../engine/localization';
import { MATCH_ENCOUNTERS } from '../engine/matchSimulation';
import { ActiveMatchState, Language } from '../engine/types';

interface MatchEncounterPanelProps {
  lang: Language;
  match: ActiveMatchState;
  onSelectTactic: (actionId: string) => void;
  onContinueAfterMatch: () => void;
}

export function MatchEncounterPanel({
  lang,
  match,
  onSelectTactic,
  onContinueAfterMatch,
}: MatchEncounterPanelProps) {
  const config = MATCH_ENCOUNTERS[match.encounterId];
  if (!config) return null;

  const currentPhase = config.phases[match.phaseIndex];

  return (
    <section
      aria-label={t(config.title, lang)}
      className="rounded-xl border border-[#233041] bg-[#121B26] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#233041] pb-4">
        <div>
          <p className="text-xs font-medium text-[#C9A45C]">
            {config.format} · {t(UI_STRINGS.liveAtCrease, lang)}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#F3F5F8]">
            {t(config.title, lang)}
          </h2>
          <p className="mt-0.5 text-xs text-[#A9B4C2]">{t(config.subtitle, lang)}</p>
        </div>

        <div className="flex items-baseline gap-5 font-mono tabular-nums">
          <div>
            <span className="block text-[11px] text-[#7C8898]">
              {t(UI_STRINGS.score, lang)}
            </span>
            <span className="text-xl font-semibold text-[#F3F5F8]">
              {match.runsScored}
              {match.dismissed ? '' : '*'} ({match.ballsFaced}b)
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-[#7C8898]">
              {t(UI_STRINGS.target, lang)}
            </span>
            <span className="text-xl font-semibold text-[#52B080]">
              {config.targetScoreOrWickets}+
            </span>
          </div>
        </div>
      </div>

      {match.ballLog.length > 0 && (
        <div className="mt-4 space-y-2 border-b border-[#233041] pb-4">
          {match.ballLog.map((entry, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-[#A9B4C2]">
              {t(entry, lang)}
            </p>
          ))}
        </div>
      )}

      {!match.completed && currentPhase ? (
        <div className="mt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A9B4C2]">
            <span className="font-mono font-medium text-[#C9A45C]">
              {t(currentPhase.overLabel, lang)}
            </span>
            <span>{t(currentPhase.pitchCue, lang)}</span>
          </div>
          <p className="mb-5 text-base leading-relaxed text-[#E8ECF2]">
            {t(currentPhase.situation, lang)}
          </p>

          <div className="space-y-2.5">
            {currentPhase.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectTactic(option.id)}
                className="flex min-h-[54px] w-full flex-col items-start justify-between gap-1 rounded-lg border border-[#233041] bg-[#0F1722] px-4 py-3 text-left transition-colors hover:border-[#C9A45C] hover:bg-[#172332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
              >
                <div className="flex w-full flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#E8ECF2]">
                    {t(option.label, lang)}
                  </span>
                  <span className="text-xs font-medium text-[#8FA0B3]">
                    {t(option.riskNote, lang)}
                  </span>
                </div>
                <span className="text-xs leading-relaxed text-[#A9B4C2]">
                  {t(option.intent, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="rounded-lg border border-[#233041] bg-[#0F1722] p-4">
            <p className="text-sm font-semibold text-[#F3F5F8]">
              {match.succeeded
                ? t(UI_STRINGS.impressionMade, lang)
                : match.injured
                  ? t(UI_STRINGS.retiredHurt, lang)
                  : t(UI_STRINGS.shortOfMark, lang)}
            </p>
            <p className="mt-1 font-mono text-sm tabular-nums text-[#A9B4C2]">
              {match.runsScored}
              {match.dismissed ? '' : '*'} ({match.ballsFaced}b)
            </p>
          </div>

          <button
            type="button"
            onClick={onContinueAfterMatch}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2F6F4E] px-5 py-3 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
          >
            {t(UI_STRINGS.walkOffField, lang)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
