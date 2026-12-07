import type {
  ContractStatus,
  CricketRole,
  Language,
  LocalizedText,
  PostRetirementGoal,
  SelectionTier,
} from './types.ts';

export function t(text: LocalizedText, lang: Language): string {
  return lang === 'ml' ? text.ml : text.en;
}

export const TIER_LABELS: Record<SelectionTier, LocalizedText> = {
  'School & Maidan': { en: 'School & Maidan', ml: 'സ്കൂൾ & മൈതാനം' },
  'Club First XI': { en: 'Club First XI', ml: 'ക്ലബ് ഫസ്റ്റ് XI' },
  'District U-16': { en: 'District U-16', ml: 'ജില്ലാ അണ്ടർ-16' },
  'State U-19': { en: 'State U-19', ml: 'സംസ്ഥാന അണ്ടർ-19' },
  'First-Class Ranji': { en: 'First-Class Ranji', ml: 'ഫസ്റ്റ്-ക്ലാസ് രഞ്ജി' },
  'India A Tour': { en: 'India A Tour', ml: 'ഇന്ത്യ A ടൂർ' },
  'International Cap': { en: 'International Cap', ml: 'ഇന്റർനാഷണൽ ക്യാപ്പ്' },
  'Beyond Cricket': { en: 'Beyond Cricket', ml: 'ക്രിക്കറ്റിന് അപ്പുറം' },
};

export const ROLE_LABELS: Record<CricketRole, LocalizedText> = {
  OpeningBatter: { en: 'Opening Batter', ml: 'ഓപ്പണിംഗ് ബാറ്റർ' },
  MiddleOrder: { en: 'Middle-Order Batter', ml: 'മിഡിൽ-ഓർഡർ ബാറ്റർ' },
  FastBowler: { en: 'Pace Bowler', ml: 'പേസ് ബൗളർ' },
  SpinAllRounder: { en: 'Spin All-Rounder', ml: 'സ്പിൻ ഓൾറൗണ്ടർ' },
};

export const CONTRACT_LABELS: Record<ContractStatus, LocalizedText> = {
  None: { en: 'No Contract', ml: 'കരാറില്ല' },
  'Club Stipend': { en: 'Club Stipend', ml: 'ക്ലബ് അലവൻസ്' },
  'State Match Fees': { en: 'State Match Fees', ml: 'സംസ്ഥാന മാച്ച് ഫീസ്' },
  'Central Retainer': { en: 'Central Retainer', ml: 'സെൻട്രൽ കരാർ' },
  'Coaching Salary': { en: 'Coaching / Broadcast', ml: 'കോച്ചിംഗ് / മാധ്യമ വരുമാനം' },
  Retired: { en: 'Retired from Playing', ml: 'കളിക്കളത്തിൽ നിന്ന് വിരമിച്ചു' },
};

export const POST_RETIREMENT_GOALS: Record<
  PostRetirementGoal,
  { title: LocalizedText; summary: LocalizedText }
> = {
  Coaching: {
    title: { en: 'Coaching & Academy', ml: 'കോച്ചിംഗും അക്കാദമിയും' },
    summary: {
      en: 'Teach fundamentals at dawn nets and shape the next generation of Kerala cricketers.',
      ml: 'പുലർച്ചെയുള്ള നെറ്റ്സിൽ യുവതാരങ്ങൾക്ക് അടിസ്ഥാന പാഠങ്ങൾ പകർന്നുനൽകുക.',
    },
  },
  CricketAdministration: {
    title: { en: 'Cricket Administration', ml: 'ക്രിക്കറ്റ് അഡ്മിനിസ്ട്രേഷൻ' },
    summary: {
      en: 'Fix district grounds, protect rural pitches, and fight for fair player stipends.',
      ml: 'ജില്ലാ മൈതാനങ്ങൾ നന്നാക്കാനും കളിക്കാർക്ക് കൃത്യമായ പ്രതിഫലം ഉറപ്പാക്കാനും പ്രവർത്തിക്കുക.',
    },
  },
  Commentary: {
    title: { en: 'Broadcast & Commentary', ml: 'കമന്ററിയും എഴുത്തും' },
    summary: {
      en: 'Speak honestly from the broadcast booth without chasing cheap noise.',
      ml: 'അനാവശ്യ ആരവങ്ങളില്ലാതെ കളിയെക്കുറിച്ച് സത്യസന്ധമായി സംസാരിക്കുക.',
    },
  },
  Business: {
    title: { en: 'Sports & Family Business', ml: 'ബിസിനസ്സും സംരംഭവും' },
    summary: {
      en: 'Build steady independence running a sports-goods workshop or family enterprise.',
      ml: 'സ്പോർട്സ് സാധനങ്ങളുടെ കടയോ കുടുംബ സംരംഭമോ ഉത്തരവാദിത്തത്തോടെ മുന്നോട്ട് കൊണ്ടുപോകുക.',
    },
  },
  FamilyLife: {
    title: { en: 'Family & Quiet Roots', ml: 'കുടുംബവും നാട്ടിലെ ജീവിതവും' },
    summary: {
      en: 'Be present at home after years of station platforms and distant hotel rooms.',
      ml: 'വർഷങ്ങളോളം യാത്രകളിൽ നഷ്ടപ്പെട്ട കുടുംബ നിമിഷങ്ങൾ തിരിച്ചുപിടിക്കുക.',
    },
  },
  Mentoring: {
    title: { en: 'Mentoring Young Players', ml: 'യുവതാരങ്ങൾക്ക് വഴികാട്ടി' },
    summary: {
      en: 'Stand beside dropped and anxious teenagers before setbacks break their love for the game.',
      ml: 'തഴയപ്പെട്ട യുവതാരങ്ങൾക്ക് ആത്മവിശ്വാസവും വഴികാട്ടലും നൽകുക.',
    },
  },
  PersonalInterests: {
    title: { en: 'Personal Writing & Travel', ml: 'വ്യക്തിപരമായ യാത്രകളും എഴുത്തും' },
    summary: {
      en: 'Follow curiosity—write in Malayalam, travel by unhurried trains, and live widely.',
      ml: 'യാത്രകളും എഴുത്തുമായി സ്വന്തം ഇഷ്ടങ്ങൾക്കൊത്ത് ജീവിക്കുക.',
    },
  },
};

export const UI_STRINGS = {
  appTitle: {
    en: 'Beyond the Boundary',
    ml: 'ബിയോണ്ട് ദ ബൗണ്ടറി',
  },
  appSubtitle: {
    en: 'Interactive Cricket Life Chronicle',
    ml: 'ജീവിതവും ക്രിക്കറ്റും — ഇന്ററാക്ടീവ് കഥ',
  },
  tagline: {
    en: 'One life. A thousand decisions. Countless possible legacies—shaped in dawn nets, kitchen conversations, and moments when no cameras are rolling.',
    ml: 'ഒരു ജീവിതം. ആയിരം തീരുമാനങ്ങൾ. പുലർച്ചെയുള്ള നെറ്റ് പ്രാക്ടീസിലും വീട്ടിലെ അത്താഴമേശയിലും ക്യാമറകളില്ലാത്ത നിമിഷങ്ങളിലും രൂപപ്പെടുന്ന ഒരു ക്രിക്കറ്ററുടെ യാത്ര.',
  },
  beginNewLife: { en: 'Begin New Life', ml: 'പുതിയ ജീവിതം തുടങ്ങുക' },
  continuePrefix: { en: 'Continue', ml: 'തുടരുക' },
  pastLegacies: { en: 'Past Legacies', ml: 'പഴയ ജീവിതങ്ങൾ' },
  enterHint: {
    en: 'Press Enter to step onto the maidan',
    ml: 'മൈതാനത്തേക്ക് ഇറങ്ങാൻ Enter അമർത്തുക',
  },
  noLegaciesTitle: {
    en: 'No recorded legacies yet.',
    ml: 'രേഖപ്പെടുത്തിയ ജീവിതങ്ങളൊന്നും ഇതുവരെയില്ല.',
  },
  noLegaciesBody: {
    en: 'Retire, transition, or save a completed chapter from the menu to record a legacy here.',
    ml: 'വിരമിക്കുകയോ മെനുവിൽ നിന്ന് കരിയർ രേഖപ്പെടുത്തുകയോ ചെയ്യുമ്പോൾ അത് ഇവിടെ കാണാം.',
  },
  close: { en: 'Close', ml: 'അടയ്ക്കുക' },
  menu: { en: 'Menu', ml: 'മെനു' },
  ageLabel: { en: 'Age', ml: 'വയസ്സ്' },
  whatDoYouDo: { en: 'What do you do?', ml: 'നിങ്ങൾ എന്തു ചെയ്യും?' },
  customActionLabel: {
    en: 'Or decide in your own words',
    ml: 'അല്ലെങ്കിൽ സ്വന്തം വാക്കുകളിൽ തീരുമാനമെടുക്കുക',
  },
  customActionPlaceholder: {
    en: 'e.g., Talk honestly with Father, focus on rest, coach kids on Sunday...',
    ml: 'ഉദാ: അച്ഛനോട് തുറന്നു സംസാരിക്കുക, വിശ്രമം എടുക്കുക, കുട്ടികളെ പരിശീലിപ്പിക്കുക...',
  },
  customActionSubmit: { en: 'Act', ml: 'നടപ്പാക്കുക' },
  customActionProcessing: { en: 'Resolving...', ml: 'പ്രവർത്തിക്കുന്നു...' },
  tabForm: { en: 'Form & Life', ml: 'പ്രകടനം' },
  tabPeople: { en: 'People', ml: 'ബന്ധങ്ങൾ' },
  tabDiary: { en: 'Diary', ml: 'ഡയറി' },
  tabStory: { en: 'Story', ml: 'കഥ' },
  cricketCraft: { en: 'Cricket Craft', ml: 'ക്രിക്കറ്റ് മികവ്' },
  offFieldBody: { en: 'Off-Field & Body', ml: 'ജീവിതവും ആരോഗ്യവും' },
  recordedFigures: { en: 'Recorded Career Figures', ml: 'കരിയർ കണക്കുകൾ' },
  technique: { en: 'Technique', ml: 'ടെക്നിക്' },
  temperament: { en: 'Temperament', ml: 'മനഃസ്ഥിരത' },
  power: { en: 'Power & Timing', ml: 'പവർ & ടൈമിംഗ്' },
  bowling: { en: 'Bowling Craft', ml: 'ബൗളിംഗ്' },
  fitness: { en: 'Fitness', ml: 'ഫിറ്റ്നസ്' },
  academics: { en: 'Academics', ml: 'പഠനം' },
  morale: { en: 'Morale', ml: 'ആത്മവിശ്വാസം' },
  reputation: { en: 'Reputation', ml: 'പ്രശസ്തി' },
  fatigue: { en: 'Fatigue', ml: 'ക്ഷീണം' },
  fresh: { en: 'Fresh', ml: 'ഉന്മേഷം' },
  heavyLegs: { en: 'Heavy Legs', ml: 'ക്ഷീണം കൂടുന്നു' },
  injuryRisk: { en: 'Injury Risk', ml: 'പരിക്കിന് സാധ്യത' },
  matches: { en: 'MATCHES', ml: 'മത്സരങ്ങൾ' },
  runs: { en: 'RUNS', ml: 'റൺസ്' },
  highScore: { en: 'HIGH', ml: 'ഉയർന്ന സ്കോർ' },
  intlCaps: { en: 'INT’L CAPS', ml: 'ഇന്റർനാഷണൽ' },
  dropped: { en: 'DROPPED', ml: 'ഒഴിവാക്കൽ' },
  injuries: { en: 'INJURIES', ml: 'പരിക്കുകൾ' },
  score: { en: 'SCORE', ml: 'സ്കോർ' },
  target: { en: 'TARGET', ml: 'ലക്ഷ്യം' },
  liveAtCrease: { en: 'Live at the Crease', ml: 'ക്രീസിൽ തത്സമയം' },
  walkOffField: { en: 'Walk Off the Field', ml: 'പിച്ചിൽ നിന്ന് മടങ്ങുക' },
  impressionMade: {
    en: 'Innings Complete — Impression Made',
    ml: 'ഇന്നിംഗ്സ് പൂർത്തിയായി — മികച്ച പ്രകടനം',
  },
  retiredHurt: {
    en: 'Retired Hurt — Physical Strain Caught Up',
    ml: 'പരിക്കേറ്റ് മടങ്ങുന്നു — അമിത ക്ഷീണം',
  },
  shortOfMark: {
    en: 'Innings Complete — Short of the Mark',
    ml: 'ഇന്നിംഗ്സ് പൂർത്തിയായി — ലക്ഷ്യത്തിലെത്താനായില്ല',
  },
  pausedTitle: { en: 'Chronicle Paused', ml: 'കഥ താൽക്കാലികമായി നിർത്തി' },
  pausedSub: {
    en: 'Your journey is automatically saved locally.',
    ml: 'നിങ്ങളുടെ കരിയർ വിവരങ്ങൾ സുരക്ഷിതമായി സേവ് ചെയ്തിട്ടുണ്ട്.',
  },
  resumeChronicle: { en: 'Resume Chronicle', ml: 'കഥ തുടരുക' },
  startFreshLife: { en: 'Start a Fresh Life', ml: 'പുതിയ ജീവിതം തുടങ്ങുക' },
  saveReturnTitle: {
    en: 'Save & Return to Title',
    ml: 'സേവ് ചെയ്ത് തുടക്കത്തിലേക്ക് മടങ്ങുക',
  },
  retireAndSetGoal: {
    en: 'Retire & Choose New Life Goal',
    ml: 'വിരമിച്ച് പുതിയ ജീവിതലക്ഷ്യം തിരഞ്ഞെടുക്കുക',
  },
  changeLifeGoal: {
    en: 'Change Post-Retirement Goal',
    ml: 'പുതിയ ജീവിതലക്ഷ്യം മാറ്റുക',
  },
  retireModalTitle: {
    en: 'Define Your Next Chapter',
    ml: 'അടുത്ത ജീവിതഘട്ടം തിരഞ്ഞെടുക്കുക',
  },
  retireModalSub: {
    en: 'Competitive playing days are only part of a life. Step away cleanly and choose what comes next—the chronicle keeps going.',
    ml: 'കളിക്കളത്തിലെ ദിനങ്ങൾ ജീവിതത്തിന്റെ ഒരു ഭാഗം മാത്രമാണ്. വിരമിച്ച ശേഷവും നിന്റെ കഥ തുടർന്നും മുന്നോട്ട് പോകും.',
  },
  confirmLifeGoal: {
    en: 'Begin This Chapter',
    ml: 'ഈ വഴി തിരഞ്ഞെടുക്കുക',
  },
  contractLabel: { en: 'Standing', ml: 'നില' },
  injuryLabel: { en: 'Recovery', ml: 'വിശ്രമം' },
  weeksLeft: { en: 'wks left', ml: 'ആഴ്ച ബാക്കി' },
  lifeGoalLabel: { en: 'Life Goal', ml: 'ജീവിതലക്ഷ്യം' },
  beginAnotherLife: {
    en: 'Begin Another Life',
    ml: 'മറ്റൊരു ജീവിതം തുടങ്ങുക',
  },
  returnToTitle: {
    en: 'Return to Title',
    ml: 'പ്രധാന സ്ക്രീനിലേക്ക് മടങ്ങുക',
  },
  peopleWhoStayed: {
    en: 'People Who Stayed Close',
    ml: 'കൂടെ നിന്ന പ്രിയപ്പെട്ടവർ',
  },
  nobodyClose: {
    en: 'The climb cost you almost every quiet bond along the way.',
    ml: 'ഈ ഓട്ടത്തിനിടയിൽ പല അടുത്ത ബന്ധങ്ങളും പതിയെ അകന്നുപോയി.',
  },
  setupHeading: {
    en: 'Before the first morning at the nets',
    ml: 'ആദ്യത്തെ പ്രഭാത പ്രാക്ടീസിന് മുമ്പ്',
  },
  setupSub: {
    en: 'Who you are shaped where you began—what sat on your dining table, what your surname meant, and how you first held a cricket ball.',
    ml: 'നിങ്ങൾ എവിടെ നിന്ന് വരുന്നു, വീട്ടിലെ മേശപ്പുറത്ത് എന്തൊക്കെയുണ്ടായിരുന്നു, എങ്ങനെയാണ് ആദ്യമായി ഒരു ക്രിക്കറ്റ് ബാറ്റ് പിടിച്ചത് എന്നതെല്ലാം ഈ യാത്രയെ രൂപപ്പെടുത്തുന്നു.',
  },
  playerNameLabel: { en: 'Player Name', ml: 'കളിക്കാരന്റെ പേര്' },
  hometownLabel: { en: 'Hometown', ml: 'സ്വദേശം' },
  householdLegend: { en: 'Household Background', ml: 'കുടുംബ പശ്ചാത്തലം' },
  disciplineLegend: { en: 'Primary Discipline', ml: 'പ്രധാന റോൾ' },
  stepOntoMaidan: { en: 'Step Onto the Maidan', ml: 'മൈതാനത്തേക്ക് ഇറങ്ങുക' },
  backToTitle: { en: 'Title', ml: 'തിരികെ' },
  setupTag: {
    en: 'Age 14 · Beginning of the Chronicle',
    ml: 'വയസ്സ് 14 · കഥയുടെ തുടക്കം',
  },
  selected: { en: 'Selected', ml: 'തിരഞ്ഞെടുത്തു' },
  setupNote: {
    en: 'No path here guarantees international caps. Your school grades, money at home, rest, and the people you show up for all reshape where this road leads.',
    ml: 'ഇവിടെ ഒരു വഴിയും വിജയം ഉറപ്പുനൽകുന്നില്ല. പഠനവും, വീട്ടിലെ സാമ്പത്തിക സ്ഥിതിയും, വിശ്രമവും, ബന്ധങ്ങളുമാണ് നിങ്ങളുടെ ഭാവി നിർണ്ണയിക്കുന്നത്.',
  },
} as const;
