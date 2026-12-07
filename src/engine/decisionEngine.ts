import { applyAttributeDeltas, clamp } from './attributes';
import { advanceTimelineByMonths } from './calendar';
import { applyCareerUpdates, deriveContractForTier, getTierIndex, TIER_ORDER } from './career';
import { generateDeterministicNextEvent } from './eventScheduler';
import { applyRelationshipDeltas } from './relationships';
import {
  ActionIntentType,
  CustomActionInterpretation,
  DiversityMemory,
  DynamicEventChoice,
  DynamicLifeEvent,
  GameState,
  InjuryStatus,
  LocalizedText,
  Relationship,
  StateEffect,
} from './types';

export function buildDecisionKey(
  eventId: string,
  decisionId: string,
  stateVersion: number
): string {
  return `${eventId}:${decisionId}:v${stateVersion}`;
}

export function updateDiversityMemory(
  memory: DiversityMemory,
  event: DynamicLifeEvent,
  intentType: ActionIntentType,
  decisionSummaryEn: string,
  stateVersion: number
): DiversityMemory {
  const pushBounded = <T,>(arr: T[], val: T, max: number): T[] => {
    const next = [...arr, val];
    return next.length > max ? next.slice(next.length - max) : next;
  };

  let unresolved = [...memory.unresolvedPlotlines];
  if (event.newPlotline && !unresolved.includes(event.newPlotline)) {
    unresolved.push(event.newPlotline);
  }
  if (event.resolvedPlotline) {
    unresolved = unresolved.filter((p) => p !== event.resolvedPlotline);
  }

  let recentChars = [...memory.recentCharacters];
  for (const ch of event.involvedCharacters) {
    recentChars = pushBounded(recentChars, ch, 8);
  }

  return {
    recentCategories: pushBounded(memory.recentCategories, event.category, 6),
    recentScenarios: pushBounded(memory.recentScenarios, event.scenarioKey, 8),
    recentMotifs: event.motifKey
      ? pushBounded(memory.recentMotifs, event.motifKey, 6)
      : memory.recentMotifs,
    recentChoiceIntents: pushBounded(memory.recentChoiceIntents, intentType, 6),
    recentCharacters: recentChars,
    recentDecisionsSummary: pushBounded(
      memory.recentDecisionsSummary,
      decisionSummaryEn,
      6
    ),
    unresolvedPlotlines: unresolved.slice(-6),
    lastDecisionAtVersion: stateVersion,
  };
}

export function interpretCustomActionLocally(
  state: GameState,
  rawInput: string
): CustomActionInterpretation {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  if (text.length < 4) {
    return {
      feasible: false,
      rejectionReason: {
        en: 'Describe your action in a few clear words before committing.',
        ml: 'നിങ്ങളുടെ തീരുമാനം വ്യക്തമായി കുറച്ചു വാക്കുകളിൽ എഴുതുക.',
      },
      intentType: 'accept_setback',
      riskLevel: 'low',
      effortLevel: 'light',
      diaryTitle: { en: 'Paused to reconsider', ml: 'ഒന്ന് മാറി ചിന്തിച്ചു' },
      narrativeOutcome: {
        en: 'You held back before acting.',
        ml: 'ഒരു തീരുമാനമെടുക്കുന്നതിന് മുമ്പ് നീ ഒന്ന് ആലോചിച്ചു.',
      },
    };
  }

  // Detect clear intent patterns deterministically
  let intentType: ActionIntentType = 'accept_setback';
  let riskLevel: 'low' | 'moderate' | 'high' = 'moderate';
  let effortLevel: 'light' | 'steady' | 'intense' = 'steady';
  let targetCharacterId: Relationship['id'] | undefined;

  if (/\b(father|rajesh|dad|appa|അച്ഛൻ)\b/i.test(text)) targetCharacterId = 'father';
  else if (/\b(mother|sunita|mom|amma|അമ്മ)\b/i.test(text)) targetCharacterId = 'mother';
  else if (/\b(rohan|friend|രോഹൻ)\b/i.test(text)) targetCharacterId = 'rohan';
  else if (/\b(kulkarni|coach|കോച്ച്)\b/i.test(text)) targetCharacterId = 'kulkarni';
  else if (/\b(meera|physio|മീര)\b/i.test(text)) targetCharacterId = 'meera';
  else if (/\b(vikram|വിക്രം)\b/i.test(text)) targetCharacterId = 'vikram';

  if (/\b(captain|india squad|test cap|national team|promote|demand selection)\b/i.test(lower)) {
    intentType = 'bold_ambition';
    riskLevel = 'high';
    effortLevel = 'intense';
  } else if (/\b(rest|sleep|ice|recover|physio|rehab|break|വിശ്രമം)\b/i.test(lower)) {
    intentType = 'rest_recover';
    riskLevel = 'low';
    effortLevel = 'light';
  } else if (/\b(study|exam|college|degree|books|read|പഠന)\b/i.test(lower)) {
    intentType = 'study_academics';
    riskLevel = 'low';
    effortLevel = 'steady';
  } else if (/\b(buy|gear|bat|academy|spend|loan|work|job|coach kids|tuition|money|earn|പണം|ജോലി)\b/i.test(lower)) {
    intentType = 'work_finances';
    riskLevel = 'low';
    effortLevel = 'steady';
  } else if (/\b(talk|apologize|visit|dinner|tea|call|help|family|സംസാരിക്ക|സഹായിക്ക)\b/i.test(lower)) {
    intentType = 'relationship_care';
    riskLevel = 'low';
    effortLevel = 'light';
  } else if (/\b(train|net|practice|bowling|batting|drill|fitness|run|sprint|നെറ്റ്സ്|പ്രാക്ടീസ്)\b/i.test(lower)) {
    intentType = 'train_cricket';
    riskLevel = 'moderate';
    effortLevel = 'intense';
  } else if (state.retired) {
    intentType = 'post_retirement_pursuit';
    riskLevel = 'low';
    effortLevel = 'steady';
  }

  return {
    feasible: true,
    intentType,
    riskLevel,
    targetCharacterId,
    effortLevel,
    diaryTitle: {
      en: `Personal choice: ${text.slice(0, 48)}`,
      ml: `സ്വന്തം തീരുമാനം: ${text.slice(0, 48)}`,
    },
    narrativeOutcome: {
      en: `You followed your own instinct: "${text}". The season responded honestly rather than bending on command.`,
      ml: `"${text}" എന്ന സ്വന്തം തീരുമാനവുമായി നീ മുന്നോട്ട് പോയി. സാഹചര്യങ്ങൾക്കനുസരിച്ച് അതിന്റെ ഫലം ജീവിതത്തിൽ പ്രതിഫലിച്ചു.`,
    },
  };
}

export function enforceCustomActionFeasibility(
  state: GameState,
  rawInput: string,
  interpretation: CustomActionInterpretation
): { feasible: boolean; reason?: LocalizedText; resolved: CustomActionInterpretation } {
  if (!interpretation.feasible) {
    return {
      feasible: false,
      reason: interpretation.rejectionReason ?? {
        en: 'That action cannot happen under your current circumstances.',
        ml: 'നിലവിലെ സാഹചര്യത്തിൽ ഈ തീരുമാനം പ്രാവർത്തികമാക്കാൻ കഴിയില്ല.',
      },
      resolved: interpretation,
    };
  }

  const lower = rawInput.toLowerCase();

  // Rule 1: Financial constraints (expensive purchases without funds)
  if (
    /\b(buy|purchase|imported|english willow|private academy|pay fee|new kit)\b/i.test(lower) &&
    state.attributes.finances < 2500
  ) {
    return {
      feasible: false,
      reason: {
        en: `You only have ₹${state.attributes.finances.toLocaleString()} saved—not enough for new academy gear or expensive willow right now.`,
        ml: `കൈയിൽ ₹${state.attributes.finances.toLocaleString()} മാത്രമേയുള്ളൂ—ഇപ്പോൾ വലിയ തുക ചെലവഴിക്കാൻ കഴിയില്ല.`,
      },
      resolved: interpretation,
    };
  }

  // Rule 2: Injury enforcement
  if (
    state.injuryStatus.active &&
    state.injuryStatus.recoveryWeeksRemaining > 0 &&
    (interpretation.intentType === 'play_match' ||
      /\b(play match|sprint|full pace|trial match|bowl flat out)\b/i.test(lower))
  ) {
    return {
      feasible: false,
      reason: {
        en: `Your ${state.injuryStatus.type?.en ?? 'injury'} still needs ${state.injuryStatus.recoveryWeeksRemaining} weeks of recovery. Meera refuses to clear you for full intensity.`,
        ml: `പരിക്ക് ഭേദമാകാൻ ഇനിയും ${state.injuryStatus.recoveryWeeksRemaining} ആഴ്ച വിശ്രമം ആവശ്യമാണ്. ഫിസിയോ മീര കളിക്കാൻ അനുമതി നൽകിയില്ല.`,
      },
      resolved: interpretation,
    };
  }

  // Rule 3: Age & retirement eligibility checks
  if (
    state.retired &&
    /\b(play u-16|u-19 trial|national selection trial|ranji debut)\b/i.test(lower)
  ) {
    return {
      feasible: false,
      reason: {
        en: 'You have retired from competitive playing squads. Look toward coaching, mentoring, commentary, or life beyond the crease.',
        ml: 'നീ സജീവ ക്രിക്കറ്റിൽ നിന്ന് വിരമിച്ചുകഴിഞ്ഞു. ഇനി കോച്ചിംഗ്, മെന്ററിംഗ്, അല്ലെങ്കിൽ മറ്റു മേഖലകളിലൂടെയാണ് മുന്നോട്ട് പോകേണ്ടത്.',
      },
      resolved: interpretation,
    };
  }

  if (state.age >= 20 && /\b(u-16|under-16|school team|u-19)\b/i.test(lower)) {
    return {
      feasible: false,
      reason: {
        en: `At age ${state.age}, you are no longer eligible for age-group junior trials.`,
        ml: `${state.age} വയസ്സായതിനാൽ ജൂനിയർ ഏജ്-ഗ്രൂപ്പ് ട്രയൽസിൽ പങ്കെടുക്കാൻ യോഗ്യതയില്ല.`,
      },
      resolved: interpretation,
    };
  }

  // Rule 4: Unrealistic instant leap / instant captaincy claim is NOT accepted as an automatic success
  if (
    /\b(become captain|make me captain|instant india|select me for india|skip to ranji)\b/i.test(
      lower
    ) &&
    (state.flags.includes('recently_dropped') || getTierIndex(state.stats.selectionTier) < 4)
  ) {
    return {
      feasible: true,
      resolved: {
        ...interpretation,
        intentType: 'bold_ambition',
        riskLevel: 'high',
        diaryTitle: {
          en: 'Pushed too hard for an unearned call-up',
          ml: 'അർഹത തെളിയിക്കും മുമ്പ് വലിയ സ്ഥാനത്തിനായി ശ്രമിച്ചു',
        },
        narrativeOutcome: {
          en: 'You lobbied aggressively for immediate selection and leadership. Selectors reminded you coldly that squad places are earned on scorecards over months, not demanded in corridors.',
          ml: 'ഉടൻ തന്നെ ടീമിൽ സ്ഥാനവും ക്യാപ്റ്റൻസിയും വേണമെന്ന് നീ ആവശ്യപ്പെട്ടു. എന്നാൽ കോറിഡോറുകളിലല്ല, മൈതാനത്ത് റൺസ് നേടിയാണ് സ്ഥാനം ഉറപ്പിക്കേണ്ടതെന്ന് സെലക്ടർമാർ തണുത്ത മറുപടി നൽകി.',
        },
      },
    };
  }

  return { feasible: true, resolved: interpretation };
}

export function computeConsequencesFromIntent(
  state: GameState,
  intentType: ActionIntentType,
  riskLevel: 'low' | 'moderate' | 'high',
  effortLevel: 'light' | 'steady' | 'intense',
  targetCharacterId?: Relationship['id'],
  monthsAdvance = 2,
  rng: () => number = Math.random
): {
  effect: StateEffect;
  outcomeOverride?: LocalizedText;
  injuryTriggered?: boolean;
  promotedToTier?: string;
} {
  const fatigueDelta = effortLevel === 'intense' ? 9 : effortLevel === 'steady' ? 4 : -14;
  const effect: StateEffect = { monthsAdvance };

  if (targetCharacterId) {
    effect.relationships = {
      [targetCharacterId]: {
        closeness: intentType === 'bold_ambition' && riskLevel === 'high' ? -4 : 6,
        trust: intentType === 'bold_ambition' && riskLevel === 'high' ? -5 : 5,
      },
    };
  }

  switch (intentType) {
    case 'train_cricket': {
      const overtrained = state.attributes.fatigue >= 76 && riskLevel !== 'low';
      if (overtrained && rng() < 0.65) {
        const nextInjury: InjuryStatus = {
          active: true,
          type: { en: 'Hamstring & Back Strain', ml: 'പേശീവലിവും പുറംവേദനയും' },
          recoveryWeeksRemaining: 6,
        };
        effect.fatigue = 10;
        effect.fitness = -8;
        effect.morale = -6;
        effect.incrementInjuries = 1;
        effect.setInjury = nextInjury;
        return {
          effect,
          injuryTriggered: true,
          outcomeOverride: {
            en: 'You pushed hard through heavy fatigue—and pulled up sharp mid-session. Rest is no longer optional.',
            ml: 'അമിത ക്ഷീണം വകവയ്ക്കാതെ പരിശീലിച്ചതോടെ പേശീവലിവ് പിടിപെട്ടു. ഇനി വിശ്രമിക്കാതെ തരമില്ല.',
          },
        };
      }
      if (state.profile.role === 'FastBowler' || state.profile.role === 'SpinAllRounder') {
        effect.bowling = 3;
        effect.technique = 1;
      } else {
        effect.technique = 3;
        effect.temperament = 2;
      }
      effect.fitness = 2;
      effect.fatigue = fatigueDelta;
      effect.morale = 2;
      // Steady training slowly clears recently_dropped flag
      if (state.flags.includes('recently_dropped') && state.attributes.technique >= 42) {
        effect.clearFlags = ['recently_dropped'];
        effect.setFlags = ['comeback_grind_done'];
      }
      break;
    }

    case 'rest_recover': {
      effect.fatigue = -22;
      effect.fitness = 4;
      effect.morale = 5;
      if (state.injuryStatus.active) {
        effect.decrementInjuryWeeks = Math.max(4, monthsAdvance * 4);
      }
      break;
    }

    case 'study_academics': {
      effect.academics = 6;
      effect.temperament = 2;
      effect.fatigue = 2;
      effect.relationships = {
        ...effect.relationships,
        father: {
          closeness: (effect.relationships?.father?.closeness ?? 0) + 4,
          trust: (effect.relationships?.father?.trust ?? 0) + 5,
        },
      };
      break;
    }

    case 'work_finances': {
      const earned = state.retired ? 3200 : 2100;
      effect.finances = earned;
      effect.fatigue = 6;
      effect.reputation = 1;
      break;
    }

    case 'relationship_care': {
      const charId = targetCharacterId ?? 'mother';
      effect.morale = 5;
      effect.fatigue = -4;
      effect.relationships = {
        ...effect.relationships,
        [charId]: {
          closeness: 9,
          trust: 7,
          drifted: false,
        },
      };
      break;
    }

    case 'accept_setback': {
      effect.temperament = 4;
      effect.morale = 3;
      effect.fatigue = -6;
      if (state.flags.includes('recently_dropped')) {
        effect.clearFlags = ['recently_dropped'];
        effect.setFlags = ['comeback_grind_done'];
      }
      break;
    }

    case 'bold_ambition': {
      if (state.flags.includes('recently_dropped') || state.injuryStatus.active) {
        effect.morale = -4;
        effect.reputation = -3;
        effect.fatigue = 5;
        return {
          effect,
          outcomeOverride: {
            en: 'Trying to force your way upward right after being dropped backfired quietly. Coaches expect grounded innings before fresh promises.',
            ml: 'സ്ക്വാഡിൽ നിന്ന് ഒഴിവായതിന് തൊട്ടുപിന്നാലെ വലിയ സ്ഥാനങ്ങൾ ആവശ്യപ്പെട്ടത് തിരിച്ചടിയായി. സ്ഥിരതയാർന്ന പ്രകടനമാണ് കോച്ചുമാർ പ്രതീക്ഷിക്കുന്നത്.',
          },
        };
      }

      const readiness =
        state.attributes.technique * 0.4 +
        state.attributes.temperament * 0.35 +
        state.attributes.reputation * 0.25 -
        state.attributes.fatigue * 0.25;
      const roll = rng() * 30;
      if (readiness + roll >= 52 && !state.retired) {
        effect.reputation = 6;
        effect.morale = 5;
        effect.fatigue = 8;
        const currIdx = getTierIndex(state.stats.selectionTier);
        if (
          currIdx < TIER_ORDER.length - 1 &&
          state.attributes.reputation >= 28 + currIdx * 10 &&
          state.flags.includes('comeback_grind_done')
        ) {
          const nextTier = TIER_ORDER[currIdx + 1];
          effect.setTier = nextTier;
          effect.clearFlags = ['comeback_grind_done'];
          return { effect, promotedToTier: nextTier };
        }
      } else {
        effect.morale = -3;
        effect.reputation = -1;
        effect.fatigue = 7;
      }
      break;
    }

    case 'post_retirement_pursuit': {
      effect.reputation = 4;
      effect.morale = 5;
      effect.finances = 2800;
      effect.fatigue = 3;
      break;
    }

    case 'play_match': {
      // Handled via encounter or simulated club match
      const perfRoll =
        state.attributes.technique * 0.45 +
        state.attributes.temperament * 0.35 +
        state.attributes.fitness * 0.2 -
        state.attributes.fatigue * 0.25 +
        rng() * 25;
      const won = perfRoll >= 52;
      const scored = Math.max(6, Math.round(perfRoll * 0.72));
      effect.fatigue = 8;
      effect.morale = won ? 7 : -5;
      effect.reputation = won ? 5 : -2;
      if (!won && state.stats.selectionTier !== 'School & Maidan' && rng() < 0.3) {
        effect.incrementDropped = 1;
        effect.setFlags = ['recently_dropped'];
      }
      return {
        effect,
        outcomeOverride: won
          ? {
              en: `You anchored a composed ${scored} in tough conditions. Selectors marked your consistency without fanfare.`,
              ml: `പ്രയാസകരമായ സാഹചര്യത്തിൽ നീ ${scored} റൺസ് നേടി ടീമിന് കരുത്തായി. സെലക്ടർമാർ ആ സ്ഥിരത ശ്രദ്ധിച്ചു.`,
            }
          : {
              en: `Managed ${scored} before a sharp delivery found the edge. Back to the nets on Monday morning.`,
              ml: `${scored} റൺസിൽ നിൽക്കെ മികച്ചൊരു പന്തിൽ പുറത്തായി. തിങ്കളാഴ്ച രാവിലെ വീണ്ടും നെറ്റ്സിലേക്ക് മടങ്ങേണ്ടി വരും.`,
            },
      };
    }

    case 'retire_transition': {
      effect.morale = 4;
      effect.fatigue = -15;
      break;
    }
  }

  return { effect };
}

export function applyDynamicEventChoice(
  state: GameState,
  event: DynamicLifeEvent,
  choice: DynamicEventChoice,
  overrideDecisionKey?: string
): { nextState: GameState; alreadyProcessed: boolean } {
  const decisionKey =
    overrideDecisionKey ??
    buildDecisionKey(event.id, choice.id, state.stateVersion);

  if (state.processedDecisionKeys.includes(decisionKey)) {
    return { nextState: state, alreadyProcessed: true };
  }

  const months = choice.monthsAdvance ?? event.monthsAdvance ?? 2;
  const computed = choice.effect
    ? { effect: { ...choice.effect, monthsAdvance: months } }
    : computeConsequencesFromIntent(
        state,
        choice.intentType,
        choice.riskLevel,
        choice.riskLevel === 'high' ? 'intense' : 'steady',
        choice.targetCharacterId,
        months
      );

  const effect = computed.effect;

  let flags = [...state.flags];
  if (effect.setFlags) {
    for (const f of effect.setFlags) {
      if (!flags.includes(f)) flags.push(f);
    }
  }
  if (effect.clearFlags) {
    flags = flags.filter((f) => !effect.clearFlags?.includes(f));
  }

  const nextAttributes = applyAttributeDeltas(state.attributes, effect);
  const nextRelationships = applyRelationshipDeltas(
    state.relationships,
    effect.relationships
  );
  const nextStats = applyCareerUpdates(state.stats, effect, state);

  // Injury recovery countdown
  let nextInjury = { ...state.injuryStatus };
  if (effect.setInjury) {
    nextInjury = effect.setInjury;
  } else if (nextInjury.active && effect.decrementInjuryWeeks) {
    const remaining = Math.max(
      0,
      nextInjury.recoveryWeeksRemaining - effect.decrementInjuryWeeks
    );
    nextInjury =
      remaining === 0
        ? { active: false, type: null, recoveryWeeksRemaining: 0 }
        : { ...nextInjury, recoveryWeeksRemaining: remaining };
  } else if (nextInjury.active) {
    const naturalHeal = Math.max(0, nextInjury.recoveryWeeksRemaining - months * 2);
    nextInjury =
      naturalHeal === 0
        ? { active: false, type: null, recoveryWeeksRemaining: 0 }
        : { ...nextInjury, recoveryWeeksRemaining: naturalHeal };
  }

  const { timeline: nextTimeline, age: timelineAge, seasonLabel } =
    advanceTimelineByMonths(state.timeline, months, state.birthYear);
  const nextAge = Math.max(state.age, timelineAge);

  const outcomeText: LocalizedText =
    computed.outcomeOverride ??
    choice.outcomeText ?? {
      en: `You chose: ${choice.label.en}. Time moved forward quietly, leaving its mark on your form and relationships.`,
      ml: `നീ "${choice.label.ml}" എന്ന തീരുമാനം തിരഞ്ഞെടുത്തു. കാലം മുന്നോട്ട് നീങ്ങുമ്പോൾ അത് നിന്റെ കളിയെയും ബന്ധങ്ങളെയും സ്വാധീനിച്ചു.`,
    };

  const diaryTitle: LocalizedText =
    choice.diaryTitle ?? {
      en: choice.label.en,
      ml: choice.label.ml,
    };

  const diaryEntry = {
    id: `diary_v${state.stateVersion + 1}_${choice.id}`,
    age: nextAge,
    dateLabel: state.timeline.seasonTag,
    title: diaryTitle,
    summary: outcomeText,
    category:
      choice.diaryCategory ??
      (event.category === 'family' || event.category === 'relationship'
        ? 'relationship'
        : event.category === 'match_trial' || event.category === 'training'
          ? 'cricket'
          : 'life'),
  } as const;

  const nextVersion = state.stateVersion + 1;
  const nextMemory = updateDiversityMemory(
    state.careerMemory,
    event,
    choice.intentType,
    `${event.scenarioKey}:${choice.label.en}`,
    nextVersion
  );

  const nextContract =
    effect.setContract ??
    deriveContractForTier(
      nextStats.selectionTier,
      state.retired,
      state.postRetirementGoal
    );

  // If this was a play_match in open-ended mode, record match stats deterministically
  const finalStats =
    choice.intentType === 'play_match' && !choice.startsMatchId
      ? {
          ...nextStats,
          matches: nextStats.matches + 1,
          innings: nextStats.innings + 1,
          runs: nextStats.runs + clamp(Math.round(nextAttributes.technique * 0.65), 8, 95),
        }
      : nextStats;

  const intermediateState: GameState = {
    ...state,
    version: 3,
    stateVersion: nextVersion,
    processedDecisionKeys: [...state.processedDecisionKeys.slice(-49), decisionKey],
    timeline: nextTimeline,
    age: nextAge,
    seasonLabel,
    lastOutcomeText: outcomeText,
    lastActionFeedback: null,
    attributes: nextAttributes,
    relationships: nextRelationships,
    stats: finalStats,
    contractStatus: nextContract,
    injuryStatus: nextInjury,
    careerMemory: nextMemory,
    flags,
    diary: [diaryEntry, ...state.diary],
    ended: false,
  };

  const nextEvent = generateDeterministicNextEvent(intermediateState);

  return {
    alreadyProcessed: false,
    nextState: {
      ...intermediateState,
      currentEvent: nextEvent,
    },
  };
}
