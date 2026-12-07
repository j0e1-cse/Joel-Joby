import {
  CONTRACT_LABELS,
  POST_RETIREMENT_GOALS,
  TIER_LABELS,
  UI_STRINGS,
  t,
} from '../engine/localization';
import { describeBond } from '../engine/relationships';
import { GameState, Language, Relationship } from '../engine/types';

export type LedgerTab = 'form' | 'people' | 'diary';

interface CompanionLedgerProps {
  lang: Language;
  state: GameState;
  activeTab: LedgerTab;
  onTabChange: (tab: LedgerTab) => void;
  onOpenRetireModal?: () => void;
  canRetire?: boolean;
  hideTabBar?: boolean;
}

function MeterRow({
  label,
  value,
  statusText,
  tone = 'green',
}: {
  label: string;
  value: number;
  statusText?: string;
  tone?: 'green' | 'crimson' | 'gold';
}) {
  const barColor =
    tone === 'crimson'
      ? 'bg-[#C45B5B]'
      : tone === 'gold'
        ? 'bg-[#C9A45C]'
        : 'bg-[#3A7D5C]';

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-[#D8E0EA]">{label}</span>
        <span className="font-mono tabular-nums text-[#8FA0B3]">
          {statusText ? `${value}/100 · ${statusText}` : `${value}/100`}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#1E2A3A]">
        <div
          className={`h-full transition-transform duration-200 ${barColor}`}
          style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

export function CompanionLedger({
  lang,
  state,
  activeTab,
  onTabChange,
  onOpenRetireModal,
  canRetire = false,
  hideTabBar = false,
}: CompanionLedgerProps) {
  const { attributes, stats, relationships, diary, profile } = state;

  const fatigueLabel =
    attributes.fatigue >= 65
      ? t(UI_STRINGS.injuryRisk, lang)
      : attributes.fatigue >= 40
        ? t(UI_STRINGS.heavyLegs, lang)
        : t(UI_STRINGS.fresh, lang);

  const fatigueTone =
    attributes.fatigue >= 65
      ? 'crimson'
      : attributes.fatigue >= 40
        ? 'gold'
        : 'green';

  return (
    <aside
      aria-label="Player Ledger"
      className="rounded-xl border border-[#233041] bg-[#121B26]"
    >
      <div className="border-b border-[#233041] px-5 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F3F5F8]">
              {profile.name}
            </h2>
            <p className="mt-0.5 text-xs text-[#A9B4C2]">
              {profile.hometown} · {t(UI_STRINGS.ageLabel, lang)}{' '}
              <span className="tabular-nums">{state.age}</span> ·{' '}
              {t(TIER_LABELS[stats.selectionTier], lang)}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#C9A45C]">
            ₹{attributes.finances.toLocaleString()}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#8FA0B3]">
          <span>
            {t(UI_STRINGS.contractLabel, lang)}:{' '}
            <span className="text-[#CBD4DF]">
              {t(CONTRACT_LABELS[state.contractStatus], lang)}
            </span>
          </span>
          {state.injuryStatus.active && state.injuryStatus.recoveryWeeksRemaining > 0 && (
            <span className="text-[#E07A7A]">
              {t(UI_STRINGS.injuryLabel, lang)}:{' '}
              <span className="font-mono tabular-nums">
                {state.injuryStatus.recoveryWeeksRemaining} {t(UI_STRINGS.weeksLeft, lang)}
              </span>
            </span>
          )}
          {state.retired && state.postRetirementGoal && (
            <span>
              {t(UI_STRINGS.lifeGoalLabel, lang)}:{' '}
              <span className="text-[#C9A45C]">
                {t(POST_RETIREMENT_GOALS[state.postRetirementGoal].title, lang)}
              </span>
            </span>
          )}
        </div>

        {(canRetire || state.retired) && onOpenRetireModal && (
          <button
            type="button"
            onClick={onOpenRetireModal}
            className="mt-3 w-full rounded-lg border border-[#2C3C52] bg-[#0F1722] px-3 py-2 text-left text-xs font-medium text-[#C9A45C] transition-colors hover:border-[#C9A45C] hover:bg-[#172230]"
          >
            {state.retired
              ? t(UI_STRINGS.changeLifeGoal, lang)
              : t(UI_STRINGS.retireAndSetGoal, lang)}
          </button>
        )}

        {!hideTabBar && (
          <div
            role="tablist"
            aria-label="Ledger sections"
            className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-[#0B121B] p-1"
          >
            {(
              [
                { id: 'form', label: t(UI_STRINGS.tabForm, lang) },
                { id: 'people', label: t(UI_STRINGS.tabPeople, lang) },
                { id: 'diary', label: `${t(UI_STRINGS.tabDiary, lang)} (${diary.length})` },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange(tab.id)}
                  className={`min-h-[38px] rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#182331] text-[#D6B46E]'
                      : 'text-[#8FA0B3] hover:text-[#E8ECF2]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-5">
        {activeTab === 'form' && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xs font-semibold tracking-wide text-[#8FA0B3]">
                {t(UI_STRINGS.cricketCraft, lang)}
              </h3>
              <div className="space-y-3">
                <MeterRow label={t(UI_STRINGS.technique, lang)} value={attributes.technique} />
                <MeterRow label={t(UI_STRINGS.temperament, lang)} value={attributes.temperament} />
                <MeterRow label={t(UI_STRINGS.power, lang)} value={attributes.power} />
                <MeterRow label={t(UI_STRINGS.bowling, lang)} value={attributes.bowling} />
                <MeterRow label={t(UI_STRINGS.fitness, lang)} value={attributes.fitness} />
              </div>
            </div>

            <div className="border-t border-[#233041] pt-5">
              <h3 className="mb-3 text-xs font-semibold tracking-wide text-[#8FA0B3]">
                {t(UI_STRINGS.offFieldBody, lang)}
              </h3>
              <div className="space-y-3">
                <MeterRow
                  label={t(UI_STRINGS.academics, lang)}
                  value={attributes.academics}
                  tone="gold"
                />
                <MeterRow label={t(UI_STRINGS.morale, lang)} value={attributes.morale} />
                <MeterRow
                  label={t(UI_STRINGS.reputation, lang)}
                  value={attributes.reputation}
                  tone="gold"
                />
                <MeterRow
                  label={t(UI_STRINGS.fatigue, lang)}
                  value={attributes.fatigue}
                  statusText={fatigueLabel}
                  tone={fatigueTone}
                />
              </div>
            </div>

            <div className="border-t border-[#233041] pt-5">
              <h3 className="mb-3 text-xs font-semibold tracking-wide text-[#8FA0B3]">
                {t(UI_STRINGS.recordedFigures, lang)}
              </h3>
              <dl className="grid grid-cols-3 gap-3 font-mono tabular-nums">
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.matches, lang)}</dt>
                  <dd className="text-base font-semibold text-[#E8ECF2]">{stats.matches}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.runs, lang)}</dt>
                  <dd className="text-base font-semibold text-[#E8ECF2]">{stats.runs}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.highScore, lang)}</dt>
                  <dd className="text-base font-semibold text-[#E8ECF2]">{stats.highScore}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.intlCaps, lang)}</dt>
                  <dd className="text-base font-semibold text-[#52B080]">
                    {stats.internationalCaps}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.dropped, lang)}</dt>
                  <dd className="text-base font-semibold text-[#E07A7A]">
                    {stats.timesDropped}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7C8898]">{t(UI_STRINGS.injuries, lang)}</dt>
                  <dd className="text-base font-semibold text-[#E8ECF2]">{stats.injuries}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === 'people' && (
          <ul className="divide-y divide-[#233041]">
            {(Object.values(relationships) as Relationship[]).map((rel) => (
              <li key={rel.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-[#E8ECF2]">
                      {t(rel.name, lang)}
                    </span>
                    <span className="ml-2 text-xs text-[#7C8898]">
                      {t(rel.relation, lang)}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#C9A45C]">
                    {t(describeBond(rel), lang)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C2]">
                  {t(rel.statusLine, lang)}
                </p>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'diary' && (
          <ul className="max-h-[540px] divide-y divide-[#233041] overflow-y-auto pr-1">
            {diary.map((entry) => (
              <li key={entry.id} className="py-3.5 first:pt-0 last:pb-0">
                <p className="font-mono text-[11px] tabular-nums text-[#7C8898]">
                  {t(UI_STRINGS.ageLabel, lang)} {entry.age} · {t(entry.dateLabel, lang)}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#E8ECF2]">
                  {t(entry.title, lang)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A9B4C2]">
                  {t(entry.summary, lang)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
