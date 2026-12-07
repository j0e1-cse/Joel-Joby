import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateAIEventPayload,
  validateCustomActionInterpretation,
} from './aiSchema.ts';
import { isChronologicalAdvance } from './calendar.ts';
import { canBePromotedAfterDrop, canEarnCaptaincy } from './career.ts';
import { auditEntireStoryGraph, validateTransitionContinuity } from './continuity.ts';
import { applyDynamicEventChoice, buildDecisionKey } from './decisionEngine.ts';
import { generateDeterministicNextEvent } from './eventScheduler.ts';
import { t } from './localization.ts';
import {
  applyChoice,
  applyCustomAction,
  completeMatchAndAdvance,
  createInitialGameState,
  getResolvedChoices,
  resolveMatchBall,
  retireAndSelectGoal,
  validateOriginConfig,
} from './narrativeEngine.ts';
import {
  deserializeGameState,
  migrateV2ToV3,
  serializeGameState,
} from './persistence.ts';
import { STORY_NODES } from './storyData.ts';

test('Origin validation & story graph continuity audit pass cleanly', () => {
  const emptyResult = validateOriginConfig({
    name: '   ',
    hometown: 'Kochi',
    background: 'WorkingClass',
    role: 'OpeningBatter',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.nameError);

  const report = auditEntireStoryGraph();
  assert.equal(
    report.valid,
    true,
    `Story graph audit failed: ${report.issues.join('; ')}`
  );
});

test('TEST 1: Failing a district selection trial continues with realistic alternative opportunities', () => {
  const base = createInitialGameState({
    name: 'Dev',
    hometown: 'Thrissur',
    background: 'CricketLegacy',
    role: 'OpeningBatter',
  });
  const weakTrialState = {
    ...base,
    currentNodeId: 'age_16_district_trial_intro',
    attributes: {
      ...base.attributes,
      technique: 18,
      temperament: 15,
      power: 15,
      fatigue: 65,
      morale: 20,
    },
  };

  let failState = applyChoice(weakTrialState, 'enter_district_trial_match');
  assert.ok(failState.activeMatch);
  failState = resolveMatchBall(failState, 'cover_drive', () => 0.01);
  assert.equal(failState.activeMatch?.completed, true);
  assert.equal(failState.activeMatch?.succeeded, false);

  const postFail = completeMatchAndAdvance(failState);
  assert.equal(postFail.currentNodeId, 'age_16_dropped_district');
  assert.equal(postFail.ended, false);
  assert.ok(STORY_NODES[postFail.currentNodeId].choices.length >= 2);

  // Career continues forward into alternative life/club crossroads
  const nextChoice = STORY_NODES[postFail.currentNodeId].choices[0];
  const continued = applyChoice(postFail, nextChoice.id);
  assert.equal(continued.ended, false);
  assert.ok(continued.age >= postFail.age);
});

test('TEST 2: Getting dropped blocks immediate captaincy or instant promotion without believable progression', () => {
  const base = createInitialGameState({
    name: 'Karthik',
    hometown: 'Kollam',
    background: 'WorkingClass',
    role: 'FastBowler',
  });
  const droppedState = {
    ...base,
    age: 19,
    stats: {
      ...base.stats,
      matches: 4,
      timesDropped: 1,
      selectionTier: 'Club First XI' as const,
    },
    attributes: {
      ...base.attributes,
      temperament: 60,
      reputation: 34,
    },
    flags: ['recently_dropped'],
  };

  assert.equal(canEarnCaptaincy(droppedState), false);
  assert.equal(canBePromotedAfterDrop(droppedState, 'District U-16'), false);

  const event = generateDeterministicNextEvent(droppedState);
  assert.equal(event.category, 'setback');

  const ambitiousChoice = event.choices.find((c) => c.intentType === 'bold_ambition');
  assert.ok(ambitiousChoice);
  const { nextState } = applyDynamicEventChoice(droppedState, event, ambitiousChoice);
  assert.equal(nextState.stats.selectionTier, 'Club First XI');
  assert.equal(nextState.stats.captaincyEarned, false);
});

test('TEST 3: Different habits/decisions reshape future options while keeping recorded diary history intact', () => {
  const initial = createInitialGameState({
    name: 'Arjun',
    hometown: 'Kochi',
    background: 'WorkingClass',
    role: 'FastBowler',
  });
  const afterDawn = applyChoice(initial, 'stay_extra_throwdowns');
  const recordedEntryTitle = afterDawn.diary[0].title.en;

  const afterBooks = applyChoice(afterDawn, 'focus_on_books_month');
  // Prior diary entry remains immutable in history
  const preserved = afterBooks.diary.find((d) => d.title.en === recordedEntryTitle);
  assert.ok(preserved);

  // Low finances lock paid equipment options while higher finances unlock them
  const lowMoneyState = {
    ...afterBooks,
    attributes: { ...afterBooks.attributes, finances: 100 },
  };
  const resolvedLow = getResolvedChoices(STORY_NODES.age_15_monsoon_nets, lowMoneyState);
  const repairChoiceLow = resolvedLow.find(
    (r) => r.choice.id === 'repair_bat_and_talk_rohan'
  );
  assert.equal(repairChoiceLow?.unlocked, false);

  const enoughMoneyState = {
    ...afterBooks,
    attributes: { ...afterBooks.attributes, finances: 4500 },
  };
  const resolvedHigh = getResolvedChoices(
    STORY_NODES.age_15_monsoon_nets,
    enoughMoneyState
  );
  const repairChoiceHigh = resolvedHigh.find(
    (r) => r.choice.id === 'repair_bat_and_talk_rohan'
  );
  assert.equal(repairChoiceHigh?.unlocked, true);
});

test('TEST 4: Event diversity prevents back-to-back repetition across multiple open-ended turns', () => {
  let state = createInitialGameState({
    name: 'Nikhil',
    hometown: 'Palakkad',
    background: 'AcademicFamily',
    role: 'SpinAllRounder',
  });
  state = {
    ...state,
    age: 20,
    currentEvent: generateDeterministicNextEvent(state),
  };

  const scenariosSeen: string[] = [];
  const categoriesSeen: string[] = [];

  for (let step = 0; step < 6; step++) {
    const evt = state.currentEvent!;
    scenariosSeen.push(evt.scenarioKey);
    categoriesSeen.push(evt.category);
    if (step > 0) {
      assert.notEqual(
        scenariosSeen[step],
        scenariosSeen[step - 1],
        'Adjacent events must not repeat the same scenarioKey'
      );
    }
    state = applyChoice(state, evt.choices[0].id);
  }

  const uniqueScenarios = new Set(scenariosSeen);
  const uniqueCategories = new Set(categoriesSeen);
  assert.ok(uniqueScenarios.size >= 4, `Expected >= 4 unique scenarios, got ${uniqueScenarios.size}`);
  assert.ok(uniqueCategories.size >= 3, `Expected >= 3 unique categories, got ${uniqueCategories.size}`);
});

test('TEST 5: Bilingual EN <-> ML rendering shares exact underlying state without restarting or mutating', () => {
  const initial = createInitialGameState({
    name: 'Vivek',
    hometown: 'Kannur',
    background: 'AcademicFamily',
    role: 'MiddleOrder',
  });
  const after = applyChoice(initial, 'stay_extra_throwdowns');
  const enTitle = t(after.diary[0].title, 'en');
  const mlTitle = t(after.diary[0].title, 'ml');

  assert.ok(enTitle.length > 0);
  assert.ok(/[\u0D00-\u0D7F]/.test(mlTitle));
  assert.equal(after.age, initial.age);
  assert.equal(after.stateVersion, initial.stateVersion + 1);
});

test('TEST 6: Retirement transitions into Post-Retirement Life Goals and continues indefinitely without ending', () => {
  const base = createInitialGameState({
    name: 'Sooraj',
    hometown: 'Kottayam',
    background: 'CricketLegacy',
    role: 'OpeningBatter',
  });
  const veteran = {
    ...base,
    age: 31,
    stats: {
      ...base.stats,
      matches: 48,
      runs: 3420,
      selectionTier: 'First-Class Ranji' as const,
    },
  };

  const retiredState = retireAndSelectGoal(veteran, 'Coaching');
  assert.equal(retiredState.retired, true);
  assert.equal(retiredState.ended, false);
  assert.equal(retiredState.postRetirementGoal, 'Coaching');
  assert.equal(retiredState.contractStatus, 'Coaching Salary');
  assert.ok(retiredState.currentEvent);
  assert.notEqual(retiredState.currentEvent.category, 'match_trial');

  // Player continues playing post-retirement episodes and can switch life goals
  const afterCoachingTurn = applyChoice(
    retiredState,
    retiredState.currentEvent.choices[0].id
  );
  assert.equal(afterCoachingTurn.retired, true);
  assert.equal(afterCoachingTurn.ended, false);
  assert.ok(isChronologicalAdvance(retiredState.timeline, afterCoachingTurn.timeline));

  const commentaryState = retireAndSelectGoal(afterCoachingTurn, 'Commentary');
  assert.equal(commentaryState.postRetirementGoal, 'Commentary');
  assert.equal(commentaryState.ended, false);
});

test('TEST 7: Starting a new career initializes fresh independent state', () => {
  const careerOne = createInitialGameState({
    name: 'Anoop',
    hometown: 'Kochi',
    background: 'WorkingClass',
    role: 'FastBowler',
  });
  const careerTwo = createInitialGameState({
    name: 'Siddharth',
    hometown: 'Calicut',
    background: 'AcademicFamily',
    role: 'OpeningBatter',
  });

  assert.equal(careerTwo.stateVersion, 1);
  assert.equal(careerTwo.retired, false);
  assert.equal(careerTwo.stats.teamName, 'Calicut School XI');
  assert.notEqual(careerOne.attributes.academics, careerTwo.attributes.academics);
  assert.notEqual(careerOne.attributes.bowling, careerTwo.attributes.bowling);
});

test('TEST 8: Custom player actions enforce feasibility rules and realistic consequences', () => {
  const base = createInitialGameState({
    name: 'Rishabh',
    hometown: 'Alappuzha',
    background: 'WorkingClass',
    role: 'MiddleOrder',
  });

  // 8a. Reject buying expensive gear when broke
  const broke = { ...base, attributes: { ...base.attributes, finances: 300 } };
  const buyFail = applyCustomAction(
    broke,
    'Buy an imported English willow bat from the store'
  );
  assert.equal(buyFail.accepted, false);
  assert.equal(buyFail.nextState.stateVersion, broke.stateVersion);
  assert.ok(buyFail.feedback?.en.length);
  assert.ok(/[\u0D00-\u0D7F]/.test(buyFail.feedback?.ml ?? ''));

  // 8b. Reject playing intense match while actively injured
  const injured = {
    ...base,
    injuryStatus: {
      active: true,
      type: { en: 'Hamstring Strain', ml: 'തുടയിലെ പേശീവലിവ്' },
      recoveryWeeksRemaining: 6,
    },
  };
  const playInjured = applyCustomAction(
    injured,
    'Play full pace trial match tomorrow morning'
  );
  assert.equal(playInjured.accepted, false);

  // 8c. Reject unrealistic instant captaincy demand while dropped
  const dropped = {
    ...base,
    flags: ['recently_dropped'],
    stats: { ...base.stats, selectionTier: 'Club First XI' as const },
  };
  const demandCap = applyCustomAction(
    dropped,
    'Demand selectors make me captain immediately'
  );
  assert.equal(demandCap.accepted, true);
  assert.equal(demandCap.nextState.stats.captaincyEarned, false);
  assert.ok(demandCap.nextState.attributes.morale < dropped.attributes.morale);

  // 8d. Valid rest action during injury reduces recovery weeks
  const rehabStep = applyCustomAction(
    injured,
    'Rest at home and follow Meera physio exercises'
  );
  assert.equal(rehabStep.accepted, true);
  assert.ok(
    rehabStep.nextState.injuryStatus.recoveryWeeksRemaining <
      injured.injuryStatus.recoveryWeeksRemaining
  );
});

test('TEST 9: Persistence round-trips v3 state, migrates v2 saves non-destructively, and deduplicates stateVersion', () => {
  const v3State = createInitialGameState({
    name: 'Meghna',
    hometown: 'Kozhikode',
    background: 'AcademicFamily',
    role: 'SpinAllRounder',
  });
  const json = serializeGameState(v3State);
  const restored = deserializeGameState(json);
  assert.deepEqual(restored, v3State);
  assert.equal(deserializeGameState('{broken'), null);
  assert.equal(deserializeGameState('{"version": 1}'), null);

  // Migrate legacy v2 ended save -> open-ended v3 retired save preserving all history
  const legacyV2Payload = {
    ...v3State,
    version: 2,
    age: 32,
    ended: true,
    currentNodeId: 'ending_coach_mentor',
    stats: { ...v3State.stats, runs: 2450, matches: 35 },
  };
  const migrated = migrateV2ToV3(legacyV2Payload as unknown as Record<string, unknown>);
  assert.ok(migrated);
  assert.equal(migrated.version, 3);
  assert.equal(migrated.retired, true);
  assert.equal(migrated.ended, false);
  assert.equal(migrated.postRetirementGoal, 'Coaching');
  assert.equal(migrated.stats.runs, 2450);

  // Duplicate decision key check prevents re-processing same stateVersion decision
  const evt = generateDeterministicNextEvent(v3State);
  const s1 = { ...v3State, currentEvent: evt };
  const key = buildDecisionKey(evt.id, evt.choices[0].id, s1.stateVersion);
  const firstRun = applyDynamicEventChoice(s1, evt, evt.choices[0], key);
  assert.equal(firstRun.alreadyProcessed, false);
  const replayAttempt = applyDynamicEventChoice(
    { ...s1, processedDecisionKeys: firstRun.nextState.processedDecisionKeys },
    evt,
    evt.choices[0],
    key
  );
  assert.equal(replayAttempt.alreadyProcessed, true);
});

test('TEST 10: Invalid or contradictory AI output is rejected and safely falls back to local event', () => {
  const schoolState = createInitialGameState({
    name: 'Harish',
    hometown: 'Aluva',
    background: 'WorkingClass',
    role: 'OpeningBatter',
  });

  // 10a. Reject forbidden direct stat override from AI
  const forbiddenMutationPayload = {
    category: 'training',
    scenarioKey: 'ai_bad_stats',
    mood: 'dawn',
    monthsAdvance: 2,
    chapterTitle: { en: 'Morning Nets', ml: 'പ്രഭാത നെറ്റ്സ്' },
    location: { en: 'Aluva Ground', ml: 'ആലുവ മൈതാനം' },
    paragraphs: [{ en: 'You practiced hard.', ml: 'നീ കഠിനമായി പരിശീലിച്ചു.' }],
    attributes: { technique: 99 },
    choices: [
      {
        id: 'c1',
        label: { en: 'Keep batting', ml: 'ബാറ്റിംഗ് തുടരുക' },
        subtext: { en: 'Focus on defense.', ml: 'പ്രതിരോധത്തിൽ ശ്രദ്ധിക്കുക.' },
        intentType: 'train_cricket',
        riskLevel: 'low',
      },
      {
        id: 'c2',
        label: { en: 'Go home early', ml: 'നേരത്തെ വീട്ടിൽ പോകുക' },
        subtext: { en: 'Rest legs.', ml: 'കാലുകൾക്ക് വിശ്രമം നൽകുക.' },
        intentType: 'rest_recover',
        riskLevel: 'low',
      },
    ],
  };
  const mutationCheck = validateAIEventPayload(forbiddenMutationPayload, schoolState);
  assert.equal(mutationCheck.valid, false);
  assert.ok(mutationCheck.reasons.some((r) => r.includes('forbidden')));

  // 10b. Reject impossible Test debut while at School & Maidan tier
  const impossibleLeapPayload = {
    ...forbiddenMutationPayload,
    attributes: undefined,
    scenarioKey: 'ai_impossible_debut',
    chapterTitle: { en: 'Test Cap & International Debut', ml: 'ടെസ്റ്റ് അരങ്ങേറ്റം' },
    paragraphs: [
      {
        en: 'Selectors hand you an international debut in the India squad at age 14.',
        ml: 'പതിനാലാം വയസ്സിൽ നിനക്ക് ഇന്ത്യൻ ടീമിൽ അരങ്ങേറ്റം ലഭിക്കുന്നു.',
      },
    ],
  };
  const leapCheck = validateAIEventPayload(impossibleLeapPayload, schoolState);
  assert.equal(leapCheck.valid, false);

  // 10c. Reject Manglish / missing Malayalam script in custom action interpretation
  const manglishInterp = validateCustomActionInterpretation({
    feasible: true,
    intentType: 'train_cricket',
    riskLevel: 'low',
    effortLevel: 'steady',
    diaryTitle: { en: 'Morning drill', ml: 'Morning drill cheythu' },
    narrativeOutcome: { en: 'Good session.', ml: 'Nalla session aayirunnu.' },
  });
  assert.equal(manglishInterp.valid, false);

  // 10d. Safe fallback produces a valid bilingual playable event
  const fallback = generateDeterministicNextEvent(schoolState);
  assert.ok(fallback.choices.length >= 2);
  assert.ok(/[\u0D00-\u0D7F]/.test(fallback.chapterTitle.ml));

  // Verify continuity audit helper still passes on initial transitions
  const continuity = validateTransitionContinuity(
    schoolState,
    STORY_NODES.age_14_kitchen
  );
  assert.equal(continuity.valid, true);
});
