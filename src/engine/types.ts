export type Language = 'en' | 'ml';

export interface LocalizedText {
  en: string;
  ml: string;
}

export type FamilyBackground = 'WorkingClass' | 'AcademicFamily' | 'CricketLegacy';

export type CricketRole =
  | 'OpeningBatter'
  | 'MiddleOrder'
  | 'FastBowler'
  | 'SpinAllRounder';

export type SelectionTier =
  | 'School & Maidan'
  | 'Club First XI'
  | 'District U-16'
  | 'State U-19'
  | 'First-Class Ranji'
  | 'India A Tour'
  | 'International Cap'
  | 'Beyond Cricket';

export type ContractStatus =
  | 'None'
  | 'Club Stipend'
  | 'State Match Fees'
  | 'Central Retainer'
  | 'Coaching Salary'
  | 'Retired';

export type PostRetirementGoal =
  | 'Coaching'
  | 'CricketAdministration'
  | 'Commentary'
  | 'Business'
  | 'FamilyLife'
  | 'Mentoring'
  | 'PersonalInterests';

export interface InjuryStatus {
  active: boolean;
  type: LocalizedText | null;
  recoveryWeeksRemaining: number;
}

export type SceneMood =
  | 'dawn'
  | 'kitchen'
  | 'monsoon'
  | 'quiet'
  | 'match'
  | 'stadium';

export type EventCategory =
  | 'training'
  | 'family'
  | 'academics'
  | 'finances'
  | 'match_trial'
  | 'setback'
  | 'relationship'
  | 'injury_recovery'
  | 'milestone'
  | 'post_retirement';

export type ActionIntentType =
  | 'train_cricket'
  | 'rest_recover'
  | 'study_academics'
  | 'work_finances'
  | 'relationship_care'
  | 'bold_ambition'
  | 'accept_setback'
  | 'play_match'
  | 'retire_transition'
  | 'post_retirement_pursuit';

export interface TimelineDate {
  year: number;
  monthIndex: number; // 0 (Jan) - 11 (Dec)
  seasonTag: LocalizedText;
}

export interface OriginConfig {
  name: string;
  hometown: string;
  background: FamilyBackground;
  role: CricketRole;
}

export interface PlayerAttributes {
  technique: number;     // 0 - 100
  temperament: number;   // 0 - 100
  power: number;         // 0 - 100
  bowling: number;       // 0 - 100
  fitness: number;       // 0 - 100
  fatigue: number;       // 0 - 100
  academics: number;     // 0 - 100
  morale: number;        // 0 - 100
  reputation: number;    // 0 - 100
  finances: number;      // INR balance
}

export interface Relationship {
  id: 'father' | 'mother' | 'rohan' | 'kulkarni' | 'meera' | 'vikram';
  name: LocalizedText;
  relation: LocalizedText;
  closeness: number; // -100 to 100
  trust: number;     // -100 to 100
  statusLine: LocalizedText;
  drifted?: boolean;
}

export interface CareerStats {
  matches: number;
  innings: number;
  runs: number;
  highScore: number;
  fifties: number;
  hundreds: number;
  wickets: number;
  bestBowlingWickets: number;
  bestBowlingRuns: number;
  selectionTier: SelectionTier;
  teamName: string;
  internationalCaps: number;
  timesDropped: number;
  injuries: number;
  captaincyEarned: boolean;
}

export interface JournalEntry {
  id: string;
  age: number;
  dateLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  category: 'cricket' | 'life' | 'relationship' | 'milestone';
}

export interface MatchTacticalOption {
  id: string;
  label: LocalizedText;
  intent: LocalizedText;
  type: 'defensive' | 'balanced' | 'aggressive' | 'clever';
  riskNote: LocalizedText;
}

export interface MatchPhasePrompt {
  phaseIndex: number;
  overLabel: LocalizedText;
  situation: LocalizedText;
  pitchCue: LocalizedText;
  options: MatchTacticalOption[];
}

export interface MatchEncounterConfig {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  format: 'Trial' | 'Club' | 'State' | 'First-Class' | 'International';
  discipline: 'batting' | 'bowling';
  targetScoreOrWickets: number;
  phases: MatchPhasePrompt[];
  onSuccessNextNodeId: string;
  onFailureNextNodeId: string;
  successDiaryTitle: LocalizedText;
  failureDiaryTitle: LocalizedText;
}

export interface ActiveMatchState {
  encounterId: string;
  phaseIndex: number;
  runsScored: number;
  ballsFaced: number;
  wicketsTaken: number;
  runsConceded: number;
  dismissed: boolean;
  injured: boolean;
  ballLog: LocalizedText[];
  completed: boolean;
  succeeded: boolean;
}

export interface ChoiceCondition {
  minTechnique?: number;
  minTemperament?: number;
  minFitness?: number;
  minAcademics?: number;
  minFinances?: number;
  minReputation?: number;
  relationshipMin?: { id: Relationship['id']; closeness: number };
  requiredFlags?: string[];
  forbiddenFlags?: string[];
  roles?: CricketRole[];
}

export interface StateEffect {
  technique?: number;
  temperament?: number;
  power?: number;
  bowling?: number;
  fitness?: number;
  fatigue?: number;
  academics?: number;
  morale?: number;
  reputation?: number;
  finances?: number;
  ageDelta?: number;
  monthsAdvance?: number;
  setTier?: SelectionTier;
  setTeamName?: string;
  setCaptaincy?: boolean;
  setContract?: ContractStatus;
  setInjury?: InjuryStatus;
  decrementInjuryWeeks?: number;
  incrementCaps?: number;
  incrementDropped?: number;
  incrementInjuries?: number;
  setFlags?: string[];
  clearFlags?: string[];
  relationships?: Partial<
    Record<
      Relationship['id'],
      {
        closeness?: number;
        trust?: number;
        statusLine?: LocalizedText;
        drifted?: boolean;
      }
    >
  >;
}

export interface StoryChoice {
  id: string;
  label: LocalizedText;
  subtext: LocalizedText;
  consequenceHint?: LocalizedText;
  condition?: ChoiceCondition;
  lockedReason?: LocalizedText;
  effect: StateEffect;
  outcomeText: LocalizedText;
  diaryTitle: LocalizedText;
  diaryCategory: JournalEntry['category'];
  nextNodeId: string;
  startsMatchId?: string;
}

export interface StoryNode {
  id: string;
  chapterTitle: LocalizedText;
  ageDisplay: number;
  timelineOffsetMonths: number; // Cumulative months from Age 14 Oct (month 0)
  seasonLabel: LocalizedText;
  location: LocalizedText;
  mood: SceneMood;
  eligibleTiers?: SelectionTier[];
  paragraphs: (state: GameState) => LocalizedText[];
  choices: StoryChoice[];
  isEnding?: boolean;
  endingArchetype?: LocalizedText;
}

export interface DynamicEventChoice {
  id: string;
  label: LocalizedText;
  subtext: LocalizedText;
  consequenceHint?: LocalizedText;
  intentType: ActionIntentType;
  riskLevel: 'low' | 'moderate' | 'high';
  targetCharacterId?: Relationship['id'];
  monthsAdvance?: number;
  condition?: ChoiceCondition;
  lockedReason?: LocalizedText;
  effect?: StateEffect;
  outcomeText?: LocalizedText;
  diaryTitle?: LocalizedText;
  diaryCategory?: JournalEntry['category'];
  startsMatchId?: string;
  nextNodeId?: string;
}

export interface DynamicLifeEvent {
  id: string;
  source: 'story' | 'scheduler' | 'ai';
  category: EventCategory;
  scenarioKey: string;
  motifKey?: string;
  chapterTitle: LocalizedText;
  location: LocalizedText;
  mood: SceneMood;
  monthsAdvance: number;
  paragraphs: LocalizedText[];
  choices: DynamicEventChoice[];
  involvedCharacters: Relationship['id'][];
  newPlotline?: string;
  resolvedPlotline?: string;
}

export interface DiversityMemory {
  recentCategories: EventCategory[];
  recentScenarios: string[];
  recentMotifs: string[];
  recentChoiceIntents: ActionIntentType[];
  recentCharacters: Relationship['id'][];
  recentDecisionsSummary: string[];
  unresolvedPlotlines: string[];
  lastDecisionAtVersion: number;
}

export interface CustomActionInterpretation {
  feasible: boolean;
  rejectionReason?: LocalizedText;
  intentType: ActionIntentType;
  riskLevel: 'low' | 'moderate' | 'high';
  targetCharacterId?: Relationship['id'];
  effortLevel: 'light' | 'steady' | 'intense';
  diaryTitle: LocalizedText;
  narrativeOutcome: LocalizedText;
  relationshipNote?: LocalizedText;
}

export interface CompactCareerSummary {
  stateVersion: number;
  playerName: string;
  hometown: string;
  background: FamilyBackground;
  role: CricketRole;
  age: number;
  seasonTagEn: string;
  selectionTier: SelectionTier;
  teamName: string;
  contractStatus: ContractStatus;
  retired: boolean;
  postRetirementGoal: PostRetirementGoal | null;
  injuryActive: boolean;
  recoveryWeeksRemaining: number;
  finances: number;
  fatigue: number;
  morale: number;
  academics: number;
  reputation: number;
  matches: number;
  runs: number;
  timesDropped: number;
  internationalCaps: number;
  captaincyEarned: boolean;
  keyRelationships: Array<{
    id: Relationship['id'];
    name: string;
    closeness: number;
    drifted: boolean;
  }>;
  recentCategories: EventCategory[];
  recentScenarios: string[];
  recentMotifs: string[];
  recentDecisionsSummary: string[];
  unresolvedPlotlines: string[];
  suggestedCategory: EventCategory;
  activeFlags: string[];
}

export interface GameState {
  version: number;
  stateVersion: number;
  processedDecisionKeys: string[];
  birthYear: number;
  timeline: TimelineDate;
  profile: OriginConfig;
  age: number;
  seasonLabel: LocalizedText;
  currentNodeId: string;
  currentEvent: DynamicLifeEvent | null;
  lastOutcomeText: LocalizedText | null;
  lastActionFeedback?: {
    accepted: boolean;
    message: LocalizedText;
  } | null;
  attributes: PlayerAttributes;
  relationships: Record<Relationship['id'], Relationship>;
  stats: CareerStats;
  contractStatus: ContractStatus;
  injuryStatus: InjuryStatus;
  retired: boolean;
  retirementAge: number | null;
  postRetirementGoal: PostRetirementGoal | null;
  careerMemory: DiversityMemory;
  flags: string[];
  diary: JournalEntry[];
  activeMatch: ActiveMatchState | null;
  ended: boolean;
  endingTitle: LocalizedText | null;
}

export interface LegacySummary {
  id: string;
  playerName: string;
  hometown: string;
  role: CricketRole;
  endingTitle: LocalizedText;
  finalTier: SelectionTier;
  finalAge: number;
  runs: number;
  wickets: number;
  internationalCaps: number;
  closeRelationships: string[];
  recordedAt: string;
}

export interface ContinuityAuditReport {
  valid: boolean;
  issues: string[];
}

export interface AIValidationResult<T> {
  valid: boolean;
  data?: T;
  reasons: string[];
}
