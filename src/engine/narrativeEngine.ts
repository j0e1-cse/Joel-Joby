import { applyAttributeDeltas, clamp, getBaseAttributes } from './attributes';
import {
  advanceTimelineByMonths,
  advanceTimelineByOffset,
  BIRTH_YEAR,
  createStartTimeline,
} from './calendar';
import {
  applyCareerUpdates,
  canRetireFromCricket,
  deriveContractForTier,
} from './career';
import { validateTransitionContinuity } from './continuity';
import {
  applyDynamicEventChoice,
  buildDecisionKey,
  computeConsequencesFromIntent,
  enforceCustomActionFeasibility,
  interpretCustomActionLocally,
  updateDiversityMemory,
} from './decisionEngine';
import {
  generateDeterministicNextEvent,
  getPostRetirementGoalLabel,
} from './eventScheduler';
import { MATCH_ENCOUNTERS } from './matchSimulation';
import { createInitialDiversityMemory } from './persistence';
import { applyRelationshipDeltas, getInitialRelationships } from './relationships';
import { STORY_NODES } from './storyData';
import {
  ActiveMatchState,
  ChoiceCondition,
  CustomActionInterpretation,
  DynamicEventChoice,
  DynamicLifeEvent,
  GameState,
  InjuryStatus,
  LocalizedText,
  OriginConfig,
  PostRetirementGoal,
  StoryChoice,
  StoryNode,
} from './types';

export interface OriginValidationResult {
  valid: boolean;
  nameError?: string;
  hometownError?: string;
}

export interface ResolvedChoice {
  choice: StoryChoice | DynamicEventChoice;
  unlocked: boolean;
  lockReason?: LocalizedText;
}

export function validateOriginConfig(origin: OriginConfig): OriginValidationResult {
  const trimmedName = origin.name.trim();
  const trimmedTown = origin.hometown.trim();
  const result: OriginValidationResult = { valid: true };

  if (trimmedName.length < 2) {
    result.valid = false;
    result.nameError = 'Enter a player name of at least 2 characters.';
  } else if (trimmedName.length > 36) {
    result.valid = false;
    result.nameError = 'Player name must be 36 characters or fewer.';
  }

  if (trimmedTown.length < 2) {
    result.valid = false;
    result.hometownError = 'Enter a hometown or neighbourhood name.';
  } else if (trimmedTown.length > 40) {
    result.valid = false;
    result.hometownError = 'Hometown must be 40 characters or fewer.';
  }

  return result;
}

export function createInitialGameState(origin: OriginConfig): GameState {
  const cleanOrigin: OriginConfig = {
    name: origin.name.trim(),
    hometown: origin.hometown.trim(),
    background: origin.background,
    role: origin.role,
  };
  const firstNode = STORY_NODES.age_14_dawn;
  const startTimeline = createStartTimeline();

  return {
    version: 3,
    stateVersion: 1,
    processedDecisionKeys: [],
    birthYear: BIRTH_YEAR,
    timeline: startTimeline,
    profile: cleanOrigin,
    age: firstNode.ageDisplay,
    seasonLabel: firstNode.seasonLabel,
    currentNodeId: firstNode.id,
    currentEvent: null,
    lastOutcomeText: null,
    lastActionFeedback: null,
    attributes: getBaseAttributes(cleanOrigin.background, cleanOrigin.role),
    relationships: getInitialRelationships(cleanOrigin.background),
    stats: {
      matches: 0,
      innings: 0,
      runs: 0,
      highScore: 0,
      fifties: 0,
      hundreds: 0,
      wickets: 0,
      bestBowlingWickets: 0,
      bestBowlingRuns: 0,
      selectionTier: 'School & Maidan',
      teamName: `${cleanOrigin.hometown} School XI`,
      internationalCaps: 0,
      timesDropped: 0,
      injuries: 0,
      captaincyEarned: false,
    },
    contractStatus: 'None',
    injuryStatus: {
      active: false,
      type: null,
      recoveryWeeksRemaining: 0,
    },
    retired: false,
    retirementAge: null,
    postRetirementGoal: null,
    careerMemory: createInitialDiversityMemory(),
    flags: [],
    diary: [
      {
        id: 'diary_start',
        age: 14,
        dateLabel: startTimeline.seasonTag,
        title: {
          en: `Packed my kitbag in ${cleanOrigin.hometown}`,
          ml: `${cleanOrigin.hometown}-ൽ ക്രിക്കറ്റ് കിറ്റ്ബാഗ് ഒരുക്കി`,
        },
        summary: {
          en: 'Fourteen years old, damp canvas shoes, and forty minutes before school.',
          ml: 'പതിനാലു വയസ്സ്, നനഞ്ഞ ക്യാൻവാസ് ഷൂസ്, സ്കൂൾ ബെല്ലിന് മുമ്പ് നാൽപ്പത് മിനിറ്റ്.',
        },
        category: 'life',
      },
    ],
    activeMatch: null,
    ended: false,
    endingTitle: null,
  };
}

export function evaluateCondition(
  condition: ChoiceCondition | undefined,
  state: GameState
): boolean {
  if (!condition) return true;
  const a = state.attributes;

  if (condition.minTechnique !== undefined && a.technique < condition.minTechnique)
    return false;
  if (condition.minTemperament !== undefined && a.temperament < condition.minTemperament)
    return false;
  if (condition.minFitness !== undefined && a.fitness < condition.minFitness)
    return false;
  if (condition.minAcademics !== undefined && a.academics < condition.minAcademics)
    return false;
  if (condition.minFinances !== undefined && a.finances < condition.minFinances)
    return false;
  if (condition.minReputation !== undefined && a.reputation < condition.minReputation)
    return false;

  if (condition.relationshipMin) {
    const rel = state.relationships[condition.relationshipMin.id];
    if (!rel || rel.closeness < condition.relationshipMin.closeness) {
      return false;
    }
  }

  if (condition.requiredFlags) {
    for (const flag of condition.requiredFlags) {
      if (!state.flags.includes(flag)) return false;
    }
  }

  if (condition.forbiddenFlags) {
    for (const flag of condition.forbiddenFlags) {
      if (state.flags.includes(flag)) return false;
    }
  }

  if (condition.roles && !condition.roles.includes(state.profile.role)) {
    return false;
  }

  return true;
}

export function getResolvedChoices(
  node: StoryNode,
  state: GameState
): ResolvedChoice[] {
  const sourceChoices = state.currentEvent ? state.currentEvent.choices : node.choices;
  return sourceChoices.map((choice) => {
    const unlocked = evaluateCondition(choice.condition, state);
    return {
      choice,
      unlocked,
      lockReason: unlocked
        ? undefined
        : choice.lockedReason ?? {
            en: 'Conditions not met',
            ml: 'നിബന്ധനകൾ പൂർത്തിയായിട്ടില്ല',
          },
    };
  });
}

function storyNodeToEventRecord(node: StoryNode): DynamicLifeEvent {
  return {
    id: node.id,
    source: 'story',
    category: node.id.includes('trial') || node.id.includes('match') ? 'match_trial' : 'milestone',
    scenarioKey: node.id,
    chapterTitle: node.chapterTitle,
    location: node.location,
    mood: node.mood,
    monthsAdvance: 3,
    paragraphs: [],
    choices: [],
    involvedCharacters: [],
  };
}

export function applyChoice(state: GameState, choiceId: string): GameState {
  // Dynamic open-ended event path
  if (state.currentEvent) {
    const dynChoice = state.currentEvent.choices.find((c) => c.id === choiceId);
    if (!dynChoice) return state;
    if (!evaluateCondition(dynChoice.condition, state)) return state;
    const { nextState } = applyDynamicEventChoice(state, state.currentEvent, dynChoice);
    return nextState;
  }

  const currentNode = STORY_NODES[state.currentNodeId];
  if (!currentNode) return state;

  const choice = currentNode.choices.find((c) => c.id === choiceId);
  if (!choice) return state;
  if (!evaluateCondition(choice.condition, state)) return state;

  const decisionKey = buildDecisionKey(currentNode.id, choice.id, state.stateVersion);
  if (state.processedDecisionKeys.includes(decisionKey)) {
    return state;
  }

  let flags = [...state.flags];
  if (choice.effect.setFlags) {
    for (const f of choice.effect.setFlags) {
      if (!flags.includes(f)) flags.push(f);
    }
  }
  if (choice.effect.clearFlags) {
    flags = flags.filter((f) => !choice.effect.clearFlags?.includes(f));
  }
  // Track dropped flag when player gets dropped
  if ((choice.effect.incrementDropped ?? 0) > 0 && !flags.includes('recently_dropped')) {
    flags.push('recently_dropped');
  }

  const nextAttributes = applyAttributeDeltas(state.attributes, choice.effect);
  const nextRelationships = applyRelationshipDeltas(
    state.relationships,
    choice.effect.relationships
  );
  const nextStats = applyCareerUpdates(state.stats, choice.effect, state);

  const nextVersion = state.stateVersion + 1;
  const newDiaryEntry = {
    id: `diary_${state.diary.length + 1}_${choice.id}`,
    age: Math.max(state.age, state.age + (choice.effect.ageDelta ?? 0)),
    dateLabel: state.timeline.seasonTag,
    title: choice.diaryTitle,
    summary: choice.outcomeText,
    category: choice.diaryCategory,
  };

  const nextMemory = updateDiversityMemory(
    state.careerMemory,
    storyNodeToEventRecord(currentNode),
    choice.startsMatchId ? 'play_match' : 'accept_setback',
    `${currentNode.id}:${choice.label.en}`,
    nextVersion
  );

  const baseUpdated: GameState = {
    ...state,
    version: 3,
    stateVersion: nextVersion,
    processedDecisionKeys: [...state.processedDecisionKeys.slice(-49), decisionKey],
    age: state.age + (choice.effect.ageDelta ?? 0),
    attributes: nextAttributes,
    relationships: nextRelationships,
    stats: nextStats,
    contractStatus: deriveContractForTier(
      nextStats.selectionTier,
      state.retired,
      state.postRetirementGoal
    ),
    careerMemory: nextMemory,
    flags,
    lastOutcomeText: choice.outcomeText,
    lastActionFeedback: null,
    diary: [newDiaryEntry, ...state.diary],
  };

  if (choice.startsMatchId && MATCH_ENCOUNTERS[choice.startsMatchId]) {
    const matchState: ActiveMatchState = {
      encounterId: choice.startsMatchId,
      phaseIndex: 0,
      runsScored: 0,
      ballsFaced: 0,
      wicketsTaken: 0,
      runsConceded: 0,
      dismissed: false,
      injured: false,
      ballLog: [],
      completed: false,
      succeeded: false,
    };
    return {
      ...baseUpdated,
      activeMatch: matchState,
    };
  }

  // If choice targets open-ended life continuation or a former ending node, transition cleanly into DynamicLifeEvent!
  if (choice.nextNodeId === 'open_ended_life') {
    const { timeline: nextTimeline, age: timelineAge, seasonLabel } =
      advanceTimelineByMonths(baseUpdated.timeline, 3, baseUpdated.birthYear);
    const transitioned: GameState = {
      ...baseUpdated,
      timeline: nextTimeline,
      age: Math.max(baseUpdated.age, timelineAge),
      seasonLabel,
      ended: false,
    };
    return {
      ...transitioned,
      currentEvent: generateDeterministicNextEvent(transitioned),
    };
  }

  const nextNode = STORY_NODES[choice.nextNodeId] ?? currentNode;
  validateTransitionContinuity(baseUpdated, nextNode);

  const { timeline: nextTimeline, age: timelineAge } = advanceTimelineByOffset(
    nextNode.timelineOffsetMonths,
    nextNode.seasonLabel
  );

  // Never permanently lock the career on former ending nodes — transition cleanly into post-retirement or ongoing life!
  const isTransitionToPostCareer =
    Boolean(nextNode.isEnding) || nextNode.choices.length === 0;

  if (isTransitionToPostCareer) {
    const inferredGoal: PostRetirementGoal =
      nextNode.id === 'ending_coach_mentor'
        ? 'Coaching'
        : nextNode.id === 'ending_sunday_grace'
          ? 'Business'
          : nextNode.id === 'ending_domestic_giant'
            ? 'Mentoring'
            : 'Commentary';

    const retiredState: GameState = {
      ...baseUpdated,
      timeline: nextTimeline,
      age: Math.max(baseUpdated.age, nextNode.ageDisplay, timelineAge),
      seasonLabel: nextNode.seasonLabel,
      currentNodeId: nextNode.id,
      retired: true,
      retirementAge: Math.max(baseUpdated.age, nextNode.ageDisplay, timelineAge),
      postRetirementGoal: baseUpdated.postRetirementGoal ?? inferredGoal,
      contractStatus: deriveContractForTier(
        baseUpdated.stats.selectionTier,
        true,
        baseUpdated.postRetirementGoal ?? inferredGoal
      ),
      ended: false,
      endingTitle: nextNode.endingArchetype ?? null,
    };

    return {
      ...retiredState,
      currentEvent: generateDeterministicNextEvent(retiredState),
    };
  }

  return {
    ...baseUpdated,
    timeline: nextTimeline,
    age: Math.max(baseUpdated.age, nextNode.ageDisplay, timelineAge),
    seasonLabel: nextNode.seasonLabel,
    currentNodeId: nextNode.id,
    ended: false,
  };
}

export function applyCustomAction(
  state: GameState,
  rawActionText: string,
  aiInterpretation?: CustomActionInterpretation | null,
  nextAiEvent?: DynamicLifeEvent | null
): { nextState: GameState; accepted: boolean; feedback?: LocalizedText } {
  const baseInterpretation =
    aiInterpretation ?? interpretCustomActionLocally(state, rawActionText);
  const check = enforceCustomActionFeasibility(
    state,
    rawActionText,
    baseInterpretation
  );

  if (!check.feasible) {
    const feedback = check.reason ?? {
      en: 'Action cannot be carried out right now.',
      ml: 'ഈ തീരുമാനം ഇപ്പോൾ നടപ്പാക്കാനാകില്ല.',
    };
    return {
      accepted: false,
      feedback,
      nextState: {
        ...state,
        lastActionFeedback: {
          accepted: false,
          message: feedback,
        },
      },
    };
  }

  const resolved = check.resolved;
  const activeEvent: DynamicLifeEvent =
    state.currentEvent ??
    storyNodeToEventRecord(STORY_NODES[state.currentNodeId] ?? STORY_NODES.age_14_dawn);

  const decisionKey = buildDecisionKey(
    activeEvent.id,
    `custom_${rawActionText.trim().slice(0, 24)}`,
    state.stateVersion
  );
  if (state.processedDecisionKeys.includes(decisionKey)) {
    return { accepted: false, nextState: state };
  }

  const computed = computeConsequencesFromIntent(
    state,
    resolved.intentType,
    resolved.riskLevel,
    resolved.effortLevel,
    resolved.targetCharacterId,
    2
  );

  const syntheticChoice: DynamicEventChoice = {
    id: `custom_action_v${state.stateVersion}`,
    label: {
      en: rawActionText.trim(),
      ml: rawActionText.trim(),
    },
    subtext: resolved.narrativeOutcome,
    intentType: resolved.intentType,
    riskLevel: resolved.riskLevel,
    targetCharacterId: resolved.targetCharacterId,
    monthsAdvance: 2,
    effect: computed.effect,
    outcomeText: computed.outcomeOverride ?? resolved.narrativeOutcome,
    diaryTitle: resolved.diaryTitle,
  };

  const { nextState } = applyDynamicEventChoice(
    state,
    activeEvent,
    syntheticChoice,
    decisionKey
  );

  const finalState: GameState = {
    ...nextState,
    currentEvent: nextAiEvent ?? nextState.currentEvent,
    lastActionFeedback: {
      accepted: true,
      message: computed.outcomeOverride ?? resolved.narrativeOutcome,
    },
  };

  return {
    accepted: true,
    feedback: computed.outcomeOverride ?? resolved.narrativeOutcome,
    nextState: finalState,
  };
}

export function attachExternalNextEvent(
  state: GameState,
  event: DynamicLifeEvent
): GameState {
  return {
    ...state,
    currentEvent: event,
  };
}

export function retireAndSelectGoal(
  state: GameState,
  goal: PostRetirementGoal,
  customNote?: LocalizedText
): GameState {
  if (!canRetireFromCricket(state) && !state.retired) {
    return state;
  }

  const goalLabel = getPostRetirementGoalLabel(goal);
  const nextVersion = state.stateVersion + 1;
  const { timeline: nextTimeline, age: timelineAge, seasonLabel } =
    advanceTimelineByMonths(state.timeline, 2, state.birthYear);
  const nextAge = Math.max(state.age, timelineAge);

  const summaryText: LocalizedText = customNote ?? {
    en: `You folded your match whites with quiet dignity at age ${nextAge} and set a new life goal: ${goalLabel.en}.`,
    ml: `${nextAge}-ാം വയസ്സിൽ പ്രൊഫഷണൽ ക്രിക്കറ്റിനോട് വിടപറഞ്ഞ് നീ പുതിയൊരു ജീവിതലക്ഷ്യം തിരഞ്ഞെടുത്തു: ${goalLabel.ml}.`,
  };

  const retiredState: GameState = {
    ...state,
    version: 3,
    stateVersion: nextVersion,
    timeline: nextTimeline,
    age: nextAge,
    seasonLabel,
    retired: true,
    retirementAge: state.retirementAge ?? nextAge,
    postRetirementGoal: goal,
    contractStatus: deriveContractForTier(state.stats.selectionTier, true, goal),
    injuryStatus: { active: false, type: null, recoveryWeeksRemaining: 0 },
    lastOutcomeText: summaryText,
    lastActionFeedback: null,
    activeMatch: null,
    ended: false,
    diary: [
      {
        id: `diary_retire_${nextVersion}`,
        age: nextAge,
        dateLabel: state.timeline.seasonTag,
        title: {
          en: `New Chapter: ${goalLabel.en}`,
          ml: `പുതിയ അദ്ധ്യായം: ${goalLabel.ml}`,
        },
        summary: summaryText,
        category: 'milestone',
      },
      ...state.diary,
    ],
  };

  return {
    ...retiredState,
    currentEvent: generateDeterministicNextEvent(retiredState),
  };
}

export function resolveMatchBall(
  state: GameState,
  actionId: string,
  rng: () => number = Math.random
): GameState {
  const match = state.activeMatch;
  if (!match || match.completed) return state;

  const config = MATCH_ENCOUNTERS[match.encounterId];
  if (!config) return state;

  const phase = config.phases[match.phaseIndex];
  if (!phase) return state;

  const option = phase.options.find((o) => o.id === actionId) ?? phase.options[0];
  const attrs = state.attributes;

  const readinessPenalty = attrs.fatigue >= 65 ? -14 : attrs.fatigue >= 45 ? -6 : 2;
  const moraleBoost = attrs.morale >= 70 ? 5 : attrs.morale <= 35 ? -6 : 0;

  let baseSkill =
    attrs.technique * 0.45 +
    attrs.temperament * 0.35 +
    attrs.fitness * 0.2 +
    readinessPenalty +
    moraleBoost;

  if (option.type === 'aggressive') {
    baseSkill = baseSkill * 0.8 + attrs.power * 0.32;
  } else if (option.type === 'defensive') {
    baseSkill = baseSkill * 0.85 + attrs.temperament * 0.28;
  } else if (option.type === 'clever') {
    baseSkill = baseSkill * 0.82 + (attrs.technique + attrs.temperament) * 0.18;
  }

  const tierDifficulty =
    config.format === 'Trial'
      ? 36
      : config.format === 'First-Class'
        ? 49
        : config.format === 'State'
          ? 54
          : 58;

  const roll = rng() * 40 - 18;
  const margin = baseSkill - tierDifficulty + roll;

  let runsAdded = 0;
  const ballsAdded = 5;
  let dismissed = false;
  let injured = false;
  let logLine: LocalizedText = { en: '', ml: '' };

  if (attrs.fatigue >= 72 && option.type === 'aggressive' && rng() < 0.22) {
    injured = true;
    runsAdded = 4;
    logLine = {
      en: `${phase.overLabel.en}: Timed one past cover for four—then grabbed your hamstring mid-stride. Pain flared immediately.`,
      ml: `${phase.overLabel.ml}: കവറിലൂടെ ഒരു ഫോർ പായിച്ചെങ്കിലും ഓട്ടത്തിനിടയിൽ തുടയിലെ പേശി വലിഞ്ഞു. വേദന കൊണ്ട് തുടരാനായില്ല.`,
    };
  } else if (option.type === 'aggressive' && margin < -12) {
    dismissed = true;
    runsAdded = 2;
    logLine = {
      en: `${phase.overLabel.en}: Committed hard too early. The thick edge carried straight to second slip.`,
      ml: `${phase.overLabel.ml}: നേരത്തെ ഷോട്ടിന് തുനിഞ്ഞത് പിഴച്ചു. ബാറ്റിന്റെ അരികിൽ തട്ടിയ പന്ത് സെക്കൻഡ് സ്ലിപ്പിന്റെ കൈകളിൽ.`,
    };
  } else if (option.type === 'balanced' && margin < -17) {
    dismissed = true;
    runsAdded = 4;
    logLine = {
      en: `${phase.overLabel.en}: An unplayable delivery nipped back off the seam and clipped off stump.`,
      ml: `${phase.overLabel.ml}: അപ്രതീക്ഷിതമായി ഉള്ളിലേക്ക് കയറിയ പന്ത് ഓഫ് സ്റ്റമ്പ് ഇളക്കി.`,
    };
  } else if (option.type === 'defensive' && margin < -24) {
    dismissed = true;
    runsAdded = 1;
    logLine = {
      en: `${phase.overLabel.en}: A sharp lifter popped off the glove to short leg.`,
      ml: `${phase.overLabel.ml}: അപ്രതീക്ഷിതമായി ഉയർന്ന പന്ത് ഗ്ലൗസിൽ തട്ടി ഷോർട്ട് ലെഗിന്റെ കൈകളിലേക്ക്.`,
    };
  } else if (option.type === 'defensive') {
    runsAdded = margin > 16 ? 12 : margin > 2 ? 8 : 5;
    logLine = {
      en: `${phase.overLabel.en}: Soft hands, late movement, dead-centre defense. Collected ${runsAdded} calm runs.`,
      ml: `${phase.overLabel.ml}: മൃദുവായ കൈകളോടെ ശാന്തമായ പ്രതിരോധം. പതറാതെ ${runsAdded} റൺസ് നേടി.`,
    };
  } else if (option.type === 'balanced') {
    runsAdded = margin > 18 ? 19 : margin > 4 ? 14 : 9;
    logLine = {
      en: `${phase.overLabel.en}: Balanced weight transfer into the gap—picked up ${runsAdded} clean runs.`,
      ml: `${phase.overLabel.ml}: കൃത്യമായ ബാലൻസോടെ ഗ്യാപ്പിലേക്ക് തട്ടി ${runsAdded} റൺസ് സ്വന്തമാക്കി.`,
    };
  } else if (option.type === 'clever') {
    runsAdded = margin > 16 ? 21 : margin > 3 ? 15 : 8;
    logLine = {
      en: `${phase.overLabel.en}: Waited until the last split-second and manipulated the field for ${runsAdded} smart runs.`,
      ml: `${phase.overLabel.ml}: അവസാന നിമിഷം വരെ കാത്തുനിന്ന് ബുദ്ധിപൂർവ്വം ${runsAdded} റൺസ് നേടി.`,
    };
  } else {
    runsAdded = margin > 15 ? 26 : margin > 0 ? 18 : 11;
    logLine = {
      en: `${phase.overLabel.en}: Clean swing through the line—raced away to the boundary for ${runsAdded} fearless runs.`,
      ml: `${phase.overLabel.ml}: മനോഹരമായ ടൈമിംഗിലൂടെ പന്ത് ബൗണ്ടറി കടത്തി ${runsAdded} റൺസ് അടിച്ചെടുത്തു.`,
    };
  }

  const nextRuns = match.runsScored + runsAdded;
  const nextBalls = match.ballsFaced + ballsAdded;
  const nextPhase = match.phaseIndex + 1;
  const isFinalPhase = nextPhase >= config.phases.length;
  const completed = dismissed || injured || isFinalPhase;
  const succeeded =
    completed && !dismissed && !injured
      ? nextRuns >= config.targetScoreOrWickets
      : completed && nextRuns >= config.targetScoreOrWickets + 4;

  return {
    ...state,
    activeMatch: {
      ...match,
      phaseIndex: completed ? match.phaseIndex : nextPhase,
      runsScored: nextRuns,
      ballsFaced: nextBalls,
      dismissed,
      injured,
      ballLog: [...match.ballLog, logLine],
      completed,
      succeeded,
    },
  };
}

export function completeMatchAndAdvance(state: GameState): GameState {
  const match = state.activeMatch;
  if (!match || !match.completed) return state;

  const config = MATCH_ENCOUNTERS[match.encounterId];
  if (!config) return state;

  const nextNodeId = match.succeeded
    ? config.onSuccessNextNodeId
    : config.onFailureNextNodeId;
  const nextNode = STORY_NODES[nextNodeId];
  if (!nextNode) return state;

  const runs = match.runsScored;
  const newHighScore = Math.max(state.stats.highScore, runs);
  const fiftiesDelta = runs >= 50 && runs < 100 ? 1 : 0;
  const hundredsDelta = runs >= 100 ? 1 : 0;
  const star = match.dismissed ? '' : '*';

  const diaryTitle: LocalizedText = match.succeeded
    ? {
        en: `${config.successDiaryTitle.en} (${runs}${star} off ${match.ballsFaced}b)`,
        ml: `${config.successDiaryTitle.ml} (${runs}${star} റൺസ്, ${match.ballsFaced} പന്തുകൾ)`,
      }
    : {
        en: `${config.failureDiaryTitle.en} (${runs}${star} off ${match.ballsFaced}b)`,
        ml: `${config.failureDiaryTitle.ml} (${runs}${star} റൺസ്, ${match.ballsFaced} പന്തുകൾ)`,
      };

  const outcomeSummary: LocalizedText = match.succeeded
    ? {
        en: `Scored ${runs}${star} off ${match.ballsFaced} deliveries in ${config.title.en}. Selectors took quiet notice.`,
        ml: `${config.title.ml}-ൽ ${match.ballsFaced} പന്തിൽ ${runs}${star} റൺസ് നേടി. സെലക്ടർമാർ നിന്റെ ഇന്നിംഗ്സ് ശ്രദ്ധിച്ചു.`,
      }
    : match.injured
      ? {
          en: `Pulled up mid-innings on ${runs} off ${match.ballsFaced} deliveries—fatigue finally caught up with you.`,
          ml: `${match.ballsFaced} പന്തിൽ ${runs} റൺസിൽ നിൽക്കെ പേശീവലിവ് കാരണം മടങ്ങേണ്ടി വന്നു.`,
        }
      : {
          en: `Finished with ${runs}${star} off ${match.ballsFaced} deliveries—just shy of what the day demanded.`,
          ml: `${match.ballsFaced} പന്തിൽ ${runs}${star} റൺസിന് അവസാനിച്ചു—ലക്ഷ്യത്തിന് അരികിൽ വീണുപോയി.`,
        };

  const { timeline: nextTimeline, age: timelineAge } = advanceTimelineByOffset(
    nextNode.timelineOffsetMonths,
    nextNode.seasonLabel
  );

  let nextFlags = [...state.flags];
  if (!match.succeeded && !nextFlags.includes('recently_dropped')) {
    nextFlags.push('recently_dropped');
  } else if (match.succeeded) {
    nextFlags = nextFlags.filter((f) => f !== 'recently_dropped');
  }

  const nextInjury: InjuryStatus = match.injured
    ? {
        active: true,
        type: { en: 'Hamstring Strain', ml: 'തുടയിലെ പേശീവലിവ്' },
        recoveryWeeksRemaining: 6,
      }
    : state.injuryStatus;

  // Never end the career at ending_international_legacy — transition into dynamic open-ended life after test debut!
  const shouldEnterOpenLife =
    Boolean(nextNode.isEnding) || nextNode.choices.length === 0;

  const baseResult: GameState = {
    ...state,
    version: 3,
    stateVersion: state.stateVersion + 1,
    timeline: nextTimeline,
    age: Math.max(state.age, nextNode.ageDisplay, timelineAge),
    seasonLabel: nextNode.seasonLabel,
    currentNodeId: nextNode.id,
    lastOutcomeText: outcomeSummary,
    lastActionFeedback: null,
    activeMatch: null,
    injuryStatus: nextInjury,
    flags: nextFlags,
    ended: false,
    endingTitle: nextNode.endingArchetype ?? state.endingTitle,
    attributes: {
      ...state.attributes,
      morale: clamp(state.attributes.morale + (match.succeeded ? 8 : -7), 0, 100),
      reputation: clamp(state.attributes.reputation + (match.succeeded ? 10 : -2), 0, 100),
      fatigue: clamp(state.attributes.fatigue + (match.injured ? 12 : 6), 0, 100),
      fitness: clamp(state.attributes.fitness - (match.injured ? 10 : 0), 0, 100),
    },
    stats: {
      ...state.stats,
      matches: state.stats.matches + 1,
      innings: state.stats.innings + 1,
      runs: state.stats.runs + runs,
      highScore: newHighScore,
      fifties: state.stats.fifties + fiftiesDelta,
      hundreds: state.stats.hundreds + hundredsDelta,
      injuries: state.stats.injuries + (match.injured ? 1 : 0),
    },
    diary: [
      {
        id: `diary_match_${state.diary.length + 1}`,
        age: state.age,
        dateLabel: state.timeline.seasonTag,
        title: diaryTitle,
        summary: outcomeSummary,
        category: 'cricket',
      },
      ...state.diary,
    ],
  };

  if (shouldEnterOpenLife) {
    return {
      ...baseResult,
      currentEvent: generateDeterministicNextEvent(baseResult),
    };
  }

  return baseResult;
}
