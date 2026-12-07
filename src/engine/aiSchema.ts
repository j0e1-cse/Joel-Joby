import { getTierIndex } from './career.ts';
import { t } from './localization.ts';
import type {
  ActionIntentType,
  AIValidationResult,
  CompactCareerSummary,
  CustomActionInterpretation,
  DynamicEventChoice,
  DynamicLifeEvent,
  EventCategory,
  GameState,
  LocalizedText,
  Relationship,
  SceneMood,
} from './types.ts';

const VALID_CATEGORIES: EventCategory[] = [
  'training',
  'family',
  'academics',
  'finances',
  'match_trial',
  'setback',
  'relationship',
  'injury_recovery',
  'milestone',
  'post_retirement',
];

const VALID_INTENTS: ActionIntentType[] = [
  'train_cricket',
  'rest_recover',
  'study_academics',
  'work_finances',
  'relationship_care',
  'bold_ambition',
  'accept_setback',
  'play_match',
  'retire_transition',
  'post_retirement_pursuit',
];

const VALID_MOODS: SceneMood[] = [
  'dawn',
  'kitchen',
  'monsoon',
  'quiet',
  'match',
  'stadium',
];

const VALID_CHARACTERS: Relationship['id'][] = [
  'father',
  'mother',
  'rohan',
  'kulkarni',
  'meera',
  'vikram',
];

const FORBIDDEN_AI_KEYS = [
  'attributes',
  'stats',
  'finances',
  'selectionTier',
  'internationalCaps',
  'captaincyEarned',
  'matchResult',
  'contractStatus',
  'injuryCompleted',
  'runs',
  'wickets',
];

function hasMalayalamScript(text: string): boolean {
  return /[\u0D00-\u0D7F]/.test(text);
}

function isValidLocalizedText(val: unknown, requireMlScript = true): val is LocalizedText {
  if (!val || typeof val !== 'object') return false;
  const obj = val as Record<string, unknown>;
  if (typeof obj.en !== 'string' || typeof obj.ml !== 'string') return false;
  const en = obj.en.trim();
  const ml = obj.ml.trim();
  if (en.length < 2 || ml.length < 2) return false;
  if (hasMalayalamScript(en)) return false;
  if (requireMlScript && !hasMalayalamScript(ml)) return false;
  return true;
}

function containsForbiddenKeys(obj: unknown): string | null {
  if (!obj || typeof obj !== 'object') return null;
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const hit = containsForbiddenKeys(item);
      if (hit) return hit;
    }
    return null;
  }
  const record = obj as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (FORBIDDEN_AI_KEYS.includes(key)) {
      return key;
    }
    const nested = containsForbiddenKeys(record[key]);
    if (nested) return nested;
  }
  return null;
}

export function suggestNextCategoryForSummary(state: GameState): EventCategory {
  const recent = state.careerMemory.recentCategories.slice(-3);
  if (state.retired) {
    const postPool: EventCategory[] = ['post_retirement', 'family', 'relationship', 'finances'];
    return postPool.find((c) => !recent.slice(-1).includes(c)) ?? 'post_retirement';
  }
  if (state.injuryStatus.active && state.injuryStatus.recoveryWeeksRemaining > 0) {
    return recent[recent.length - 1] === 'injury_recovery' ? 'family' : 'injury_recovery';
  }
  if (state.flags.includes('recently_dropped')) {
    const comebackPool: EventCategory[] = ['setback', 'training', 'relationship', 'family'];
    return comebackPool.find((c) => !recent.includes(c)) ?? 'training';
  }
  if (state.attributes.finances < 2000 && !recent.includes('finances')) {
    return 'finances';
  }
  const pool: EventCategory[] = [
    'training',
    'match_trial',
    'family',
    'relationship',
    'finances',
    ...(state.age <= 20 ? (['academics'] as EventCategory[]) : []),
  ];
  return pool.find((c) => !recent.includes(c)) ?? pool.find((c) => c !== recent[recent.length - 1]) ?? 'training';
}

export function buildCompactCareerSummary(state: GameState): CompactCareerSummary {
  const relList = (Object.values(state.relationships) as Relationship[]).map((r) => ({
    id: r.id,
    name: t(r.name, 'en'),
    closeness: r.closeness,
    drifted: Boolean(r.drifted),
  }));

  return {
    stateVersion: state.stateVersion,
    playerName: state.profile.name,
    hometown: state.profile.hometown,
    background: state.profile.background,
    role: state.profile.role,
    age: state.age,
    seasonTagEn: state.timeline.seasonTag.en,
    selectionTier: state.stats.selectionTier,
    teamName: state.stats.teamName,
    contractStatus: state.contractStatus,
    retired: state.retired,
    postRetirementGoal: state.postRetirementGoal,
    injuryActive: state.injuryStatus.active,
    recoveryWeeksRemaining: state.injuryStatus.recoveryWeeksRemaining,
    finances: state.attributes.finances,
    fatigue: state.attributes.fatigue,
    morale: state.attributes.morale,
    academics: state.attributes.academics,
    reputation: state.attributes.reputation,
    matches: state.stats.matches,
    runs: state.stats.runs,
    timesDropped: state.stats.timesDropped,
    internationalCaps: state.stats.internationalCaps,
    captaincyEarned: state.stats.captaincyEarned,
    keyRelationships: relList,
    recentCategories: state.careerMemory.recentCategories.slice(-5),
    recentScenarios: state.careerMemory.recentScenarios.slice(-6),
    recentMotifs: state.careerMemory.recentMotifs.slice(-4),
    recentDecisionsSummary: state.careerMemory.recentDecisionsSummary.slice(-5),
    unresolvedPlotlines: state.careerMemory.unresolvedPlotlines.slice(-5),
    suggestedCategory: suggestNextCategoryForSummary(state),
    activeFlags: state.flags.slice(-10),
  };
}

export function validateAIEventPayload(
  raw: unknown,
  state: GameState
): AIValidationResult<DynamicLifeEvent> {
  const reasons: string[] = [];
  if (!raw || typeof raw !== 'object') {
    return { valid: false, reasons: ['AI payload must be a JSON object.'] };
  }

  const forbidden = containsForbiddenKeys(raw);
  if (forbidden) {
    reasons.push(`AI attempted forbidden direct state mutation key: ${forbidden}`);
  }

  const obj = raw as Record<string, unknown>;

  if (!VALID_CATEGORIES.includes(obj.category as EventCategory)) {
    reasons.push(`Invalid event category: ${String(obj.category)}`);
  }
  if (!VALID_MOODS.includes(obj.mood as SceneMood)) {
    reasons.push(`Invalid scene mood: ${String(obj.mood)}`);
  }
  if (typeof obj.scenarioKey !== 'string' || obj.scenarioKey.trim().length < 3) {
    reasons.push('Missing scenarioKey.');
  }
  if (!isValidLocalizedText(obj.chapterTitle)) {
    reasons.push('Invalid or non-bilingual chapterTitle.');
  }
  if (!isValidLocalizedText(obj.location)) {
    reasons.push('Invalid or non-bilingual location.');
  }

  const monthsAdvance = typeof obj.monthsAdvance === 'number' ? obj.monthsAdvance : 2;
  if (monthsAdvance < 1 || monthsAdvance > 18) {
    reasons.push(`monthsAdvance out of realistic range (1..18): ${monthsAdvance}`);
  }

  if (!Array.isArray(obj.paragraphs) || obj.paragraphs.length < 1 || obj.paragraphs.length > 4) {
    reasons.push('paragraphs must contain 1 to 4 localized paragraphs.');
  } else {
    obj.paragraphs.forEach((p, idx) => {
      if (!isValidLocalizedText(p)) {
        reasons.push(`Paragraph ${idx + 1} missing valid EN/ML script.`);
      }
    });
  }

  if (!Array.isArray(obj.choices) || obj.choices.length < 2 || obj.choices.length > 4) {
    reasons.push('choices must contain 2 to 4 choices.');
  }

  const normalizedChoices: DynamicEventChoice[] = [];
  const seenIds = new Set<string>();
  const seenLabels = new Set<string>();

  if (Array.isArray(obj.choices)) {
    obj.choices.forEach((rawChoice, idx) => {
      if (!rawChoice || typeof rawChoice !== 'object') {
        reasons.push(`Choice ${idx + 1} is not an object.`);
        return;
      }
      const ch = rawChoice as Record<string, unknown>;
      const id =
        typeof ch.id === 'string' && ch.id.trim().length > 0
          ? ch.id.trim()
          : `ai_choice_${idx + 1}`;
      if (seenIds.has(id)) {
        reasons.push(`Duplicate choice id: ${id}`);
      }
      seenIds.add(id);

      if (!isValidLocalizedText(ch.label)) {
        reasons.push(`Choice ${id} missing valid bilingual label.`);
      } else {
        const lowerEn = ch.label.en.trim().toLowerCase();
        if (seenLabels.has(lowerEn)) {
          reasons.push(`Duplicate choice label: ${ch.label.en}`);
        }
        seenLabels.add(lowerEn);
      }

      if (!isValidLocalizedText(ch.subtext)) {
        reasons.push(`Choice ${id} missing valid bilingual subtext.`);
      }

      const intentType = VALID_INTENTS.includes(ch.intentType as ActionIntentType)
        ? (ch.intentType as ActionIntentType)
        : 'accept_setback';
      if (!VALID_INTENTS.includes(ch.intentType as ActionIntentType)) {
        reasons.push(`Choice ${id} has invalid intentType: ${String(ch.intentType)}`);
      }

      const riskLevel =
        ch.riskLevel === 'low' || ch.riskLevel === 'moderate' || ch.riskLevel === 'high'
          ? ch.riskLevel
          : 'moderate';

      const targetCharacterId =
        typeof ch.targetCharacterId === 'string' &&
        VALID_CHARACTERS.includes(ch.targetCharacterId as Relationship['id'])
          ? (ch.targetCharacterId as Relationship['id'])
          : undefined;

      if (
        isValidLocalizedText(ch.label) &&
        isValidLocalizedText(ch.subtext)
      ) {
        normalizedChoices.push({
          id,
          label: { en: ch.label.en.trim(), ml: ch.label.ml.trim() },
          subtext: { en: ch.subtext.en.trim(), ml: ch.subtext.ml.trim() },
          consequenceHint: isValidLocalizedText(ch.consequenceHint, false)
            ? ch.consequenceHint
            : undefined,
          intentType,
          riskLevel,
          targetCharacterId,
          monthsAdvance:
            typeof ch.monthsAdvance === 'number' && ch.monthsAdvance >= 1 && ch.monthsAdvance <= 12
              ? Math.round(ch.monthsAdvance)
              : Math.round(monthsAdvance),
          outcomeText: isValidLocalizedText(ch.outcomeText)
            ? { en: ch.outcomeText.en.trim(), ml: ch.outcomeText.ml.trim() }
            : undefined,
          diaryTitle: isValidLocalizedText(ch.diaryTitle)
            ? { en: ch.diaryTitle.en.trim(), ml: ch.diaryTitle.ml.trim() }
            : undefined,
        });
      }
    });
  }

  // Continuity & realism checks against current GameState
  const category = obj.category as EventCategory;
  const combinedEn = [
    isValidLocalizedText(obj.chapterTitle, false) ? obj.chapterTitle.en : '',
    ...(Array.isArray(obj.paragraphs)
      ? obj.paragraphs.map((p) => (isValidLocalizedText(p, false) ? p.en : ''))
      : []),
  ]
    .join(' ')
    .toLowerCase();

  if (state.retired && category === 'match_trial') {
    reasons.push('Retired player cannot receive an active competitive match_trial.');
  }

  if (state.injuryStatus.active && state.injuryStatus.recoveryWeeksRemaining > 0 && category === 'match_trial') {
    reasons.push('Injured player under active recovery cannot play a selection match_trial.');
  }

  const tierIdx = getTierIndex(state.stats.selectionTier);
  if (
    tierIdx < 4 &&
    /\b(test cap|international debut|india squad|world cup debut|national cap)\b/i.test(combinedEn)
  ) {
    reasons.push(
      `Contradictory tier jump: player is at ${state.stats.selectionTier}, cannot narrate international debut.`
    );
  }

  if (
    state.flags.includes('recently_dropped') &&
    /\b(appointed captain|named skipper|immediate promotion)\b/i.test(combinedEn)
  ) {
    reasons.push('Contradictory promotion/captaincy immediately after being dropped.');
  }

  if (state.age < 19 && /\b(decades of cricket|retirement speech|hanging up your boots)\b/i.test(combinedEn)) {
    reasons.push(`Age contradiction: player is ${state.age}.`);
  }

  const scenarioKey =
    typeof obj.scenarioKey === 'string' ? obj.scenarioKey.trim() : '';
  if (scenarioKey && state.careerMemory.recentScenarios.includes(scenarioKey)) {
    reasons.push(`Repetitive scenarioKey detected: ${scenarioKey}`);
  }

  if (reasons.length > 0) {
    return { valid: false, reasons };
  }

  const involvedCharacters = Array.isArray(obj.involvedCharacters)
    ? obj.involvedCharacters.filter((id): id is Relationship['id'] =>
        VALID_CHARACTERS.includes(id as Relationship['id'])
      )
    : [];

  return {
    valid: true,
    reasons: [],
    data: {
      id: `ai_evt_${state.stateVersion}_${Date.now()}`,
      source: 'ai',
      category,
      scenarioKey,
      motifKey: typeof obj.motifKey === 'string' ? obj.motifKey.trim() : undefined,
      chapterTitle: obj.chapterTitle as LocalizedText,
      location: obj.location as LocalizedText,
      mood: obj.mood as SceneMood,
      monthsAdvance: Math.round(monthsAdvance),
      paragraphs: obj.paragraphs as LocalizedText[],
      choices: normalizedChoices,
      involvedCharacters,
      newPlotline:
        typeof obj.newPlotline === 'string' && obj.newPlotline.trim().length > 0
          ? obj.newPlotline.trim()
          : undefined,
      resolvedPlotline:
        typeof obj.resolvedPlotline === 'string' && obj.resolvedPlotline.trim().length > 0
          ? obj.resolvedPlotline.trim()
          : undefined,
    },
  };
}

export function validateCustomActionInterpretation(
  raw: unknown
): AIValidationResult<CustomActionInterpretation> {
  const reasons: string[] = [];
  if (!raw || typeof raw !== 'object') {
    return { valid: false, reasons: ['Interpretation must be a JSON object.'] };
  }

  const forbidden = containsForbiddenKeys(raw);
  if (forbidden) {
    reasons.push(`AI interpretation included forbidden key: ${forbidden}`);
  }

  const obj = raw as Record<string, unknown>;
  if (typeof obj.feasible !== 'boolean') {
    reasons.push('feasible boolean is required.');
  }
  if (!VALID_INTENTS.includes(obj.intentType as ActionIntentType)) {
    reasons.push(`Invalid intentType: ${String(obj.intentType)}`);
  }
  if (
    obj.riskLevel !== 'low' &&
    obj.riskLevel !== 'moderate' &&
    obj.riskLevel !== 'high'
  ) {
    reasons.push(`Invalid riskLevel: ${String(obj.riskLevel)}`);
  }
  if (
    obj.effortLevel !== 'light' &&
    obj.effortLevel !== 'steady' &&
    obj.effortLevel !== 'intense'
  ) {
    reasons.push(`Invalid effortLevel: ${String(obj.effortLevel)}`);
  }
  if (!isValidLocalizedText(obj.diaryTitle)) {
    reasons.push('Invalid bilingual diaryTitle.');
  }
  if (!isValidLocalizedText(obj.narrativeOutcome)) {
    reasons.push('Invalid bilingual narrativeOutcome.');
  }
  if (obj.feasible === false && !isValidLocalizedText(obj.rejectionReason)) {
    reasons.push('Infeasible custom action must include bilingual rejectionReason.');
  }

  if (reasons.length > 0) {
    return { valid: false, reasons };
  }

  const targetCharacterId =
    typeof obj.targetCharacterId === 'string' &&
    VALID_CHARACTERS.includes(obj.targetCharacterId as Relationship['id'])
      ? (obj.targetCharacterId as Relationship['id'])
      : undefined;

  return {
    valid: true,
    reasons: [],
    data: {
      feasible: obj.feasible as boolean,
      rejectionReason: isValidLocalizedText(obj.rejectionReason)
        ? obj.rejectionReason
        : undefined,
      intentType: obj.intentType as ActionIntentType,
      riskLevel: obj.riskLevel as 'low' | 'moderate' | 'high',
      targetCharacterId,
      effortLevel: obj.effortLevel as 'light' | 'steady' | 'intense',
      diaryTitle: obj.diaryTitle as LocalizedText,
      narrativeOutcome: obj.narrativeOutcome as LocalizedText,
      relationshipNote: isValidLocalizedText(obj.relationshipNote)
        ? obj.relationshipNote
        : undefined,
    },
  };
}
