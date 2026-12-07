import { t } from './localization.ts';
import type {
  CareerStats,
  ContractStatus,
  GameState,
  LegacySummary,
  PostRetirementGoal,
  Relationship,
  SelectionTier,
  StateEffect,
} from './types.ts';

export const TIER_ORDER: SelectionTier[] = [
  'School & Maidan',
  'Club First XI',
  'District U-16',
  'State U-19',
  'First-Class Ranji',
  'India A Tour',
  'International Cap',
];

export function getTierIndex(tier: SelectionTier): number {
  const idx = TIER_ORDER.indexOf(tier);
  return idx === -1 ? 0 : idx;
}

export function deriveContractForTier(
  tier: SelectionTier,
  retired: boolean,
  goal: PostRetirementGoal | null
): ContractStatus {
  if (retired) {
    if (goal === 'Coaching' || goal === 'Mentoring' || goal === 'Commentary') {
      return 'Coaching Salary';
    }
    return 'Retired';
  }
  switch (tier) {
    case 'International Cap':
      return 'Central Retainer';
    case 'India A Tour':
    case 'First-Class Ranji':
      return 'State Match Fees';
    case 'State U-19':
    case 'Club First XI':
    case 'District U-16':
      return 'Club Stipend';
    default:
      return 'None';
  }
}

export function canEarnCaptaincy(state: GameState): boolean {
  if (state.retired || state.injuryStatus.active) return false;
  // A recently dropped player without proven comeback form cannot immediately jump to captaincy
  if (state.flags.includes('recently_dropped') && state.attributes.reputation < 55) {
    return false;
  }
  return (
    state.stats.matches >= 1 &&
    state.attributes.temperament >= 42 &&
    state.attributes.reputation >= 18
  );
}

export function canBePromotedAfterDrop(state: GameState, targetTier: SelectionTier): boolean {
  const currentIdx = getTierIndex(state.stats.selectionTier);
  const targetIdx = getTierIndex(targetTier);
  if (targetIdx <= currentIdx) return true;
  // Never allow jumping more than one competitive tier at once
  if (targetIdx - currentIdx > 1) return false;
  // If recently dropped, player must prove comeback grit first (fitness/morale/technique & cleared flag)
  if (state.flags.includes('recently_dropped')) {
    return false;
  }
  if (targetTier === 'International Cap' && state.attributes.reputation < 62) {
    return false;
  }
  return true;
}

export function applyCareerUpdates(
  current: CareerStats,
  effect: StateEffect,
  state: GameState
): CareerStats {
  const nextCaptaincy =
    effect.setCaptaincy && canEarnCaptaincy(state)
      ? true
      : current.captaincyEarned;

  let nextTier = current.selectionTier;
  if (effect.setTier) {
    if (
      effect.setTier === 'Beyond Cricket' ||
      getTierIndex(effect.setTier) <= getTierIndex(current.selectionTier) ||
      canBePromotedAfterDrop(state, effect.setTier)
    ) {
      nextTier = effect.setTier;
    }
  }

  return {
    ...current,
    selectionTier: nextTier,
    teamName: effect.setTeamName ?? current.teamName,
    captaincyEarned: nextCaptaincy,
    internationalCaps: current.internationalCaps + (effect.incrementCaps ?? 0),
    timesDropped: current.timesDropped + (effect.incrementDropped ?? 0),
    injuries: current.injuries + (effect.incrementInjuries ?? 0),
  };
}

export function canRetireFromCricket(state: GameState): boolean {
  if (state.retired) return false;
  return state.age >= 22 || state.stats.injuries >= 2 || state.stats.selectionTier === 'Beyond Cricket';
}

export function computeLegacySummary(state: GameState): LegacySummary {
  const closeRelationships = (Object.values(state.relationships) as Relationship[])
    .filter((r) => r.closeness >= 40)
    .map((r) => `${t(r.name, 'en')} (${t(r.relation, 'en')})`);

  const fallbackTitle = state.retired
    ? {
        en: `${state.profile.name} · Post-Cricket Chapter`,
        ml: `${state.profile.name} · ക്രിക്കറ്റിന് ശേഷമുള്ള ജീവിതം`,
      }
    : {
        en: 'Unfinished Chapter',
        ml: 'അപൂർണ്ണമായ അദ്ധ്യായം',
      };

  return {
    id: `${state.profile.name}_${state.age}_${state.stats.runs}_${state.stateVersion}`,
    playerName: state.profile.name,
    hometown: state.profile.hometown,
    role: state.profile.role,
    endingTitle: state.endingTitle ?? fallbackTitle,
    finalTier: state.stats.selectionTier,
    finalAge: state.age,
    runs: state.stats.runs,
    wickets: state.stats.wickets,
    internationalCaps: state.stats.internationalCaps,
    closeRelationships,
    recordedAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}
