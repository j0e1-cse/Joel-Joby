import { deriveContractForTier } from './career';
import {
  DiversityMemory,
  GameState,
  Language,
  LegacySummary,
  PostRetirementGoal,
} from './types';

const ACTIVE_SAVE_KEY_V3 = 'btb_active_career_v3';
const ACTIVE_SAVE_KEY_V2 = 'btb_active_career_v2';
const LEGACIES_KEY = 'btb_hall_of_legacies_v2';
const LANGUAGE_KEY = 'btb_language_v1';

export function createInitialDiversityMemory(): DiversityMemory {
  return {
    recentCategories: [],
    recentScenarios: [],
    recentMotifs: [],
    recentChoiceIntents: [],
    recentCharacters: [],
    recentDecisionsSummary: [],
    unresolvedPlotlines: [],
    lastDecisionAtVersion: 0,
  };
}

function getStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadLanguagePreference(): Language {
  const storage = getStorage();
  if (!storage) return 'en';
  const raw = storage.getItem(LANGUAGE_KEY);
  return raw === 'ml' ? 'ml' : 'en';
}

export function saveLanguagePreference(lang: Language): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

/**
 * Non-destructive migration from v2 save payloads to open-ended v3 state.
 * Preserves profile, stats, attributes, relationships, diary, and timeline.
 */
export function migrateV2ToV3(rawParsed: Record<string, unknown>): GameState | null {
  if (!rawParsed || typeof rawParsed !== 'object') return null;

  const version = rawParsed.version;
  if (version !== 2 && version !== 3) {
    return null;
  }

  const candidate = rawParsed as Partial<GameState>;
  if (
    !candidate.profile ||
    !candidate.profile.name ||
    !candidate.currentNodeId ||
    !candidate.attributes ||
    !candidate.relationships ||
    !candidate.stats ||
    !candidate.timeline
  ) {
    return null;
  }

  // Infer retired & post-retirement goal if migrating an old ended v2 career
  const wasEnded = Boolean(candidate.ended);
  let inferredGoal: PostRetirementGoal | null = candidate.postRetirementGoal ?? null;
  if (wasEnded && !inferredGoal) {
    if (candidate.currentNodeId === 'ending_coach_mentor') {
      inferredGoal = 'Coaching';
    } else if (candidate.currentNodeId === 'ending_sunday_grace') {
      inferredGoal = 'Business';
    } else if (candidate.currentNodeId === 'ending_domestic_giant') {
      inferredGoal = 'Mentoring';
    } else {
      inferredGoal = 'Commentary';
    }
  }

  const retired = Boolean(candidate.retired || (version === 2 && wasEnded));
  const contractStatus =
    candidate.contractStatus && version === 3
      ? candidate.contractStatus
      : deriveContractForTier(candidate.stats.selectionTier, retired, inferredGoal);

  return {
    version: 3,
    stateVersion: typeof candidate.stateVersion === 'number' ? candidate.stateVersion : 1,
    processedDecisionKeys: Array.isArray(candidate.processedDecisionKeys)
      ? candidate.processedDecisionKeys.slice(-50)
      : [],
    birthYear: typeof candidate.birthYear === 'number' ? candidate.birthYear : 2000,
    timeline: candidate.timeline,
    profile: candidate.profile,
    age: typeof candidate.age === 'number' ? candidate.age : 14,
    seasonLabel: candidate.seasonLabel ?? candidate.timeline.seasonTag,
    currentNodeId: candidate.currentNodeId,
    currentEvent: candidate.currentEvent ?? null,
    lastOutcomeText: candidate.lastOutcomeText ?? null,
    lastActionFeedback: candidate.lastActionFeedback ?? null,
    attributes: candidate.attributes,
    relationships: candidate.relationships,
    stats: candidate.stats,
    contractStatus,
    injuryStatus: candidate.injuryStatus ?? {
      active: false,
      type: null,
      recoveryWeeksRemaining: 0,
    },
    retired,
    retirementAge: candidate.retirementAge ?? (retired ? candidate.age ?? 30 : null),
    postRetirementGoal: inferredGoal,
    careerMemory: candidate.careerMemory ?? createInitialDiversityMemory(),
    flags: Array.isArray(candidate.flags) ? candidate.flags : [],
    diary: Array.isArray(candidate.diary) ? candidate.diary : [],
    activeMatch: candidate.activeMatch ?? null,
    // v3 keeps the life simulation open-ended rather than permanently locked
    ended: false,
    endingTitle: candidate.endingTitle ?? null,
  };
}

export function serializeGameState(state: GameState): string {
  return JSON.stringify(state);
}

export function deserializeGameState(raw: string): GameState | null {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return migrateV2ToV3(parsed);
  } catch {
    return null;
  }
}

export function saveActiveCareer(state: GameState): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    const serialized = serializeGameState(state);
    storage.setItem(ACTIVE_SAVE_KEY_V3, serialized);
    return true;
  } catch {
    return false;
  }
}

export function loadActiveCareer(): GameState | null {
  const storage = getStorage();
  if (!storage) return null;
  const rawV3 = storage.getItem(ACTIVE_SAVE_KEY_V3);
  if (rawV3) {
    const parsed = deserializeGameState(rawV3);
    if (parsed) return parsed;
  }
  const rawV2 = storage.getItem(ACTIVE_SAVE_KEY_V2);
  if (rawV2) {
    const migrated = deserializeGameState(rawV2);
    if (migrated) {
      saveActiveCareer(migrated);
      return migrated;
    }
  }
  return null;
}

export function clearActiveCareer(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(ACTIVE_SAVE_KEY_V3);
    storage.removeItem(ACTIVE_SAVE_KEY_V2);
  } catch {
    // ignore storage errors
  }
}

export function loadLegacies(): LegacySummary[] {
  const storage = getStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(LEGACIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as LegacySummary[];
  } catch {
    return [];
  }
}

export function saveLegacy(summary: LegacySummary): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    const existing = loadLegacies();
    const deduped = [
      summary,
      ...existing.filter((item) => item.id !== summary.id),
    ].slice(0, 12);
    storage.setItem(LEGACIES_KEY, JSON.stringify(deduped));
  } catch {
    // ignore storage errors
  }
}
