import { StoryNode } from './types';

export const STORY_NODES: Record<string, StoryNode> = {
  age_14_dawn: {
    id: 'age_14_dawn',
    chapterTitle: {
      en: 'Chapter I · Morning Dew on Coconut Matting',
      ml: 'അദ്ധ്യായം 1 · മഞ്ഞുവീണ പുലരിയും ചകിരിപ്പായയും',
    },
    ageDisplay: 14,
    timelineOffsetMonths: 0,
    seasonLabel: { en: 'Post-Monsoon', ml: 'തുലാമഴക്കാലം' },
    location: { en: 'Azad Maidan, Ground 4', ml: 'ആസാദ് മൈതാനം, ഗ്രൗണ്ട് 4' },
    mood: 'dawn',
    eligibleTiers: ['School & Maidan'],
    paragraphs: (state) => {
      const bgLine =
        state.profile.background === 'WorkingClass'
          ? {
              en: 'Your canvas shoes are still damp from yesterday’s wash, stuffed with crumpled newspaper overnight so they would dry before six.',
              ml: 'ഇന്നലെ കഴുകിയ ക്യാൻവാസ് ഷൂസ് ഇതുവരെ പൂർണ്ണമായി ഉണങ്ങിയിട്ടില്ല; ആറു മണിക്ക് മുമ്പ് ഉണങ്ങാനായി രാത്രി മുഴുവൻ പത്രക്കടലാസ് തിരുകി വെച്ചിരിക്കുകയായിരുന്നു.',
            }
          : state.profile.background === 'AcademicFamily'
            ? {
                en: 'Your geometry compass box sits inside the same canvas bag as your worn wooden bat—two worlds sharing one zipper.',
                ml: 'പഴയ തടികൊണ്ടുള്ള ബാറ്റിനൊപ്പം തന്നെ ജോമെട്രി ബോക്സും ഒരേ ക്യാൻവാസ് ബാഗിൽ കിടക്കുന്നു—രണ്ട് ലോകങ്ങൾ ഒരേ സിപ്പിനുള്ളിൽ.',
              }
            : {
                en: 'Inside your kitbag sits your uncle’s thirty-year-old sunhat, faded to the color of dry straw, a quiet reminder of what this surname expects.',
                ml: 'നിന്റെ കിറ്റ്ബാഗിൽ മുപ്പത് വർഷം പഴക്കമുള്ള അമ്മാവന്റെ തൊപ്പിയുണ്ട്; ഈ കുടുംബപ്പേരിൽ നിന്ന് ആളുകൾ എന്താണ് പ്രതീക്ഷിക്കുന്നതെന്നതിന്റെ നിശബ്ദമായ ഓർമ്മപ്പെടുത്തൽ.',
              };
      return [
        {
          en: `At 6:15 a.m., the maidan smells of wet chalk, crushed grass, and tea from the stall by the gate. ${bgLine.en}`,
          ml: `രാവിലെ 6:15-ന് മൈതാനത്ത് നനഞ്ഞ ചുണ്ണാമ്പിന്റെയും ചതഞ്ഞ പുല്ലിന്റെയും ഗേറ്റിനടുത്തുള്ള ചായക്കടയിലെ കട്ടൻചായയുടെയും മണമാണ്. ${bgLine.ml}`,
        },
        {
          en: 'Rohan is already tapping down loose pebbles at the far end of the matting, humming off-key while Coach Kulkarni unrolls a scarred leather ball from his pocket.',
          ml: 'പിച്ചിന്റെ അങ്ങേയറ്റത്ത് പാട്ടും മൂളി കല്ലുകൾ തട്ടിനീക്കുകയാണ് രോഹൻ. കോച്ച് കുൽക്കർണി പോക്കറ്റിൽ നിന്ന് പഴയൊരു ലെതർ ബോൾ പുറത്തെടുക്കുന്നു.',
        },
        {
          en: 'You have forty minutes before the school bell—enough for extra throwdowns, a quiet word with Coach, or packing early so you aren’t caught rushing homework in the corridor.',
          ml: 'സ്കൂൾ ബെല്ലടിക്കാൻ ഇനി നാൽപ്പത് മിനിറ്റേയുള്ളൂ. കൂടുതൽ നേരം പ്രാക്ടീസ് ചെയ്യണോ, അതോ രോഹനൊപ്പം നേരത്തെ ഇറങ്ങി പഠനകാര്യങ്ങൾ നോക്കണോ?',
        },
      ];
    },
    choices: [
      {
        id: 'stay_extra_throwdowns',
        label: {
          en: 'Ask Coach Kulkarni for twenty extra throwdowns',
          ml: 'കോച്ച് കുൽക്കർണിയോട് ഇരുപത് പന്തുകൾ കൂടി എറിഞ്ഞുതരാൻ പറയുക',
        },
        subtext: {
          en: 'Stay until the sun clears the trees, even if it means skipping breakfast before class.',
          ml: 'പ്രാതൽ പോലും കഴിക്കാതെ വെയിൽ പരക്കുന്നത് വരെ നെറ്റ്സിൽ നിൽക്കുക.',
        },
        consequenceHint: {
          en: '+Technique · +Fatigue · -Academics',
          ml: '+ടെക്നിക് · +ക്ഷീണം · -പഠനം',
        },
        effect: {
          technique: 5,
          fitness: 2,
          fatigue: 8,
          academics: -3,
          morale: 3,
          relationships: {
            kulkarni: { closeness: 6, trust: 7 },
          },
        },
        outcomeText: {
          en: 'Your palms stung by the fifteenth ball, and you ran to school hungry—but Coach nodded once when you left the last outswinger cleanly: "Good eyes today."',
          ml: 'പതിനഞ്ചാമത്തെ പന്തായപ്പോഴേക്കും കൈവെള്ള പുകഞ്ഞു തുടങ്ങി. വിശന്ന വയറോടെയാണ് സ്കൂളിലേക്ക് ഓടിയത്, പക്ഷേ അവസാന പന്ത് കൃത്യമായി വിട്ടപ്പോൾ കോച്ച് തലയാട്ടി: "ഇന്ന് നല്ല ശ്രദ്ധയുണ്ടായിരുന്നു മോനേ."',
        },
        diaryTitle: {
          en: 'Stayed late at the maidan for extra throwdowns',
          ml: 'മൈതാനത്ത് അധികസമയം നിന്ന് പ്രാക്ടീസ് ചെയ്തു',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_14_kitchen',
      },
      {
        id: 'race_rohan_and_pack',
        label: {
          en: 'Face ten crisp balls, then walk to school with Rohan',
          ml: 'പത്തു പന്തുകൾ കളിച്ച് രോഹനൊപ്പം സ്കൂളിലേക്ക് നടക്കുക',
        },
        subtext: {
          en: 'Keep the morning balanced—compare math notes on the footbridge.',
          ml: 'പഠനവും കളിയും ഒരുപോലെ കൊണ്ടുപോകുക; നടപ്പാലത്തിൽ വെച്ച് കണക്കിലെ സംശയങ്ങൾ തീർക്കുക.',
        },
        consequenceHint: {
          en: '+Temperament · +Rohan Bond · +Academics',
          ml: '+മനഃസ്ഥിരത · +രോഹൻ സൗഹൃദം · +പഠനം',
        },
        effect: {
          temperament: 3,
          technique: 2,
          academics: 3,
          morale: 4,
          relationships: {
            rohan: { closeness: 8, trust: 6 },
          },
        },
        outcomeText: {
          en: 'Rohan spent half the walk groaning about algebra and asked casually, "Hey, are you coming to practice early tomorrow?" Nothing dramatic happened, yet you arrived at class calm.',
          ml: 'വഴിനീളെ കണക്ക് പരീക്ഷയെക്കുറിച്ച് പരാതി പറഞ്ഞ ശേഷം രോഹൻ ചോദിച്ചു: "എടാ, നീ നാളത്തെ പ്രാക്ടീസിന് നേരത്തെ വരുന്നോ?" വലിയ സംഭവങ്ങളൊന്നുമില്ലാതെ ശാന്തമായൊരു പ്രഭാതം.',
        },
        diaryTitle: {
          en: 'Morning walk across the footbridge with Rohan',
          ml: 'രോഹനൊപ്പം നടപ്പാലം കടന്ന് സ്കൂളിലേക്ക്',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_14_kitchen',
      },
      {
        id: 'sort_club_kitbag',
        label: {
          en: 'Help Coach oil the bats and sort torn pads for ₹150',
          ml: 'കോച്ചിനെ ബാറ്റുകളിൽ എണ്ണ തേക്കാനും പാഡുകൾ അടുക്കാനും സഹായിക്കുക (₹150)',
        },
        subtext: {
          en: 'Earn a small weekend allowance for linseed oil and bus fare.',
          ml: 'ബസ് കൂലിക്കും ചെറിയ ആവശ്യങ്ങൾക്കുമുള്ള പണം സ്വന്തമായി കണ്ടെത്തുക.',
        },
        consequenceHint: {
          en: '+₹150 · +Temperament · +Coach Trust',
          ml: '+₹150 · +മനഃസ്ഥിരത · +കോച്ചിന്റെ വിശ്വാസം',
        },
        effect: {
          finances: 150,
          temperament: 4,
          fatigue: 4,
          relationships: {
            kulkarni: { closeness: 7, trust: 8 },
          },
        },
        outcomeText: {
          en: 'Your fingers smelled of linseed oil until afternoon recess. Coach slipped a folded note into your palm without making a speech about it.',
          ml: 'വൈകുന്നേരം വരെയും കൈകളിൽ എണ്ണയുടെ മണമുണ്ടായിരുന്നു. വലിയ പ്രസംഗങ്ങളൊന്നുമില്ലാതെ കോച്ച് നിശബ്ദമായി കീശയിൽ നിന്ന് ആ നോട്ട് കയ്യിൽ വെച്ചുതന്നു.',
        },
        diaryTitle: {
          en: 'Mended club gear after morning practice',
          ml: 'രാവിലത്തെ പ്രാക്ടീസിന് ശേഷം ക്ലബ് സാധനങ്ങൾ ശരിയാക്കി',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_14_kitchen',
      },
    ],
  },

  age_14_kitchen: {
    id: 'age_14_kitchen',
    chapterTitle: {
      en: 'Chapter I · The Dining Table at Dusk',
      ml: 'അദ്ധ്യായം 1 · സന്ധ്യയിലെ അത്താഴമേശ',
    },
    ageDisplay: 14,
    timelineOffsetMonths: 1,
    seasonLabel: { en: 'Half-Yearly Exams', ml: 'അർദ്ധവാർഷിക പരീക്ഷക്കാലം' },
    location: { en: 'Home · Kitchen Table', ml: 'വീട് · അടുക്കള മേശ' },
    mood: 'kitchen',
    paragraphs: (state) => {
      const fatherMood =
        state.profile.background === 'WorkingClass'
          ? {
              en: 'Your father Rajesh has just unlaced his work boots; his ankles are tired from twelve hours on his feet, yet he checks the household ledger patiently.',
              ml: 'അച്ഛൻ രാജേഷ് ജോലി കഴിഞ്ഞ് ബൂട്ട് അഴിച്ചു വെച്ചതേയുള്ളൂ; പന്ത്രണ്ട് മണിക്കൂർ നിന്ന ക്ഷീണം കാലുകളിലുണ്ടെങ്കിലും വീട്ടിലെ കണക്കുകൾ ക്ഷമയോടെ നോക്കുകയാണ്.',
            }
          : state.profile.background === 'AcademicFamily'
            ? {
                en: 'Your father Rajesh adjusts his spectacles over your mathematics answer sheet, tapping quietly beside two careless errors.',
                ml: 'അച്ഛൻ രാജേഷ് കണ്ണട നേരെയാക്കി നിന്റെ കണക്ക് പേപ്പർ നോക്കുന്നു; അശ്രദ്ധ കൊണ്ട് തെറ്റിയ രണ്ട് ചോദ്യങ്ങൾക്ക് അരികിൽ പേനകൊണ്ട് ചെറുതായി തട്ടുന്നു.',
              }
            : {
                en: 'Your father Rajesh stares at the scuffed leather ball beside your notebook. He knows better than anyone how many talented boys never earn a rupee from cricket.',
                ml: 'നോട്ടുപുസ്തകത്തിന് അരികിൽ വെച്ച പഴയ ലെതർ ബോളിലേക്ക് നോക്കി അച്ഛൻ രാജേഷ് നിശബ്ദനായി ഇരിക്കുന്നു. കഴിവുണ്ടായിട്ടും ക്രിക്കറ്റിൽ ഒന്നുമാകാതെ പോയ എത്രയോ പേരെ അച്ഛൻ കണ്ടിട്ടുണ്ട്.',
              };
      return [
        {
          en: 'By 8:30 p.m., the house settles into the hum of the ceiling fan. Your mother Sunita sets down a glass of hot tea beside your open mathematics notebook—and right next to it, the scuffed cricket ball you forgot to pack away.',
          ml: 'രാത്രി എട്ടരയോടെ വീട് ഫാനിന്റെ നേർത്ത ശബ്ദത്തിലേക്ക് ഒതുങ്ങുന്നു. അമ്മ സുനിത തുറന്നുവെച്ച കണക്ക് പുസ്തകത്തിന് അരികിൽ ഒരു ഗ്ലാസ് ചൂട് കട്ടൻചായ വെക്കുന്നു—അതിന് തൊട്ടടുത്ത് തന്നെയുണ്ട് നീ ബാഗിൽ വെക്കാൻ മറന്ന പഴയ ക്രിക്കറ്റ് ബോൾ.',
        },
        fatherMood,
        {
          en: `"${state.profile.name}, I know how much you love cricket," he says evenly, without anger. "But your studies matter just as much. What kind of balance are you planning before next year's trials?"`,
          ml: `"${state.profile.name}, ക്രിക്കറ്റിനോട് നിനക്ക് ഇഷ്ടമുണ്ടെന്ന് എനിക്കറിയാം. പക്ഷേ പഠനവും അത്രതന്നെ പ്രധാനമാണ്." അച്ഛന്റെ ശബ്ദത്തിൽ ദേഷ്യമില്ലായിരുന്നു, കരുതൽ മാത്രമായിരുന്നു. "അടുത്ത വർഷത്തെ ട്രയൽസിന് മുമ്പ് എങ്ങനെയാണ് രണ്ടും കൂടി മുന്നോട്ട് കൊണ്ടുപോകാൻ ഉദ്ദേശിക്കുന്നത്?"`,
        },
      ];
    },
    choices: [
      {
        id: 'promise_midnight_study',
        label: {
          en: 'Promise to study until midnight after evening practice',
          ml: 'വൈകുന്നേരത്തെ പ്രാക്ടീസിന് ശേഷം രാത്രി പന്ത്രണ്ട് വരെ പഠിക്കാമെന്ന് വാക്ക് നൽകുക',
        },
        subtext: {
          en: 'Prove you won’t let school slip, whatever it costs in sleep.',
          ml: 'ഉറക്കം നഷ്ടപ്പെട്ടാലും പഠനം മോശമാകില്ലെന്ന് തെളിയിക്കുക.',
        },
        consequenceHint: {
          en: '+Academics · +Parents Trust · +Fatigue',
          ml: '+പഠനം · +മാതാപിതാക്കളുടെ വിശ്വാസം · +ക്ഷീണം',
        },
        effect: {
          academics: 7,
          fatigue: 10,
          morale: -2,
          relationships: {
            father: { closeness: 4, trust: 8 },
            mother: { closeness: 5, trust: 6 },
          },
        },
        outcomeText: {
          en: 'Your father nodded slowly and returned to his ledger. At 11:40 p.m., your mother quietly placed a glass of milk beside your elbow.',
          ml: 'അച്ഛൻ പതിയെ തലയാട്ടി കണക്കുപുസ്തകത്തിലേക്ക് മടങ്ങി. രാത്രി പതിനൊന്നര കഴിഞ്ഞപ്പോൾ അമ്മ ശബ്ദമുണ്ടാക്കാതെ ഒരു ഗ്ലാസ് പാൽ മേശപ്പുറത്ത് വെച്ചിട്ട് പോയി.',
        },
        diaryTitle: {
          en: 'Made a quiet bargain at the kitchen table',
          ml: 'അത്താഴമേശയിൽ വെച്ച് അച്ഛന് ഒരു വാക്ക് നൽകി',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_15_monsoon_nets',
      },
      {
        id: 'ask_for_spikes',
        label: {
          en: 'Explain honestly how much the district trials matter—and ask about spikes',
          ml: 'ജില്ലാ ട്രയൽസിന്റെ പ്രാധാന്യം തുറന്നുപറഞ്ഞ് ഒരു ജോഡി സ്പൈക്സ് ചോദിക്കുക',
        },
        subtext: {
          en: 'You have been slipping on damp grass in flat canvas shoes.',
          ml: 'നനഞ്ഞ പുല്ലിൽ സാധാരണ ഷൂസിട്ട് ഓടുമ്പോൾ കാൽ തെന്നുന്നുണ്ട്.',
        },
        consequenceHint: {
          en: '-₹450 household budget · +Fitness · Tests father’s patience',
          ml: '-₹450 ചെലവ് · +ഫിറ്റ്നസ് · അച്ഛന് സാമ്പത്തിക ഭാരം',
        },
        condition: { minFinances: 450 },
        lockedReason: {
          en: 'Requires ₹450 available',
          ml: 'കുറഞ്ഞത് ₹450 കയ്യിൽ വേണം',
        },
        effect: {
          temperament: 3,
          fitness: 3,
          finances: -450,
          setFlags: ['bought_spikes_early'],
          relationships: {
            father: {
              closeness: -3,
              trust: 3,
              statusLine: {
                en: 'Working extra hours to keep the household steady.',
                ml: 'വീട്ടിലെ ചെലവുകൾക്കായി അധികസമയം ജോലി ചെയ്യുന്നു.',
              },
            },
            mother: { closeness: 4, trust: 4 },
          },
        },
        outcomeText: {
          en: 'Your father stayed quiet for a long moment—not angry, just tired. Two evenings later, a plain white shoebox sat beside the front door.',
          ml: 'അച്ഛൻ കുറച്ചുനേരം ഒന്നും മിണ്ടിയില്ല—ദേഷ്യമല്ല, ഒരുതരം ആകുലതയായിരുന്നു ആ മുഖത്ത്. രണ്ട് ദിവസം കഴിഞ്ഞ് വൈകുന്നേരം വാതിലിനരികിൽ വെളുത്തൊരു ഷൂ ബോക്സ് ഇരിപ്പുണ്ടായിരുന്നു.',
        },
        diaryTitle: {
          en: 'My first pair of proper cricket spikes',
          ml: 'ആദ്യത്തെ ക്രിക്കറ്റ് സ്പൈക്സ് കിട്ടി',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_15_monsoon_nets',
      },
      {
        id: 'focus_on_books_month',
        label: {
          en: 'Cut nets to three mornings a week until exams finish',
          ml: 'പരീക്ഷ തീരുന്നത് വരെ പ്രാക്ടീസ് ആഴ്ചയിൽ മൂന്ന് ദിവസമാക്കി കുറയ്ക്കുക',
        },
        subtext: {
          en: 'Give the household peace of mind, even if your batting rhythm cools slightly.',
          ml: 'വീട്ടുകാർക്ക് സമാധാനം നൽകുക; ബാറ്റിംഗ് താളം അൽപ്പം കുറഞ്ഞാലും സാരമില്ല.',
        },
        consequenceHint: {
          en: '+Academics · +Parents Relief · -Technique',
          ml: '+പഠനം · +അച്ഛനമ്മമാർക്ക് ആശ്വാസം · -ടെക്നിക്',
        },
        effect: {
          academics: 10,
          technique: -2,
          fatigue: -6,
          morale: 2,
          relationships: {
            father: { closeness: 8, trust: 10 },
            mother: { closeness: 7, trust: 8 },
          },
        },
        outcomeText: {
          en: 'For the first time in months, your father smiled easily at dinner. The evenings felt calmer, though hearing boys shout from the park below made your fingers twitch.',
          ml: 'മാസങ്ങൾക്ക് ശേഷമാണ് അത്താഴനേരത്ത് അച്ഛന്റെ മുഖത്ത് ഇത്രയും തെളിച്ചം കാണുന്നത്. പക്ഷേ താഴെ മൈതാനത്ത് നിന്ന് ആരവം കേൾക്കുമ്പോൾ മനസ്സ് വല്ലാതെ പിടയുമായിരുന്നു.',
        },
        diaryTitle: {
          en: 'Stepped back from daily nets for half-yearly exams',
          ml: 'പരീക്ഷയ്ക്കായി ദിവസേനയുള്ള പ്രാക്ടീസ് താൽക്കാലികമായി കുറച്ചു',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_15_monsoon_nets',
      },
    ],
  },

  age_15_monsoon_nets: {
    id: 'age_15_monsoon_nets',
    chapterTitle: {
      en: 'Chapter II · Monsoon Mud & A Split Willow',
      ml: 'അദ്ധ്യായം 2 · ഇടവപ്പാതി മഴയും പൊട്ടിയ ബാറ്റും',
    },
    ageDisplay: 15,
    timelineOffsetMonths: 9,
    seasonLabel: { en: 'Heavy Monsoon', ml: 'കനത്ത മഴക്കാലം' },
    location: { en: 'Club Practice Nets', ml: 'ക്ലബ് പ്രാക്ടീസ് നെറ്റ്സ്' },
    mood: 'monsoon',
    paragraphs: () => [
      {
        en: 'Nine months pass in damp socks and early morning buses. At fifteen, your shoulders fill your club jersey a little better—though your wooden bat has developed a hairline crack along the toe from soggy turf.',
        ml: 'നനഞ്ഞ സോക്സും രാവിലത്തെ ബസ് യാത്രകളുമായി ഒമ്പത് മാസങ്ങൾ കടന്നുപോയി. പതിനഞ്ചാം വയസ്സിൽ ജേഴ്സി കുറച്ചുകൂടി പാകമായിരിക്കുന്നു—പക്ഷേ ഈർപ്പം കൊണ്ട് നിന്റെ ബാറ്റിന്റെ അടിഭാഗത്ത് ചെറിയൊരു വിള്ളൽ വീണിട്ടുണ്ട്.',
      },
      {
        en: 'Rain taps steadily against the net mesh. Across the wet run-up, Rohan sits on an upturned paint bucket staring at his phone. His parents have enrolled him in evening engineering entrance classes.',
        ml: 'മഴ നെറ്റിന് മുകളിലൂടെ ചാറുന്നുണ്ട്. അപ്പുറത്ത് കമിഴ്ത്തിയിട്ട ബക്കറ്റിൽ ഇരുന്നുകൊണ്ട് രോഹൻ ഫോണിലേക്ക് നോക്കുകയാണ്. വീട്ടുകാർ അവനെ എൻജിനീയറിംഗ് എൻട്രൻസ് കോച്ചിംഗിന് ചേർത്തിരിക്കുന്നു.',
      },
      {
        en: '"Only Sundays for me from next month," Rohan mutters, forcing a grin. Meanwhile, Meera—the junior sports physiotherapist at the club—notices you favouring your left knee after landing.',
        ml: '"അടുത്ത മാസം മുതൽ ഞായറാഴ്ച മാത്രമേ എനിക്ക് വരാൻ പറ്റൂ," രോഹൻ ഒരു ചിരി വരുത്തി പറഞ്ഞു. അതിനിടയിൽ ക്ലബ് ഫിസിയോ ആയ മീര നിന്റെ ഇടത്തെ കാൽമുട്ടിലെ ചെറിയ വേദന ശ്രദ്ധിച്ചു.',
      },
    ],
    choices: [
      {
        id: 'repair_bat_and_talk_rohan',
        label: {
          en: 'Spend ₹600 on proper toe-binding and sit with Rohan in the rain',
          ml: '₹600 മുടക്കി ബാറ്റ് നന്നാക്കി മഴയത്ത് രോഹനൊപ്പം അൽപ്പനേരം ഇരിക്കുക',
        },
        subtext: {
          en: 'Keep your gear sound and listen to your friend before schedules pull you apart.',
          ml: 'ബാറ്റ് സംരക്ഷിക്കുക; തിരക്കുകൾ അകറ്റുന്നതിന് മുമ്പ് കൂട്ടുകാരന്റെ സങ്കടം കേൾക്കുക.',
        },
        consequenceHint: {
          en: '-₹600 · +Technique · +Rohan Bond',
          ml: '-₹600 · +ടെക്നിക് · +രോഹൻ സൗഹൃദം',
        },
        condition: { minFinances: 600 },
        lockedReason: {
          en: 'Requires ₹600 in savings',
          ml: '₹600 സമ്പാദ്യം ആവശ്യമാണ്',
        },
        effect: {
          finances: -600,
          technique: 5,
          morale: 4,
          ageDelta: 1,
          relationships: {
            rohan: {
              closeness: 10,
              trust: 8,
              statusLine: {
                en: 'Balancing evening entrance tuition with Sunday club nets.',
                ml: 'വൈകുന്നേരത്തെ എൻട്രൻസ് ക്ലാസുകൾക്കിടയിൽ ഞായറാഴ്ച മാത്രം കളിക്കാൻ വരുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'You shared the tin shelter while rain drummed overhead. Rohan admitted he was terrified of letting his parents down. Neither of you fixed anything, yet the silence felt lighter.',
          ml: 'ടിൻ ഷെഡിന് കീഴിൽ മഴയും കേട്ട് ഇരുവരും ഇരുന്നു. അച്ഛനമ്മമാരുടെ പ്രതീക്ഷ തെറ്റിക്കുമോ എന്ന പേടിയുണ്ടെന്ന് രോഹൻ തുറന്നുപറഞ്ഞു. പ്രശ്നങ്ങൾ മാറിയില്ലെങ്കിലും മനസ്സ് അൽപ്പം തണുത്തു.',
        },
        diaryTitle: {
          en: 'Shared the rain shelter with Rohan before his tuition began',
          ml: 'മഴയത്ത് രോഹനൊപ്പം ക്ലബ് ഷെഡിൽ ചിലവഴിച്ചു',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_16_district_trial_intro',
      },
      {
        id: 'listen_to_meera_stretch',
        label: {
          en: 'Tape the bat yourself and let Meera check your landing stride',
          ml: 'ബാറ്റിൽ സ്വന്തമായി ടേപ്പ് ചുറ്റി മീരയോട് കാൽമുട്ടിന്റെ കാര്യം കാണിക്കുക',
        },
        subtext: {
          en: 'Save money and learn why your knee twinges at the crease.',
          ml: 'പണം ലാഭിക്കുക; കാൽമുട്ടിലെ വേദനയുടെ കാരണം ശാസ്ത്രീയമായി മനസ്സിലാക്കുക.',
        },
        consequenceHint: {
          en: '+Fitness · -Fatigue · +Meera Bond',
          ml: '+ഫിറ്റ്നസ് · -ക്ഷീണം · +മീര സൗഹൃദം',
        },
        effect: {
          fitness: 6,
          fatigue: -6,
          temperament: 3,
          ageDelta: 1,
          relationships: {
            meera: {
              closeness: 10,
              trust: 10,
              statusLine: {
                en: 'Completing her sports physiotherapy diploma while assisting local clubs.',
                ml: 'സ്പോർട്സ് ഫിസിയോതെറാപ്പി പഠനത്തിനൊപ്പം പ്രാദേശിക താരങ്ങളെ സഹായിക്കുന്നു.',
              },
            },
            rohan: {
              closeness: -3,
              statusLine: {
                en: 'Deep inside engineering coaching mocks; rarely at weekday nets.',
                ml: 'എൻട്രൻസ് പരീക്ഷാ തിരക്കുകളിൽ മുഴുകിയിരിക്കുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Meera didn’t sugarcoat it: "You’re collapsing your front hip when tired. Keep forcing it and you’ll spend sixteen on an ice pack." Her three dull drills fixed the ache within two weeks.',
          ml: 'മീര ഒട്ടും മയമില്ലാതെ പറഞ്ഞു: "ക്ഷീണിക്കുമ്പോൾ നിന്റെ ഇടുപ്പ് ചെരിയുന്നുണ്ട്. ഇത് തുടർന്നാൽ പതിനാറാം വയസ്സിൽ ഐസ് പാക്കും വെച്ച് വീട്ടിൽ ഇരിക്കേണ്ടി വരും." അവൾ തന്ന വ്യായാമങ്ങൾ രണ്ടാഴ്ച കൊണ്ട് വേദന മാറ്റി.',
        },
        diaryTitle: {
          en: 'Meera caught a flaw in my stride before it became an injury',
          ml: 'പരിക്കാകുന്നതിന് മുമ്പേ മീര എന്റെ ചുവടുവെപ്പിലെ പിഴവ് കണ്ടെത്തി',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_16_district_trial_intro',
      },
      {
        id: 'work_sports_shop_weekends',
        label: {
          en: 'Take weekend shifts stringing rackets at a sports shop for ₹1,400',
          ml: 'വാരാന്ത്യങ്ങളിൽ സ്പോർട്സ് കടയിൽ ജോലിക്ക് പോയി ₹1,400 സമ്പാദിക്കുക',
        },
        subtext: {
          en: 'Ease financial strain at home, even if you miss two Sunday friendlies.',
          ml: 'രണ്ട് ഞായറാഴ്ച കളി നഷ്ടപ്പെട്ടാലും വീട്ടിലെ ചെലവുകളിൽ സഹായിക്കുക.',
        },
        consequenceHint: {
          en: '+₹1,400 · +Fatigue · +Father Respect',
          ml: '+₹1,400 · +ക്ഷീണം · +അച്ഛന്റെ ബഹുമാനം',
        },
        effect: {
          finances: 1400,
          fatigue: 7,
          power: 2,
          technique: -1,
          ageDelta: 1,
          setFlags: ['worked_sports_shop'],
          relationships: {
            father: { closeness: 7, trust: 9 },
            rohan: {
              closeness: -4,
              statusLine: {
                en: 'Drifting into different weekend schedules.',
                ml: 'തിരക്കുകൾ കാരണം വാരാന്ത്യങ്ങളിൽ കാണാൻ കഴിയാറില്ല.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Counting cash beside boxes of tennis balls wasn’t glamorous, but handing half your first envelope to your mother made your chest swell.',
          ml: 'കടയിൽ നിന്ന് കിട്ടിയ ആദ്യ ശമ്പളത്തിന്റെ പകുതി അമ്മയുടെ കയ്യിൽ കൊടുത്തപ്പോൾ ഒരു സെഞ്ചുറി അടിച്ചതിനേക്കാൾ അഭിമാനം തോന്നി.',
        },
        diaryTitle: {
          en: 'Worked weekend shifts at the sports shop',
          ml: 'വാരാന്ത്യങ്ങളിൽ സ്പോർട്സ് കടയിൽ ജോലി ചെയ്തു',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_16_district_trial_intro',
      },
    ],
  },

  age_16_district_trial_intro: {
    id: 'age_16_district_trial_intro',
    chapterTitle: {
      en: 'Chapter III · District U-16 Selection Morning',
      ml: 'അദ്ധ്യായം 3 · ജില്ലാ അണ്ടർ-16 സെലക്ഷൻ പ്രഭാതം',
    },
    ageDisplay: 16,
    timelineOffsetMonths: 16,
    seasonLabel: { en: 'Trial Week', ml: 'ട്രയൽ ആഴ്ച' },
    location: { en: 'Shivaji Gymkhana, Ground 2', ml: 'ശിവാജി ജിംഖാന, ഗ്രൗണ്ട് 2' },
    mood: 'dawn',
    paragraphs: (state) => {
      const shoeDetail = state.flags.includes('bought_spikes_early')
        ? {
            en: 'Your rubber spikes grip cleanly into the damp matting—every hour your father worked to buy them feels present right now.',
            ml: 'നിന്റെ റബ്ബർ സ്പൈക്സ് നനഞ്ഞ മാറ്റിംഗിൽ നന്നായി ഉറയ്ക്കുന്നുണ്ട്—അത് വാങ്ങാൻ അച്ഛൻ ഒഴുക്കിയ വിയർപ്പ് ഇപ്പോൾ കാലുകൾക്ക് കരുത്ത് നൽകുന്നു.',
          }
        : {
            en: 'Your worn trainers carry faint chalk stains from a hundred morning net sessions.',
            ml: 'നൂറുകണക്കിന് പ്രഭാത പ്രാക്ടീസുകളുടെ പാടുകളുള്ള പഴയ ഷൂസ് ആണ് കാലിലുള്ളത്.',
          };
      return [
        {
          en: 'One hundred and forty teenagers in mismatched whites wait beside the pavilion. A white SUV glides through the gate and Vikram Rathore steps out—tailored flannels, spotless English willow, a personal coach carrying his bag.',
          ml: 'നൂറ്റിനാൽപ്പത് കൗമാരക്കാർ വെള്ള ജേഴ്സിയിൽ പവലിയന് അരികിൽ കാത്തുനിൽക്കുന്നു. ഗേറ്റ് കടന്ന് വന്ന വെളുത്ത എസ്.യു.വിയിൽ നിന്ന് വിക്രം റാത്തോർ ഇറങ്ങുന്നു—പുത്തൻ ഇംഗ്ലീഷ് വില്ലോ ബാറ്റും സ്വകാര്യ കോച്ചും ഒപ്പമുണ്ട്.',
        },
        {
          en: `Coach Kulkarni adjusts your collar briefly before stepping behind the rope. ${shoeDetail.en}`,
          ml: `കോച്ച് കുൽക്കർണി നിന്റെ കോളർ ഒന്ന് നേരെയാക്കി കയറിന് അപ്പുറത്തേക്ക് മാറിനിന്നു. ${shoeDetail.ml}`,
        },
        {
          en: '"Number 47—pad up," a selector calls without looking up from his clipboard. You have ten balls to show years of quiet mornings.',
          ml: '"നമ്പർ 47—പാഡ് കെട്ടിക്കോളൂ," ക്ലിപ്ബോർഡിൽ നിന്ന് തലയുയർത്താതെ സെലക്ടർ വിളിച്ചുപറഞ്ഞു. വർഷങ്ങളുടെ അധ്വാനം തെളിയിക്കാൻ ഇനി വെറും പത്തു പന്തുകൾ.',
        },
      ];
    },
    choices: [
      {
        id: 'enter_district_trial_match',
        label: {
          en: 'Buckle your pads and walk out to face the trial',
          ml: 'പാഡ് മുറുക്കി കെട്ടി ട്രയൽസ് നേരിടാൻ ഇറങ്ങുക',
        },
        subtext: {
          en: 'Play the moment delivery by delivery under the selectors’ gaze.',
          ml: 'സെലക്ടർമാരുടെ മുന്നിൽ ഓരോ പന്തും ശ്രദ്ധയോടെ നേരിടുക.',
        },
        consequenceHint: {
          en: 'Begins Interactive Trial Match',
          ml: 'തത്സമയ ട്രയൽ മത്സരം തുടങ്ങുന്നു',
        },
        effect: { fatigue: 5 },
        outcomeText: {
          en: 'You tapped the crease once, took guard, and waited for the bowler to turn.',
          ml: 'ക്രീസിൽ ബാറ്റ് കുത്തി ഗാർഡ് എടുത്ത് നീ ബൗളറെ കാത്തുനിന്നു.',
        },
        diaryTitle: {
          en: 'Stepped into the District U-16 selection net',
          ml: 'ജില്ലാ അണ്ടർ-16 സെലക്ഷൻ നെറ്റിലേക്ക് ഇറങ്ങി',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_16_district_trial_intro',
        startsMatchId: 'match_district_trial',
      },
    ],
  },

  age_16_selected_district: {
    id: 'age_16_selected_district',
    chapterTitle: {
      en: 'Chapter III · Name on the Noticeboard',
      ml: 'അദ്ധ്യായം 3 · നോട്ടീസ് ബോർഡിലെ പേര്',
    },
    ageDisplay: 16,
    timelineOffsetMonths: 17,
    seasonLabel: { en: 'Spring Selection', ml: 'തിരഞ്ഞെടുപ്പ് കാലം' },
    location: { en: 'Gymkhana Corridor & Home', ml: 'ജിംഖാന കോറിഡോറും വീടും' },
    mood: 'kitchen',
    paragraphs: () => [
      {
        en: 'At 5:40 p.m., a clerk pins three printed sheets to the corkboard. Your fingers trace down column two until they stop beside #47. Your name sits three lines below Vikram Rathore’s—spelled slightly wrong, yet unmistakably yours.',
        ml: 'വൈകുന്നേരം അഞ്ചേനാൽപ്പതിന് ക്ലർക്ക് നോട്ടീസ് ബോർഡിൽ മൂന്ന് പേപ്പറുകൾ കുത്തിവെച്ചു. രണ്ടാമത്തെ കോളത്തിലൂടെ വിരലോടിച്ചപ്പോൾ നമ്പർ 47-ന് അരികിൽ കണ്ണുടക്കി. വിക്രം റാത്തോറിന്റെ പേരിന് മൂന്ന് വരി താഴെ നിന്റെ പേര്!',
      },
      {
        en: 'When you tell your mother in the kitchen, she stops chopping vegetables and presses both cool palms against your cheeks.',
        ml: 'അടുക്കളയിൽ ചെന്ന് അമ്മയോട് പറഞ്ഞപ്പോൾ പച്ചക്കറി അരിയുന്നത് നിർത്തി അമ്മ ആ തണുത്ത കൈകൾ കൊണ്ട് നിന്റെ കവിളിൽ തൊട്ടു.',
      },
      {
        en: 'Your father says very little at dinner. Only later, passing his desk for water, do you notice he has neatly underlined your name in the local district bulletin.',
        ml: 'അത്താഴത്തിന് അച്ഛൻ അധികമൊന്നും പറഞ്ഞില്ല. പക്ഷേ രാത്രി വെള്ളം കുടിക്കാൻ എഴുന്നേറ്റപ്പോൾ കണ്ടു—ജില്ലാ ബുള്ളറ്റിനിലെ നിന്റെ പേരിന് താഴെ അച്ഛൻ പെൻസിൽ കൊണ്ട് വൃത്തിയായി അടിവരയിട്ടിരിക്കുന്നു.',
      },
    ],
    choices: [
      {
        id: 'celebrate_quietly_call_rohan',
        label: {
          en: 'Walk down to call Rohan and tell him first',
          ml: 'ആദ്യം തന്നെ രോഹനെ വിളിച്ച് സന്തോഷം പങ്കുവെക്കുക',
        },
        subtext: {
          en: 'He was there at six in the morning before anyone else knew your name.',
          ml: 'മറ്റാരും അറിയുന്നതിന് മുമ്പ് രാവിലെ ആറു മണിക്ക് കൂടെയുണ്ടായിരുന്നവൻ അവനാണ്.',
        },
        consequenceHint: {
          en: '+Morale · +Rohan Bond · District U-16 Tier',
          ml: '+ആത്മവിശ്വാസം · +രോഹൻ സൗഹൃദം · ജില്ലാ അണ്ടർ-16',
        },
        effect: {
          morale: 10,
          reputation: 10,
          setTier: 'District U-16',
          setTeamName: 'District U-16 XI',
          setFlags: ['made_district_u16'],
          ageDelta: 2,
          relationships: {
            rohan: {
              closeness: 8,
              statusLine: {
                en: 'Moved to another city for engineering prep, rooting for you from afar.',
                ml: 'ഉപരിപഠനത്തിനായി മറ്റൊരു നഗരത്തിലേക്ക് മാറിയെങ്കിലും നിന്റെ കളികൾ ശ്രദ്ധിക്കുന്നുണ്ട്.',
              },
            },
            father: { closeness: 6, trust: 6 },
          },
        },
        outcomeText: {
          en: 'Rohan yelled down the phone: "You smashed it! I told you they couldn’t leave you out!" For five minutes, sixteen felt boundless.',
          ml: 'ഫോണിലൂടെ രോഹൻ സന്തോഷം കൊണ്ട് വിളിച്ചുപറഞ്ഞു: "എടാ പൊളിച്ചല്ലോ! ഞാൻ പറഞ്ഞില്ലേ നിന്നെ ഒഴിവാക്കാൻ പറ്റില്ലെന്ന്!" ആ അഞ്ചു മിനിറ്റിൽ ലോകം മുഴുവൻ കീഴടക്കിയത് പോലെ തോന്നി.',
        },
        diaryTitle: {
          en: 'Selected for District U-16 — called Rohan first',
          ml: 'ജില്ലാ അണ്ടർ-16 ടീമിൽ ഇടം നേടി — ആദ്യം രോഹനെ വിളിച്ചു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_18_crossroads',
      },
      {
        id: 'thank_kulkarni_extra_drills',
        label: {
          en: 'Cycle back to the maidan to thank Coach Kulkarni before dark',
          ml: 'ഇരുട്ടുന്നതിന് മുമ്പ് സൈക്കിളെടുത്ത് കോച്ച് കുൽക്കർണിയെ കാണാൻ പോവുക',
        },
        subtext: {
          en: 'Remember whose throwdowns carried you past the first hurdle.',
          ml: 'ആരുടെ പ്രയത്നമാണ് നിന്നെ ഇവിടെവരെ എത്തിച്ചതെന്ന് മറക്കാതിരിക്കുക.',
        },
        consequenceHint: {
          en: '+Technique · +Coach Bond · District U-16 Tier',
          ml: '+ടെക്നിക് · +കോച്ച് ബന്ധം · ജില്ലാ അണ്ടർ-16',
        },
        effect: {
          technique: 4,
          temperament: 4,
          reputation: 12,
          morale: 8,
          setTier: 'District U-16',
          setTeamName: 'District U-16 XI',
          setFlags: ['made_district_u16'],
          ageDelta: 2,
          relationships: {
            kulkarni: {
              closeness: 12,
              trust: 10,
              statusLine: {
                en: 'Proudly watching his ward step into district whites.',
                ml: 'തന്റെ ശിഷ്യൻ ജില്ലാ ജേഴ്സി അണിയുന്നത് അഭിമാനത്തോടെ നോക്കിക്കാണുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Coach was locking the rusted shed. He rested a hand on your shoulder and smiled: "Well done. Now pack extra socks for away matches."',
          ml: 'ഷെഡ് പൂട്ടാൻ തുടങ്ങുകയായിരുന്നു കോച്ച്. തോളിൽ തട്ടി ചെറുതായി ചിരിച്ചുകൊണ്ട് പറഞ്ഞു: "നന്നായി മോനേ. ഇനി അടുത്ത മത്സരങ്ങൾക്ക് അധികം സോക്സ് കരുതിക്കോളൂ."',
        },
        diaryTitle: {
          en: 'Selected for District U-16 — thanked Coach Kulkarni at dusk',
          ml: 'ജില്ലാ അണ്ടർ-16 ടീമിൽ തിരഞ്ഞെടുക്കപ്പെട്ടു — കോച്ചിന് നന്ദി പറഞ്ഞു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_18_crossroads',
      },
    ],
  },

  age_16_dropped_district: {
    id: 'age_16_dropped_district',
    chapterTitle: {
      en: 'Chapter III · The Quiet Bus Home',
      ml: 'അദ്ധ്യായം 3 · വീട്ടിലേക്കുള്ള നിശബ്ദമായ ബസ് യാത്ര',
    },
    ageDisplay: 16,
    timelineOffsetMonths: 17,
    seasonLabel: { en: 'Spring Evening', ml: 'സായാഹ്നം' },
    location: { en: 'Route 14 Municipal Bus', ml: 'റൂട്ട് 14 ബസ് യാത്ര' },
    mood: 'quiet',
    paragraphs: () => [
      {
        en: 'Your name is not on the corkboard. You read all three pages twice—slowly, as if reading carefully might make ink appear between lines eighteen and nineteen.',
        ml: 'നോട്ടീസ് ബോർഡിൽ നിന്റെ പേരില്ല. മൂന്ന് പേപ്പറുകളും നീ രണ്ടുവട്ടം സൂക്ഷിച്ചു വായിച്ചു—വരികൾക്കിടയിൽ എവിടെയെങ്കിലും ആ പേര് ഒളിച്ചിരിപ്പുണ്ടോ എന്ന പ്രതീക്ഷയോടെ.',
      },
      {
        en: 'You sit by the scratched bus window with the heavy kitbag jammed between your knees. Nobody looks at you; everyone on the bus has their own tired evening waiting.',
        ml: 'കാൽമുട്ടുകൾക്കിടയിൽ ഭാരമുള്ള കിറ്റ്ബാഗും ഒതുക്കി ബസിന്റെ ജനാലയ്ക്കരികിൽ നീ ഇരുന്നു. ആരും നിന്നെ ശ്രദ്ധിക്കുന്നില്ല; ബസ്സിലുള്ള എല്ലാവർക്കും അവരവരുടേതായ ക്ഷീണിച്ച സായാഹ്നങ്ങളുണ്ട്.',
      },
      {
        en: 'At home, your father reads the truth from how quietly you set your bag down. "Wash your face and eat," he says gently—neither triumphant nor angry. "Tomorrow is still a Wednesday."',
        ml: 'വീട്ടിലെത്തിയപ്പോൾ ബാഗ് വെക്കുന്നതിലെ മൗനത്തിൽ നിന്ന് തന്നെ അച്ഛൻ എല്ലാം വായിച്ചെടുത്തു. "പോയി മുഖം കഴുകി വാ. നാളെയും വെളിച്ചം വരും," അച്ഛൻ ശാന്തമായി പറഞ്ഞു.',
      },
    ],
    choices: [
      {
        id: 'grind_club_second_div',
        label: {
          en: 'Swallow the sting and join the roughest Second Division club in town',
          ml: 'വേദന കടിച്ചമർത്തി നാട്ടിലെ ഏറ്റവും കടുപ്പമേറിയ സെക്കൻഡ് ഡിവിഷൻ ക്ലബ്ബിൽ ചേരുക',
        },
        subtext: {
          en: 'Play grown men every Sunday until selectors cannot look away.',
          ml: 'സെലക്ടർമാർക്ക് കണ്ടില്ലെന്ന് നടിക്കാനാവാത്തത്ര റൺസ് മുതിർന്നവർക്കെതിരെ നേടുക.',
        },
        consequenceHint: {
          en: '+Power · +Temperament · Club First XI',
          ml: '+പവർ · +മനഃസ്ഥിരത · ക്ലബ് ഫസ്റ്റ് XI',
        },
        effect: {
          temperament: 7,
          power: 5,
          fitness: 4,
          morale: -3,
          reputation: 6,
          incrementDropped: 1,
          setTier: 'Club First XI',
          setTeamName: 'Town Second Div XI',
          setFlags: ['dropped_at_16', 'club_grinder'],
          ageDelta: 2,
          relationships: {
            kulkarni: {
              closeness: 5,
              statusLine: {
                en: 'Reminding you that late bloomers last longer.',
                ml: 'വൈകി പൂക്കുന്നവരാണ് കൂടുതൽ കാലം നിൽക്കുകയെന്ന് ഓർമ്മിപ്പിക്കുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'On your first Sunday in Second Division, an ex-factory pacer bruised your ribs. You stayed at the crease. By season’s end, older clubmen were asking your name.',
          ml: 'സെക്കൻഡ് ഡിവിഷനിലെ ആദ്യ ഞായറാഴ്ച തന്നെ ഒരു പേസറുടെ പന്ത് വാരിയെല്ലിൽ കൊണ്ടു. വേദന കടിച്ചമർത്തി നീ ക്രീസിൽ നിന്നു. സീസൺ തീർന്നപ്പോൾ സീനിയർ താരങ്ങൾ പോലും നിന്റെ പേര് ചോദിച്ചു തുടങ്ങി.',
        },
        diaryTitle: {
          en: 'Missed District U-16; started grinding in Second Division club cricket',
          ml: 'ജില്ലാ ടീം നഷ്ടമായെങ്കിലും സെക്കൻഡ് ഡിവിഷൻ ക്ലബ് ക്രിക്കറ്റിൽ പോരാട്ടം തുടങ്ങി',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_18_crossroads',
      },
      {
        id: 'lean_into_academics_backup',
        label: {
          en: 'Double down on Board Exams while playing weekend club matches',
          ml: 'ബോർഡ് പരീക്ഷയ്ക്ക് പ്രാധാന്യം നൽകി വാരാന്ത്യ ക്ലബ് കളികൾ തുടരുക',
        },
        subtext: {
          en: 'Refuse to gamble the entire household on a selector’s whim.',
          ml: 'സെലക്ടർമാരുടെ ഇഷ്ടാനിഷ്ടങ്ങളിൽ കുടുംബത്തിന്റെ ഭാവി പണയപ്പെടുത്താതിരിക്കുക.',
        },
        consequenceHint: {
          en: '+Academics · +Parents Relief · Club First XI',
          ml: '+പഠനം · +വീട്ടുകാർക്ക് ആശ്വാസം · ക്ലബ് ഫസ്റ്റ് XI',
        },
        effect: {
          academics: 12,
          temperament: 5,
          morale: 2,
          incrementDropped: 1,
          setTier: 'Club First XI',
          setTeamName: 'Town Club XI',
          setFlags: ['dropped_at_16'],
          ageDelta: 2,
          relationships: {
            father: { closeness: 10, trust: 10 },
            mother: { closeness: 8, trust: 8 },
          },
        },
        outcomeText: {
          en: 'Your mock exam grades climbed steadily, and dinner table tension eased. Cricket felt like fresh weekend air again.',
          ml: 'പരീക്ഷയിലെ മാർക്കുകൾ ഉയർന്നതോടെ വീട്ടിലെ അന്തരീക്ഷം ശാന്തമായി. സമ്മർദ്ദമില്ലാതെ ക്രിക്കറ്റ് വീണ്ടും ആസ്വദിക്കാൻ തുടങ്ങി.',
        },
        diaryTitle: {
          en: 'Rebuilt around Board Exams while keeping club cricket alive',
          ml: 'പരീക്ഷയ്ക്ക് മുൻഗണന നൽകിക്കൊണ്ട് ക്ലബ് ക്രിക്കറ്റ് തുടർന്നു',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_18_crossroads',
      },
    ],
  },

  age_18_crossroads: {
    id: 'age_18_crossroads',
    chapterTitle: {
      en: 'Chapter IV · Cardboard Boxes & The Fork in the Road',
      ml: 'അദ്ധ്യായം 4 · റെയിൽവേ പ്ലാറ്റ്‌ഫോമും വഴിത്തിരിവും',
    },
    ageDisplay: 18,
    timelineOffsetMonths: 44,
    seasonLabel: { en: 'After 12th Boards', ml: 'പ്ലസ് ടു പരീക്ഷയ്ക്ക് ശേഷം' },
    location: { en: 'Railway Station Tea Stall', ml: 'റെയിൽവേ സ്റ്റേഷൻ ചായക്കട' },
    mood: 'quiet',
    paragraphs: (state) => {
      const rohanNote =
        state.relationships.rohan.closeness >= 25
          ? {
              en: 'Rohan slides two paper cups of tea across the wooden bench. His train to Pune leaves at eight; two cardboard boxes of textbooks sit beside his shoes.',
              ml: 'ബെഞ്ചിലേക്ക് രണ്ട് കപ്പ് ചൂട് ചായ നീക്കിവെക്കുകയാണ് രോഹൻ. എട്ടു മണിക്കാണ് അവന്റെ ട്രെയിൻ; കാലുകൾക്കരികിൽ പുസ്തകങ്ങൾ നിറച്ച രണ്ട് കാർഡ്ബോർഡ് പെട്ടികൾ.',
            }
          : {
              en: 'You almost didn’t recognize Rohan at first—shorter hair, formal shirt, his train ticket tucked into his shirt pocket. You haven’t batted together in over a year.',
              ml: 'ആദ്യം രോഹനെ കണ്ടപ്പോൾ പെട്ടെന്ന് തിരിച്ചറിയാനായില്ല—ഫോർമൽ ഷർട്ടും പോക്കറ്റിൽ ട്രെയിൻ ടിക്കറ്റും. ഒരുമിച്ച് ബാറ്റ് ചെയ്തിട്ട് തന്നെ ഒരു വർഷത്തിലേറെയായി.',
            };
      const acadNote =
        state.attributes.academics >= 68
          ? {
              en: `Your strong Board results (${state.attributes.academics}/100) have opened real university doors.`,
              ml: `നിന്റെ മികച്ച പരീക്ഷാ മാർക്ക് (${state.attributes.academics}/100) നല്ല കോളേജുകളിലേക്ക് വഴി തുറന്നിട്ടുണ്ട്.`,
            }
          : {
              en: `Your Board marks (${state.attributes.academics}/100) are modest; a sports-quota seat or correspondence course is your realistic path.`,
              ml: `പരീക്ഷാ മാർക്ക് (${state.attributes.academics}/100) ശരാശരിയാണ്; സ്പോർട്സ് ക്വാട്ടയോ പ്രൈവറ്റ് പഠനമോ ആണ് പ്രായോഗികമായ വഴി.`,
            };
      return [
        {
          en: `Eighteen arrives not with speeches, but with packing tape and train timetables. ${rohanNote.en}`,
          ml: `പതിനെട്ട് വയസ്സ് തിരക്കേറിയ ട്രെയിൻ സമയപ്പട്ടികകൾ പോലെയാണ് കടന്നുവരുന്നത്. ${rohanNote.ml}`,
        },
        {
          en: '"Remember when we thought we’d open the batting forever?" Rohan smiles quietly. "Look—don’t wait around for me on weekends. I’ve got two semesters of catch-up ahead."',
          ml: '"നമ്മൾ എന്നും ഒരുമിച്ച് ഓപ്പൺ ചെയ്യുമെന്ന് വിചാരിച്ചിരുന്ന കാലം ഓർമ്മയുണ്ടോ?" രോഹൻ ചെറുതായി ചിരിച്ചു. "എടാ, ഇനി വാരാന്ത്യങ്ങളിൽ എന്നെ കാത്തിരിക്കണ്ട കേട്ടോ. എനിക്ക് പഠനത്തിൽ ഒരുപാട് കവർ ചെയ്യാനുണ്ട്."',
        },
        {
          en: `${acadNote.en} Meanwhile, the State U-19 pre-season camp clashes straight across university admission week.`,
          ml: `${acadNote.ml} അതിനിടയിൽ സംസ്ഥാന അണ്ടർ-19 ക്യാമ്പും കോളേജ് അഡ്മിഷനും ഒരേ ആഴ്ചയിലാണ് വന്നിരിക്കുന്നത്.`,
        },
      ];
    },
    choices: [
      {
        id: 'commit_state_u19_camp',
        label: {
          en: 'Enroll in correspondence college and report to the State U-19 camp',
          ml: 'പ്രൈവറ്റ് ഡിഗ്രിക്ക് ചേർന്ന് സംസ്ഥാന അണ്ടർ-19 ക്യാമ്പിലേക്ക് പോവുക',
        },
        subtext: {
          en: 'Bet fully on cricket for the next three years—overnight trains, small stipends, real risk.',
          ml: 'അടുത്ത മൂന്ന് വർഷം പൂർണ്ണമായും ക്രിക്കറ്റിനായി മാറ്റിവെക്കുക.',
        },
        consequenceHint: {
          en: '+Technique · +Reputation · -Academics · State U-19',
          ml: '+ടെക്നിക് · +പ്രശസ്തി · -പഠനം · സംസ്ഥാന അണ്ടർ-19',
        },
        effect: {
          technique: 7,
          fitness: 5,
          academics: -8,
          finances: -500,
          setTier: 'State U-19',
          setTeamName: 'State U-19 Squad',
          setFlags: ['full_cricket_bet'],
          ageDelta: 2,
          relationships: {
            father: {
              closeness: -4,
              trust: -2,
              statusLine: {
                en: 'Quietly worried about your financial safety net.',
                ml: 'മകന്റെ ഭാവി സുരക്ഷയെക്കുറിച്ച് ഉള്ളിൽ ആകുലതയുണ്ട്.',
              },
            },
            rohan: {
              closeness: -5,
              drifted: true,
              statusLine: {
                en: 'Settled into hostel life and engineering internships in another city.',
                ml: 'മറ്റൊരു നഗരത്തിലെ ഹോസ്റ്റലിലും ഇന്റേൺഷിപ്പ് തിരക്കുകളിലും മുഴുകി.',
              },
            },
            kulkarni: {
              closeness: 6,
              statusLine: {
                en: 'Stepping back from full-time coaching as younger selectors take over.',
                ml: 'പ്രായം കൂടുന്നതിനാൽ പൂർണ്ണസമയ പരിശീലനത്തിൽ നിന്ന് പതിയെ പിന്മാറുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'You waved from the footbridge until Rohan’s train disappeared behind the signal box. By Monday morning, you were living out of a duffel bag at the state hostel.',
          ml: 'സിഗ്നൽ ബോക്സിന് പിന്നിൽ ട്രെയിൻ മറയുന്നത് വരെ നീ കൈവീശി നിന്നു. തിങ്കളാഴ്ച രാവിലെ മുതൽ സ്റ്റേറ്റ് അക്കാദമി ഹോസ്റ്റലിലെ കിടക്കയിലായിരുന്നു നിന്റെ പുതിയ ജീവിതം.',
        },
        diaryTitle: {
          en: 'Chose the full-time State U-19 cricket path as Rohan left',
          ml: 'രോഹൻ യാത്രയായ ദിവസം സംസ്ഥാന അണ്ടർ-19 ക്യാമ്പ് തിരഞ്ഞെടുത്തു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_20_quiet_lodge',
      },
      {
        id: 'university_sports_quota',
        label: {
          en: 'Take the university sports-quota seat and play inter-varsity cricket',
          ml: 'സ്പോർട്സ് ക്വാട്ടയിൽ കോളേജിൽ ചേർന്ന് യൂണിവേഴ്സിറ്റി ക്രിക്കറ്റ് കളിക്കുക',
        },
        subtext: {
          en: 'Keep a real degree moving alongside fierce university tournaments.',
          ml: 'ഡിഗ്രി പഠനത്തിനൊപ്പം വാശിയേറിയ യൂണിവേഴ്സിറ്റി മത്സരങ്ങളിലും പങ്കെടുക്കുക.',
        },
        consequenceHint: {
          en: '+Academics · +Temperament · +₹1,200 stipend',
          ml: '+പഠനം · +മനഃസ്ഥിരത · +₹1,200 സ്റ്റൈപ്പൻഡ്',
        },
        condition: { minAcademics: 52 },
        lockedReason: {
          en: 'Requires at least 52 Academics for sports-quota seat',
          ml: 'സ്പോർട്സ് ക്വാട്ടയ്ക്ക് കുറഞ്ഞത് 52 പഠനമികവ് വേണം',
        },
        effect: {
          academics: 6,
          temperament: 5,
          technique: 4,
          finances: 1200,
          setTier: 'State U-19',
          setTeamName: 'University & State U-19',
          setFlags: ['university_scholar'],
          ageDelta: 2,
          relationships: {
            father: {
              closeness: 8,
              trust: 9,
              statusLine: {
                en: 'Relieved to see a degree alongside your cricket kit.',
                ml: 'ക്രിക്കറ്റിനൊപ്പം ഒരു ഡിഗ്രിയും ഉണ്ടല്ലോ എന്ന ആശ്വാസമുണ്ട്.',
              },
            },
            rohan: {
              closeness: -4,
              drifted: true,
              statusLine: {
                en: 'Busy with second-year college projects.',
                ml: 'കോളേജ് പ്രോജക്ടുകളുടെ തിരക്കിലാണ്.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Lectures in the morning, bruised fingers on turf wickets by four. It wasn’t glamorous, yet you slept without dread.',
          ml: 'രാവിലെ ക്ലാസും വൈകുന്നേരം ടർഫ് പിച്ചിൽ പ്രാക്ടീസും. ആഡംബരങ്ങളില്ലെങ്കിലും മനസ്സിന് വലിയ സമാധാനമുണ്ടായിരുന്നു.',
        },
        diaryTitle: {
          en: 'Entered university on a sports-quota seat',
          ml: 'സ്പോർട്സ് ക്വാട്ടയിൽ യൂണിവേഴ്സിറ്റി പ്രവേശനം നേടി',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_20_quiet_lodge',
      },
      {
        id: 'step_back_life_beyond',
        label: {
          en: 'Choose a full degree and steady apprenticeship—keep cricket for Sundays',
          ml: 'പഠനത്തിനും ജോലിക്കും പ്രാധാന്യം നൽകി ക്രിക്കറ്റ് ഞായറാഴ്ചകളിലേക്ക് മാറ്റുക',
        },
        subtext: {
          en: 'Put family stability and your broader life first.',
          ml: 'കുടുംബത്തിന്റെ സാമ്പത്തിക സുരക്ഷയ്ക്ക് മുൻഗണന നൽകുക.',
        },
        consequenceHint: {
          en: '+Academics · +₹4,500 · Beyond Cricket Path',
          ml: '+പഠനം · +₹4,500 · സാധാരണ ജീവിതം',
        },
        effect: {
          academics: 12,
          finances: 4500,
          fatigue: -12,
          morale: 6,
          setTier: 'Beyond Cricket',
          setTeamName: 'Sunday League XI',
          setFlags: ['chose_sunday_life'],
          ageDelta: 3,
          relationships: {
            father: {
              closeness: 14,
              trust: 12,
              statusLine: {
                en: 'Rested easier seeing you build a steady career.',
                ml: 'മകൻ സുരക്ഷിതമായൊരു ജോലിയിൽ എത്തിയതിൽ സമാധാനം.',
              },
            },
            mother: { closeness: 10, trust: 10 },
            rohan: {
              closeness: 4,
              statusLine: {
                en: 'Shares weekend calls with you between work shifts.',
                ml: 'ജോലിക്കിടയിലും ആഴ്ചാവസാനം വിളിക്കാറുണ്ട്.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Stepping back from the trial rat race didn’t feel like defeat—it felt like opening a window in a stuffy room.',
          ml: 'സെലക്ഷൻ ഓട്ടത്തിൽ നിന്ന് മാറിനിന്നത് തോൽവിയായി തോന്നിയില്ല—അടഞ്ഞ മുറിയിലെ ജനാല തുറന്നതുപോലൊരു ആശ്വാസം.',
        },
        diaryTitle: {
          en: 'Chose a steady life off the professional circuit',
          ml: 'പ്രൊഫഷണൽ ക്രിക്കറ്റിന് പകരം സ്ഥിരതയുള്ള ജീവിതം തിരഞ്ഞെടുത്തു',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_21_life_beyond_crossroads',
      },
    ],
  },

  age_21_life_beyond_crossroads: {
    id: 'age_21_life_beyond_crossroads',
    chapterTitle: {
      en: 'Chapter V · Ordinary Tuesdays, Golden Sundays',
      ml: 'അദ്ധ്യായം 5 · സാധാരണ ചൊവ്വാഴ്ചകളും സന്തോഷമുള്ള ഞായറാഴ്ചകളും',
    },
    ageDisplay: 21,
    timelineOffsetMonths: 80,
    seasonLabel: { en: 'Winter Sunlight', ml: 'മഞ്ഞുകാലം' },
    location: { en: 'Local Corporate Ground & Home', ml: 'കോർപ്പറേറ്റ് ഗ്രൗണ്ടും വീടും' },
    mood: 'dawn',
    paragraphs: () => [
      {
        en: 'At twenty-one, your mornings begin with black coffee and commuter trains rather than beep tests. Household bills are paid on the first of the month without silent worry.',
        ml: 'ഇരുപത്തിയൊന്നാം വയസ്സിൽ നിന്റെ പ്രഭാതങ്ങൾ ഫിറ്റ്നസ് ടെസ്റ്റുകൾക്ക് പകരം കട്ടൻകാപ്പിയും ഓഫീസ് ബസ്സുമായി മാറിയിരിക്കുന്നു. വീട്ടിലെ ബില്ലുകളെല്ലാം കൃത്യസമയത്ത് അടയ്ക്കാൻ കഴിയുന്നുണ്ട്.',
      },
      {
        en: 'Yet every Sunday morning you still show up at the local league. After peeling off an effortless 84 against two state seamers in an office trophy final, an acquaintance offers one last shot: four months of unpaid leave for First-Class pre-season trials, OR accepting a steady promotion at work.',
        ml: 'എന്നിട്ടും എല്ലാ ഞായറാഴ്ചയും നീ പ്രാദേശിക ലീഗിൽ കളിക്കും. രണ്ട് സ്റ്റേറ്റ് ബൗളർമാർക്കെതിരെ 84 റൺസ് അടിച്ചതിന് പിന്നാലെ ഒരു അവസരം മുന്നിലെത്തുന്നു: നാല് മാസം ശമ്പളമില്ലാത്ത ലീവെടുത്ത് രഞ്ജി ട്രയൽസിന് പോകണോ, അതോ ഓഫീസിലെ പ്രമോഷൻ സ്വീകരിക്കണോ?',
      },
    ],
    choices: [
      {
        id: 'return_for_ranji_shot',
        label: {
          en: 'Take four months of unpaid leave and try one last time for First-Class',
          ml: 'നാല് മാസം ലീവെടുത്ത് ഒരിക്കൽക്കൂടി ഫസ്റ്റ്-ക്ലാസ് ട്രയൽസിന് ശ്രമിക്കുക',
        },
        subtext: {
          en: 'You have savings now—answer the question cleanly before thirty arrives.',
          ml: 'സ്വന്തം സമ്പാദ്യമുണ്ട്—മുപ്പത് വയസ്സിന് മുമ്പ് ആ സ്വപ്നം പരീക്ഷിച്ചു നോക്കുക.',
        },
        consequenceHint: {
          en: 'Returns to Pro Track · -₹2,500 · +Morale',
          ml: 'പ്രൊഫഷണൽ ട്രാക്കിലേക്ക് · -₹2,500 · +ആത്മവിശ്വാസം',
        },
        condition: { minFinances: 2500 },
        lockedReason: {
          en: 'Requires ₹2,500 savings to fund unpaid leave',
          ml: 'ചെലവുകൾക്കായി ₹2,500 സമ്പാദ്യം വേണം',
        },
        effect: {
          finances: -2500,
          technique: 6,
          temperament: 6,
          morale: 8,
          setTier: 'State U-19',
          setTeamName: 'State Trial Squad',
          ageDelta: 1,
        },
        outcomeText: {
          en: 'You packed your kitbag with the calm of someone no longer playing out of desperation.',
          ml: 'ഒരു വാശിയുമില്ലാതെ, തികഞ്ഞ ശാന്തതയോടെ നീ വീണ്ടും കിറ്റ്ബാഗ് പാക്ക് ചെയ്തു.',
        },
        diaryTitle: {
          en: 'Used savings to take one honest shot at First-Class trials',
          ml: 'സ്വന്തം സമ്പാദ്യം കൊണ്ട് ഫസ്റ്റ്-ക്ലാസ് ട്രയൽസിന് അവസാന ശ്രമം നടത്തി',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_21_ranji_knock_intro',
      },
      {
        id: 'embrace_sunday_grace',
        label: {
          en: 'Accept the promotion and keep cricket pure—no selectors, no politics',
          ml: 'പ്രമോഷൻ സ്വീകരിച്ച് സന്തോഷത്തിന് വേണ്ടി മാത്രം ഞായറാഴ്ചകളിൽ കളിക്കുക',
        },
        subtext: {
          en: 'Build a life that belongs completely to you.',
          ml: 'മറ്റാരുടെയും തീരുമാനങ്ങൾക്ക് വിട്ടുകൊടുക്കാത്ത സമാധാനമുള്ള ജീവിതം.',
        },
        consequenceHint: {
          en: 'Leads to Life Epilogue',
          ml: 'ജീവിതത്തിന്റെ സമാപന അദ്ധ്യായത്തിലേക്ക്',
        },
        effect: {
          finances: 5000,
          morale: 10,
          ageDelta: 5,
          setTier: 'Beyond Cricket',
          setTeamName: 'Sunday League XI',
        },
        outcomeText: {
          en: 'You shook your manager’s hand on Monday morning—and timed a clean cover drive into the Sunday sun.',
          ml: 'തിങ്കളാഴ്ച ഓഫീസിലെ പുതിയ ചുമതല ഏറ്റെടുത്തു—ഞായറാഴ്ച മൈതാനത്ത് ഒരു സമ്മർദ്ദവുമില്ലാതെ മനോഹരമായി ബാറ്റ് ചെയ്തു.',
        },
        diaryTitle: {
          en: 'Made peace with the game on my own terms',
          ml: 'സ്വന്തം ഇഷ്ടപ്രകാരം ക്രിക്കറ്റുമായി സമാധാനം കണ്ടെത്തി',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'ending_sunday_grace',
      },
    ],
  },

  age_20_quiet_lodge: {
    id: 'age_20_quiet_lodge',
    chapterTitle: {
      en: 'Chapter V · Rain on a Small-Town Lodge Window',
      ml: 'അദ്ധ്യായം 5 · ലോഡ്ജിലെ ജനാലയിൽ പെയ്യുന്ന മഴ',
    },
    ageDisplay: 20,
    timelineOffsetMonths: 72,
    seasonLabel: { en: 'Away Fixture', ml: 'എവേ മത്സരം' },
    location: { en: 'Hotel Prakash, Room 204', ml: 'ഹോട്ടൽ പ്രകാശ്, മുറി 204' },
    mood: 'quiet',
    paragraphs: (state) => {
      const meeraLine =
        state.relationships.meera.closeness >= 15
          ? {
              en: 'Your phone buzzes once—a voice note from Meera, now a zonal physio: "Drink electrolytes tonight, idiot. Don’t skip dinner."',
              ml: 'ഫോണിലേക്ക് മീരയുടെ ഒരു മെസ്സേജ് വരുന്നു: "രാത്രി ഭക്ഷണം കഴിക്കാതെ കിടക്കരുത് കേട്ടോ. കൃത്യമായി വെള്ളം കുടിക്കണം."',
            }
          : {
              en: 'You scroll past a photo of Vikram holding an invitational trophy before locking your phone.',
              ml: 'വിക്രം ഒരു ട്രോഫി വാങ്ങുന്ന ഫോട്ടോ ഫോണിൽ കണ്ടതിന് ശേഷം നീ സ്ക്രീൻ ലോക്ക് ചെയ്തു.',
            };
      return [
        {
          en: 'Two years of carrying water bottles as seventeenth man and sleeping on overnight trains have stripped away every childish illusion about this life.',
          ml: 'പതിനേഴാമനായി വെള്ളം ചുമന്നും രാത്രിവണ്ടികളിൽ ഉറങ്ങിയും കടന്നുപോയ രണ്ട് വർഷങ്ങൾ ക്രിക്കറ്റിനെക്കുറിച്ചുള്ള ബാലിശമായ സ്വപ്നങ്ങളെല്ലാം ഇല്ലാതാക്കി.',
        },
        {
          en: `Tonight you are in the twelve-man Ranji travelling squad—waiting in a damp room smelling of wet towels. ${meeraLine.en}`,
          ml: `ഇന്ന് രാത്രി നീ രഞ്ജി ട്രോഫി പന്ത്രണ്ടംഗ സ്ക്വാഡിലുണ്ട്—നനഞ്ഞ ടവ്വലിന്റെ മണമുള്ള ചെറിയൊരു ലോഡ്ജ് മുറിയിൽ. ${meeraLine.ml}`,
        },
        {
          en: 'A brief SMS arrives from your father: "Reached safely? Eat hot food." No batting advice. Just that.',
          ml: 'അച്ഛന്റെ ചെറിയൊരു മെസ്സേജ്: "സുരക്ഷിതമായി എത്തിയോ? ചൂടുള്ള ഭക്ഷണം കഴിക്കണം." കളിയെക്കുറിച്ച് ഒരു ഉപദേശവുമില്ല. അത്രമാത്രം.',
        },
      ];
    },
    choices: [
      {
        id: 'call_home_and_sleep_early',
        label: {
          en: 'Call home for ten minutes, stretch carefully, and sleep at ten',
          ml: 'വീട്ടിലേക്ക് വിളിച്ച് പത്തു മിനിറ്റ് സംസാരിച്ച് നേരത്തെ ഉറങ്ങുക',
        },
        subtext: {
          en: 'Respect the quiet routine that keeps you grounded.',
          ml: 'മനസ്സിനെ ശാന്തമാക്കുന്ന സാധാരണ ശീലങ്ങൾ പിന്തുടരുക.',
        },
        consequenceHint: {
          en: '-Fatigue · +Temperament · +Parents Bond',
          ml: '-ക്ഷീണം · +മനഃസ്ഥിരത · +മാതാപിതാക്കളുമായുള്ള ബന്ധം',
        },
        effect: {
          fatigue: -10,
          temperament: 5,
          morale: 5,
          ageDelta: 1,
          relationships: {
            father: { closeness: 6, trust: 5 },
            mother: { closeness: 6, trust: 5 },
          },
        },
        outcomeText: {
          en: 'Your mother talked for six minutes about the neighbour’s new puppy, which quietly lifted half the pressure off tomorrow’s toss.',
          ml: 'അയൽവീട്ടിലെ പുതിയ നായ്ക്കുട്ടിയെക്കുറിച്ച് അമ്മ ആറു മിനിറ്റ് സംസാരിച്ചു; അതുകേട്ടപ്പോൾ നാളത്തെ കളിയുടെ ടെൻഷൻ പകുതിയും മാഞ്ഞു.',
        },
        diaryTitle: {
          en: 'Quiet night in Room 204 before the Ranji squad list',
          ml: 'രഞ്ജി മത്സരത്തിന് തലേന്നുള്ള ശാന്തമായ രാത്രി',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_21_ranji_knock_intro',
      },
      {
        id: 'shadow_bat_in_mirror',
        label: {
          en: 'Shadow-bat for an hour in front of the chipped wardrobe mirror',
          ml: 'മുറിയിലെ കണ്ണാടിക്ക് മുന്നിൽ നിന്ന് ഒരു മണിക്കൂർ ഷാഡോ പ്രാക്ടീസ് ചെയ്യുക',
        },
        subtext: {
          en: 'Groove your trigger movement until your thighs ache.',
          ml: 'കാലുകൾ വേദനിക്കുന്നത് വരെ ഫുട്‌വർക്ക് പരിശീലിക്കുക.',
        },
        consequenceHint: {
          en: '+Technique · +Fatigue',
          ml: '+ടെക്നിക് · +ക്ഷീണം',
        },
        effect: {
          technique: 5,
          fatigue: 8,
          ageDelta: 1,
        },
        outcomeText: {
          en: 'You went to bed at midnight with calves humming and wrists locked in rhythm.',
          ml: 'അർദ്ധരാത്രിയോടെ ഉറങ്ങാൻ കിടക്കുമ്പോൾ കൈക്കുഴകളിൽ കൃത്യമായ താളമുണ്ടായിരുന്നു.',
        },
        diaryTitle: {
          en: 'Late-night shadow batting before First-Class call',
          ml: 'ഫസ്റ്റ്-ക്ലാസ് അരങ്ങേറ്റത്തിന് തലേന്നുള്ള രാത്രി പരിശീലനം',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_21_ranji_knock_intro',
      },
      {
        id: 'talk_tactics_with_meera',
        label: {
          en: 'Reply to Meera and ask for her read on the opposition new-ball pair',
          ml: 'മീരയെ വിളിച്ച് എതിർ ബൗളർമാരെക്കുറിച്ച് സംസാരിക്കുക',
        },
        subtext: {
          en: 'Use her sharp video notes and check in on how her own career is going.',
          ml: 'അവളുടെ നിരീക്ഷണങ്ങൾ കേൾക്കുക; അവളുടെ ജോലിയിലെ വിശേഷങ്ങളും തിരക്കുക.',
        },
        consequenceHint: {
          en: '+Temperament · +Meera Bond · +Morale',
          ml: '+മനഃസ്ഥിരത · +മീര സൗഹൃദം · +ആത്മവിശ്വാസം',
        },
        effect: {
          temperament: 4,
          technique: 3,
          morale: 4,
          ageDelta: 1,
          relationships: {
            meera: {
              closeness: 10,
              trust: 10,
              statusLine: {
                en: 'Rising fast as a zonal sports physiotherapist.',
                ml: 'സോണൽ സ്പോർട്സ് ഫിസിയോതെറാപ്പിസ്റ്റായി മികച്ച പേരെടുക്കുന്നു.',
              },
            },
          },
        },
        outcomeText: {
          en: 'She spent twenty minutes analyzing their bowler’s wrist release—and ten minutes venting about an arrogant coach who ignores recovery science.',
          ml: 'ബൗളറുടെ കൈയിലെ പിടിത്തത്തെക്കുറിച്ച് ഇരുപത് മിനിറ്റ് സംസാരിച്ച ശേഷം, തന്റെ ജോലിയിലെ സമ്മർദ്ദങ്ങളെക്കുറിച്ച് അവൾ പത്തു മിനിറ്റ് പരിഭവം പറഞ്ഞു.',
        },
        diaryTitle: {
          en: 'Late-night tactical call with Meera',
          ml: 'മീരയുമായുള്ള രാത്രിയിലെ തന്ത്രപരമായ സംഭാഷണം',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_21_ranji_knock_intro',
      },
    ],
  },

  age_21_ranji_knock_intro: {
    id: 'age_21_ranji_knock_intro',
    chapterTitle: {
      en: 'Chapter V · First-Class Debut Morning',
      ml: 'അദ്ധ്യായം 5 · രഞ്ജി ട്രോഫി അരങ്ങേറ്റ പ്രഭാതം',
    },
    ageDisplay: 21,
    timelineOffsetMonths: 85,
    seasonLabel: { en: 'Ranji Trophy Round 3', ml: 'രഞ്ജി ട്രോഫി മൂന്നാം റൗണ്ട്' },
    location: { en: 'Brabourne Pavilion End', ml: 'സംസ്ഥാന സ്റ്റേഡിയം ഡ്രസ്സിംഗ് റൂം' },
    mood: 'match',
    paragraphs: () => [
      {
        en: 'At 8:55 a.m., the captain walks across the dressing room and drops a crisp blue state cap onto your lap. No speech. Just: "You’re in at four. Watch the first half-hour."',
        ml: 'രാവിലെ 8:55-ന് ക്യാപ്റ്റൻ നടന്നു വന്ന് നീല സംസ്ഥാന ക്യാപ്പ് നിന്റെ മടിയിൽ വെച്ചു. പ്രസംഗമൊന്നുമില്ല: "നീ നാലാമനായി ഇറങ്ങും. ആദ്യ അരമണിക്കൂർ സൂക്ഷിച്ചു കളിക്കണം."',
      },
      {
        en: 'By 10:12 a.m., the scoreboard reads 34 for 3. Three senior batters have already trudged back up the wooden stairs. Every eye in the dressing room turns toward you as you buckle your helmet.',
        ml: 'പത്തരയാകുമ്പോഴേക്കും സ്കോർ 34/3. മൂന്ന് സീനിയർ ബാറ്റർമാർ തിരിച്ചു കയറിക്കഴിഞ്ഞു. ഹെൽമെറ്റ് ധരിക്കുമ്പോൾ ഡ്രസ്സിംഗ് റൂമിലെ എല്ലാവരുടെയും കണ്ണുകൾ നിന്നിലേക്കാണ്.',
      },
    ],
    choices: [
      {
        id: 'walk_out_ranji_debut',
        label: {
          en: 'Walk down the pavilion steps and take guard',
          ml: 'പവലിയൻ പടികളിറങ്ങി ക്രീസിലേക്ക് നടക്കുക',
        },
        subtext: {
          en: 'Everything you built—or neglected—comes out in the middle now.',
          ml: 'ഇതുവരെ നേടിയതെല്ലാം ഇപ്പോൾ മൈതാനത്ത് പരീക്ഷിക്കപ്പെടും.',
        },
        consequenceHint: {
          en: 'Begins First-Class Match',
          ml: 'ഫസ്റ്റ്-ക്ലാസ് മത്സരം തുടങ്ങുന്നു',
        },
        effect: {
          setTier: 'First-Class Ranji',
          setTeamName: 'State Senior Ranji XI',
        },
        outcomeText: {
          en: 'The grass was bright enough to sting your eyes as you marked middle stump.',
          ml: 'മൈതാനത്തെ പുല്ലിൽ തട്ടുന്ന വെയിൽ കണ്ണുകളെ തളർത്തുന്നുണ്ടായിരുന്നു.',
        },
        diaryTitle: {
          en: 'Received my First-Class state cap',
          ml: 'ആദ്യത്തെ രഞ്ജി ട്രോഫി ക്യാപ്പ് ലഭിച്ചു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_21_ranji_knock_intro',
        startsMatchId: 'match_ranji_breakthrough',
      },
    ],
  },

  age_22_ranji_breakthrough_aftermath: {
    id: 'age_22_ranji_breakthrough_aftermath',
    chapterTitle: {
      en: 'Chapter VI · Turning Twenty-Three in the Dressing Room',
      ml: 'അദ്ധ്യായം 6 · ഇരുപത്തിമൂന്നാം വയസ്സിലെ ഡ്രസ്സിംഗ് റൂം',
    },
    ageDisplay: 23,
    timelineOffsetMonths: 111,
    seasonLabel: { en: 'Mid-Season', ml: 'സീസൺ മധ്യം' },
    location: { en: 'State Dressing Room', ml: 'സംസ്ഥാന ഡ്രസ്സിംഗ് റൂം' },
    mood: 'match',
    paragraphs: () => [
      {
        en: 'That gutsy morning knock changed how the dressing room spoke to you. Two seasons of Ranji grind pass quickly. Coach Kulkarni retired last winter after thirty years on the maidan; his knees finally gave out, though he still shows up on Saturdays with a thermos.',
        ml: 'ആ പ്രഭാതത്തിലെ പോരാട്ടം ഡ്രസ്സിംഗ് റൂമിലെ നിന്റെ സ്ഥാനം മാറ്റി. രണ്ട് രഞ്ജി സീസണുകൾ വേഗത്തിൽ കടന്നുപോയി. കാൽമുട്ടുകളുടെ തേയ്മാനം കാരണം കോച്ച് കുൽക്കർണി പരിശീലനത്തിൽ നിന്ന് വിരമിച്ചു, എങ്കിലും ശനിയാഴ്ചകളിൽ അദ്ദേഹം ഒരു ഫ്ലാസ്കുമായി മൈതാനത്ത് വരാറുണ്ട്.',
      },
      {
        en: 'Last week, Rohan called from a highway outside Bengaluru—he is getting married in April. And today, an email arrives: you have been picked for the Challenger Series audition.',
        ml: 'കഴിഞ്ഞ ആഴ്ച രോഹൻ ബെംഗളൂരുവിൽ നിന്ന് വിളിച്ചു—ഏപ്രിലിൽ അവന്റെ കല്യാണമാണ്. അതിനിടയിൽ ഇതാ പുതിയൊരു അറിയിപ്പ്: ചലഞ്ചർ സീരീസിലേക്ക് നിന്നെ തിരഞ്ഞെടുത്തിരിക്കുന്നു.',
      },
    ],
    choices: [
      {
        id: 'attend_rohan_wedding_anyway',
        label: {
          en: 'Fly two days to Rohan’s wedding before reporting to Challenger camp',
          ml: 'രണ്ട് ദിവസത്തെ പ്രാക്ടീസ് നഷ്ടപ്പെടുത്തിയാലും രോഹന്റെ കല്യാണത്തിന് പോവുക',
        },
        subtext: {
          en: 'Keep a lifelong friend from becoming a stranger.',
          ml: 'ജീവിതകാലം മുഴുവൻ കൂടെയുണ്ടായിരുന്ന ചങ്ങാതിയെ മറക്കാതിരിക്കുക.',
        },
        consequenceHint: {
          en: '-₹1,800 · +Rohan Bond · +Morale · -2 Technique',
          ml: '-₹1,800 · +രോഹൻ സൗഹൃദം · +ആത്മവിശ്വാസം · -2 ടെക്നിക്',
        },
        condition: { minFinances: 1800 },
        lockedReason: {
          en: 'Requires ₹1,800 for travel',
          ml: 'യാത്രാച്ചെലവിന് ₹1,800 വേണം',
        },
        effect: {
          finances: -1800,
          morale: 10,
          technique: -2,
          ageDelta: 1,
          setTier: 'India A Tour',
          setTeamName: 'Challenger XI',
          relationships: {
            rohan: {
              closeness: 16,
              trust: 12,
              drifted: false,
              statusLine: {
                en: 'Married in Bengaluru; still your closest anchor outside cricket.',
                ml: 'ബെംഗളൂരുവിൽ വിവാഹിതനായി; ക്രിക്കറ്റിന് പുറത്തെ ഏറ്റവും അടുത്ത സുഹൃത്ത്.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Rohan’s eyes went wet when he spotted you near the mandap steps. Some loyalties matter more than forty throwdowns.',
          ml: 'മണ്ഡപത്തിന് അരികിൽ നിന്നെ കണ്ടപ്പോൾ രോഹന്റെ കണ്ണുകൾ നിറഞ്ഞു. നാല്പത് ത്രോഡൗണുകളേക്കാൾ വിലയുള്ള ചില സൗഹൃദങ്ങളുണ്ട്.',
        },
        diaryTitle: {
          en: 'Flew to Rohan’s wedding before the Challenger camp',
          ml: 'ചലഞ്ചർ ക്യാമ്പിന് മുമ്പ് രോഹന്റെ വിവാഹത്തിൽ പങ്കെടുത്തു',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_24_selector_call',
      },
      {
        id: 'skip_wedding_send_gift',
        label: {
          en: 'Stay in camp with a private video call and send a handwritten note',
          ml: 'ക്യാമ്പിൽ തുടർന്ന് രോഹന് വീഡിയോ കോളിലൂടെ ആശംസകൾ നേരുക',
        },
        subtext: {
          en: 'Protect every ounce of match preparation for your career’s biggest week.',
          ml: 'കരിയറിലെ ഏറ്റവും വലിയ അവസരത്തിനായി എല്ലാ ശ്രദ്ധയും നൽകുക.',
        },
        consequenceHint: {
          en: '+Technique · +Fitness · Rohan drifts further',
          ml: '+ടെക്നിക് · +ഫിറ്റ്നസ് · രോഹൻ കൂടുതൽ അകലുന്നു',
        },
        effect: {
          technique: 5,
          fitness: 4,
          morale: -3,
          ageDelta: 1,
          setTier: 'India A Tour',
          setTeamName: 'Challenger XI',
          relationships: {
            rohan: {
              closeness: -8,
              drifted: true,
              statusLine: {
                en: 'Married in Bengaluru; life moving in a quieter orbit.',
                ml: 'വിവാഹത്തിന് ശേഷം സ്വന്തം കുടുംബ ജീവിതത്തിൽ തിരക്കിലാണ്.',
              },
            },
          },
        },
        outcomeText: {
          en: 'Rohan understood—he really did, which somehow made the empty chair in your hotel room hurt slightly more.',
          ml: 'രോഹന് നിന്റെ സാഹചര്യം മനസ്സിലായി—അതുകൊണ്ടുതന്നെയാവും ഹോട്ടൽ മുറിയിലെ ആ ഒഴിഞ്ഞ കസേര കൂടുതൽ വേദനിപ്പിച്ചത്.',
        },
        diaryTitle: {
          en: 'Missed Rohan’s wedding to prepare for the Challenger Series',
          ml: 'ചലഞ്ചർ സീരീസിന് തയ്യാറെടുക്കാൻ രോഹന്റെ കല്യാണം ഒഴിവാക്കേണ്ടി വന്നു',
        },
        diaryCategory: 'life',
        nextNodeId: 'age_24_selector_call',
      },
    ],
  },

  age_22_dropped_again: {
    id: 'age_22_dropped_again',
    chapterTitle: {
      en: 'Chapter VI · Dropped After Three Matches',
      ml: 'അദ്ധ്യായം 6 · മൂന്ന് കളികൾക്ക് ശേഷം ടീമിൽ നിന്ന് പുറത്ത്',
    },
    ageDisplay: 22,
    timelineOffsetMonths: 98,
    seasonLabel: { en: 'Mid-Season', ml: 'ഡിസംബർ' },
    location: { en: 'Maidan Wooden Bench', ml: 'മൈതാനത്തെ തടി ബെഞ്ച്' },
    mood: 'monsoon',
    paragraphs: () => [
      {
        en: 'An outside edge to second slip. Then a sharp lbw two innings later. By December, your name disappears from the travelling fourteen without a single phone call—just a WhatsApp update announcing the replacement.',
        ml: 'രണ്ട് കുറഞ്ഞ സ്കോറുകൾക്ക് പിന്നാലെ ഒരു ഫോൺ കോൾ പോലുമില്ലാതെ വാട്സ്ആപ്പ് ഗ്രൂപ്പിലെ പുതിയ ടീം ലിസ്റ്റിൽ നിന്ന് നിന്റെ പേര് അപ്രത്യക്ഷമായി.',
      },
      {
        en: 'You sit on the cold bench at Azad Maidan watching fourteen-year-olds swing wildly at tennis balls. Years of missed family weddings and tight budgets suddenly feel horribly fragile.',
        ml: 'ആസാദ് മൈതാനത്തെ തണുത്ത ബെഞ്ചിൽ ഇരുന്ന് ചെറിയ കുട്ടികൾ ടെന്നീസ് ബോൾ കളിക്കുന്നത് നീ നോക്കിയിരുന്നു. വർഷങ്ങളുടെ ത്യാഗങ്ങളൊക്കെ വെറുതെയായോ എന്ന് ഒരു നിമിഷം തോന്നിപ്പോയി.',
      },
      {
        en: 'Vikram Rathore—who was dropped last year too before scoring two double-hundreds—sits beside you with coffee. "Worst part isn’t the selectors," he says quietly. "It’s how loud your own kitchen gets."',
        ml: 'കഴിഞ്ഞ വർഷം പുറത്തായ ശേഷം തിരിച്ചുവന്ന വിക്രം റാത്തോർ കയ്യിലൊരു കപ്പ് കാപ്പിയുമായി നിന്റെ അരികിൽ വന്നിരുന്നു: "സെലക്ടർമാരുടെ തീരുമാനമല്ല ഏറ്റവും വേദനിപ്പിക്കുന്നത്; വീട്ടിലെ ആ നിശബ്ദതയാണ്."',
      },
    ],
    choices: [
      {
        id: 'rebuild_technique_with_meera_kulkarni',
        label: {
          en: 'Spend six unglamorous months rebuilding your balance from scratch',
          ml: 'ആറ് മാസം ആരുമറിയാതെ സാങ്കേതിക പിഴവുകൾ തിരുത്തി തിരിച്ചുവരവിന് ശ്രമിക്കുക',
        },
        subtext: {
          en: 'Return to Coach Kulkarni and Meera; strip the ego out and climb back.',
          ml: 'അഹംഭാവം മാറ്റിവെച്ച് കോച്ചിനും മീരയ്ക്കും ഒപ്പം ആദ്യം മുതൽ തുടങ്ങുക.',
        },
        consequenceHint: {
          en: '+Technique · +Temperament · -Fatigue · Comeback',
          ml: '+ടെക്നിക് · +മനഃസ്ഥിരത · -ക്ഷീണം · തിരിച്ചുവരവ്',
        },
        effect: {
          technique: 9,
          temperament: 8,
          fatigue: -12,
          morale: 4,
          incrementDropped: 1,
          ageDelta: 2,
          setTier: 'India A Tour',
          setTeamName: 'Challenger XI',
          relationships: {
            vikram: {
              closeness: 10,
              trust: 8,
              statusLine: {
                en: 'Quietly fighting his own battle for a middle-order spot.',
                ml: 'മിഡിൽ ഓർഡർ സ്ഥാനത്തിനായി സ്വന്തം പോരാട്ടത്തിലാണ്.',
              },
            },
            meera: { closeness: 8, trust: 8 },
          },
        },
        outcomeText: {
          en: 'Nobody watched you bat at 6 a.m. in February. Just 4,000 shadow drives until your head stayed still. Next season, they couldn’t leave you out.',
          ml: 'ഫെബ്രുവരിയിലെ ആ തണുപ്പിൽ നിന്റെ പ്രാക്ടീസ് കാണാൻ ആരുമുണ്ടായിരുന്നില്ല. നാലായിരം ഷാഡോ ഡ്രൈവുകൾക്ക് ശേഷം അടുത്ത സീസണിൽ സെലക്ടർമാർക്ക് നിന്നെ തിരിച്ചുവിളിക്കേണ്ടി വന്നു.',
        },
        diaryTitle: {
          en: 'Dropped from Ranji, spent winter rebuilding from zero',
          ml: 'രഞ്ജി ടീമിൽ നിന്ന് പുറത്തായ ശേഷം ശൈത്യകാലം മുഴുവൻ കഠിനാധ്വാനം ചെയ്ത് തിരിച്ചുവന്നു',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_24_selector_call',
      },
      {
        id: 'pivot_to_coaching_path',
        label: {
          en: 'Accept that your playing ceiling may be here—join Kulkarni’s coaching clinic',
          ml: 'കളി നിർത്തി കോച്ച് കുൽക്കർണിക്കൊപ്പം കുട്ടികളെ പരിശീലിപ്പിക്കാൻ ചേരുക',
        },
        subtext: {
          en: 'Pass on everything those hard years taught you.',
          ml: 'അനുഭവിച്ചറിഞ്ഞ പാഠങ്ങൾ അടുത്ത തലമുറയ്ക്ക് പകർന്നു നൽകുക.',
        },
        consequenceHint: {
          en: 'Leads to Coaching Legacy',
          ml: 'കോച്ചിംഗ് ജീവിതത്തിലേക്ക്',
        },
        effect: {
          morale: 6,
          finances: 2000,
          incrementDropped: 1,
          ageDelta: 4,
          relationships: {
            kulkarni: { closeness: 15, trust: 15 },
          },
        },
        outcomeText: {
          en: 'The first morning a nervous twelve-year-old listened when you fixed his grip, the bitterness drained cleanly out of your chest.',
          ml: 'പന്ത്രണ്ടുകാരനായ ഒരു പയ്യന്റെ ബാറ്റ് പിടിത്തം ശരിയാക്കിക്കൊടുത്തപ്പോൾ ഉള്ളിലുണ്ടായിരുന്ന സങ്കടമെല്ലാം അലിഞ്ഞുപോയി.',
        },
        diaryTitle: {
          en: 'Stepped off the selector treadmill to coach the next generation',
          ml: 'സെലക്ഷൻ ഓട്ടം അവസാനിപ്പിച്ച് പരിശീലന രംഗത്തേക്ക് മാറി',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_26_coaching_calling',
      },
    ],
  },

  age_24_selector_call: {
    id: 'age_24_selector_call',
    chapterTitle: {
      en: 'Chapter VII · The Heavy Shoulder & The Floodlights',
      ml: 'അദ്ധ്യായം 7 · ഫിസിയോ മുറിയും ഫ്ലഡ്‌ലൈറ്റുകളും',
    },
    ageDisplay: 24,
    timelineOffsetMonths: 122,
    seasonLabel: { en: 'Challenger Series Eve', ml: 'ചലഞ്ചർ സീരീസ് തലേന്ന്' },
    location: { en: 'Physio Room, National Cricket Centre', ml: 'ദേശീയ ക്രിക്കറ്റ് അക്കാദമി ഫിസിയോ റൂം' },
    mood: 'monsoon',
    paragraphs: (state) => {
      const fatigueWarn =
        state.attributes.fatigue >= 45
          ? {
              en: 'Weeks of back-to-back travel have left a dull, hot throb deep in your front hamstring.',
              ml: 'തുടർച്ചയായ യാത്രകളും കളികളും നിന്റെ കാലിലെ പേശികളിൽ കടുത്ത വേദനയുണ്ടാക്കുന്നുണ്ട്.',
            }
          : {
              en: 'Your body feels lean and responsive—yet a long domestic season has left small bruises under the surface.',
              ml: 'ശരീരം മികച്ച ഫിറ്റ്നസിലാണെങ്കിലും നീണ്ട സീസണിന്റെ ചെറിയ ക്ഷീണം ഉള്ളിലുണ്ട്.',
            };
      return [
        {
          en: 'Twenty-four. A thousand bus rides and rain delays sit behind you now. You are one evening away from an India A tour or a national call-up.',
          ml: 'ഇരുപത്തിനാല് വയസ്സ്. ആയിരക്കണക്കിന് ബസ് യാത്രകളും മഴ തടസ്സപ്പെടുത്തിയ ദിനങ്ങളും പിന്നിലുണ്ട്. ദേശീയ ടീം വിളിക്കരികെയാണ് നീ ഇപ്പോൾ.',
        },
        {
          en: `${fatigueWarn.en} In the physio room, Meera presses two fingers along your tendon, frowning slightly.`,
          ml: `${fatigueWarn.ml} ഫിസിയോ മുറിയിൽ നിന്റെ പേശികൾ പരിശോധിച്ച ശേഷം മീരയുടെ മുഖം അൽപ്പം ഗൗരവത്തിലായി.`,
        },
        {
          en: '"If you force heavy sprint loads tonight without recovery, you might survive tomorrow—or tear something that takes nine months to heal. Your call."',
          ml: '"ഇന്ന് രാത്രി കൂടി വിശ്രമമില്ലാതെ ഓടിയാൽ നാളെ ചിലപ്പോൾ കളിക്കാനായേക്കും—അല്ലെങ്കിൽ ഒമ്പത് മാസം കളത്തിന് പുറത്തിരിക്കേണ്ട പരിക്ക് പറ്റും. തീരുമാനം നിന്റേതാണ്."',
        },
      ];
    },
    choices: [
      {
        id: 'trust_meera_smart_recovery',
        label: {
          en: 'Trust Meera—skip heavy nets, ice thoroughly, and rely on clarity tomorrow',
          ml: 'മീരയെ വിശ്വസിച്ച് രാത്രി പ്രാക്ടീസ് ഒഴിവാക്കി ഐസ് വെച്ച് വിശ്രമിക്കുക',
        },
        subtext: {
          en: 'Walk in slightly under-hit, but physically whole.',
          ml: 'വേദനയില്ലാതെ, ശുദ്ധമായ മനസ്സോടെ നാളെ ഇറങ്ങുക.',
        },
        consequenceHint: {
          en: '-Fatigue · +Fitness · +Meera Trust',
          ml: '-ക്ഷീണം · +ഫിറ്റ്നസ് · +മീരയുടെ വിശ്വാസം',
        },
        effect: {
          fatigue: -18,
          fitness: 7,
          temperament: 5,
          relationships: {
            meera: { closeness: 10, trust: 12 },
          },
        },
        outcomeText: {
          en: 'You rested while others chased extra bowling machines. On match morning, your legs bounced cleanly off the floor.',
          ml: 'മറ്റുള്ളവർ രാത്രിയും പ്രാക്ടീസ് ചെയ്തപ്പോൾ നീ നന്നായി ഉറങ്ങി. മത്സരദിവസം രാവിലെ കാലുകൾക്ക് നല്ല ഉന്മേഷമുണ്ടായിരുന്നു.',
        },
        diaryTitle: {
          en: 'Trusted Meera’s recovery plan before the Challenger final',
          ml: 'ചലഞ്ചർ ഫൈനലിന് മുമ്പ് മീരയുടെ ഉപദേശം കേട്ട് വിശ്രമിച്ചു',
        },
        diaryCategory: 'relationship',
        nextNodeId: 'age_24_selector_call',
        startsMatchId: 'match_national_trial',
      },
      {
        id: 'take_painkiller_force_nets',
        label: {
          en: 'Take anti-inflammatories and hit another 300 balls under floodlights',
          ml: 'വേദനസംഹാരി കഴിച്ച് ഫ്ലഡ്‌ലൈറ്റിന് കീഴിൽ 300 പന്തുകൾ കൂടി ബാറ്റ് ചെയ്യുക',
        },
        subtext: {
          en: 'Leave zero technical rust—gamble your body for one night.',
          ml: 'ബാറ്റിംഗിൽ ഒരു കുറവും വരാതിരിക്കാൻ ശരീരത്തെ പണയപ്പെടുത്തുക.',
        },
        consequenceHint: {
          en: '+Technique · +Power · High Fatigue/Injury Risk',
          ml: '+ടെക്നിക് · +പവർ · പരിക്കിന് വലിയ സാധ്യത',
        },
        effect: {
          technique: 6,
          power: 5,
          fatigue: 18,
          relationships: {
            meera: { closeness: -6, trust: -8 },
          },
        },
        outcomeText: {
          en: 'Meera shook her head silently and handed you the strapping tape anyway. The bat felt like silk—even as your hamstring tightened like wire.',
          ml: 'മീര നിശബ്ദമായി തലയാട്ടി ടേപ്പ് എടുത്തുതന്നു. ബാറ്റിൽ പന്ത് നന്നായി കൊള്ളുന്നുണ്ടായിരുന്നെങ്കിലും കാലിലെ വലിച്ചിൽ കൂടിക്കൊണ്ടിരുന്നു.',
        },
        diaryTitle: {
          en: 'Pushed through pain with extra floodlit nets',
          ml: 'വേദന വകവെക്കാതെ രാത്രിയും നെറ്റ് പ്രാക്ടീസ് തുടർന്നു',
        },
        diaryCategory: 'cricket',
        nextNodeId: 'age_24_selector_call',
        startsMatchId: 'match_national_trial',
      },
    ],
  },

  age_25_ranji_stalwart: {
    id: 'age_25_ranji_stalwart',
    chapterTitle: {
      en: 'Chapter VIII · The Pillar of the State Dressing Room',
      ml: 'അദ്ധ്യായം 8 · സംസ്ഥാന ടീമിന്റെ നട്ടെല്ല്',
    },
    ageDisplay: 26,
    timelineOffsetMonths: 146,
    seasonLabel: { en: 'Ranji Quarter-Final', ml: 'രഞ്ജി ക്വാർട്ടർ ഫൈനൽ' },
    location: { en: 'Home State Pavilion', ml: 'ഹോം സ്റ്റേഡിയം പവലിയൻ' },
    mood: 'match',
    paragraphs: () => [
      {
        en: 'You fell just short under the Challenger floodlights. Another player—three years younger—took the national slot a week later.',
        ml: 'ചലഞ്ചർ സീരീസിൽ നേരിയ വ്യത്യാസത്തിന് അവസരം നഷ്ടമായി. ഒരാഴ്ചയ്ക്ക് ശേഷം മൂന്ന് വയസ്സ് കുറഞ്ഞ മറ്റൊരു താരത്തിന് ദേശീയ വിളി വന്നു.',
      },
      {
        en: 'Life kept moving cleanly. At twenty-six, after proving yourself across hard seasons, you were named captain of your State Ranji side. You know every groundsman by name and have earned a living that secured your parents’ retirement.',
        ml: 'ജീവിതം മുന്നോട്ട് തന്നെ പോയി. ഇരുപത്തിയാറാം വയസ്സിൽ, വർഷങ്ങളുടെ വിശ്വാസ്യതയ്ക്ക് ശേഷം നീ സംസ്ഥാന രഞ്ജി ടീമിന്റെ ക്യാപ്റ്റനായി. നിന്റെ കളിയിലൂടെ മാതാപിതാക്കൾക്ക് സമാധാനമുള്ളൊരു വിശ്രമജീവിതം നൽകാൻ സാധിച്ചു.',
      },
      {
        en: 'Before the quarter-final toss, a shy nineteen-year-old debutant asks if he can borrow your spare bat grip. Looking at his nervous hands, you recognize who you used to be.',
        ml: 'ക്വാർട്ടർ ഫൈനലിന് മുമ്പ് പത്തൊൻപതുകാരനായ ഒരു പുതുമുഖം നിന്റെ അടുത്ത് വന്ന് ഒരു ബാറ്റ് ഗ്രിപ്പ് ചോദിച്ചു. അവന്റെ വിറയ്ക്കുന്ന കൈകളിൽ നീ പണ്ടത്തെ നിന്നെത്തന്നെ കണ്ടു.',
      },
    ],
    choices: [
      {
        id: 'embrace_domestic_giant_legacy',
        label: {
          en: 'Hand him the spare grip and lead the team down the steps',
          ml: 'അവന് ഗ്രിപ്പ് നൽകി ടീമിനെ മൈതാനത്തേക്ക് നയിക്കുക',
        },
        subtext: {
          en: 'Greatness doesn’t only live inside one national crest.',
          ml: 'മഹത്വം ഒരു ദേശീയ ജേഴ്സിയിൽ മാത്രമല്ല ഉള്ളത്.',
        },
        consequenceHint: {
          en: 'Complete Career Epilogue',
          ml: 'കരിയർ സമാപനത്തിലേക്ക്',
        },
        effect: {
          morale: 10,
          reputation: 12,
          setCaptaincy: true,
          ageDelta: 4,
        },
        outcomeText: {
          en: 'You played ninety-four First-Class matches in all. When you finally hung up your whites, three generations of state players lined the boundary.',
          ml: 'തൊണ്ണൂറ്റിനാല് ഫസ്റ്റ്-ക്ലാസ് മത്സരങ്ങൾ നീ കളിച്ചു. കളി നിർത്തിയ ദിവസം മൂന്ന് തലമുറയിലെ താരങ്ങൾ ബൗണ്ടറിക്ക് അരികിൽ നിന്നെ യാത്രയാക്കാൻ നിന്നു.',
        },
        diaryTitle: {
          en: 'Led my state side with pride across a decade of First-Class cricket',
          ml: 'ഒരു ദശാബ്ദം സംസ്ഥാന ടീമിനെ അഭിമാനത്തോടെ നയിച്ചു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'ending_domestic_giant',
      },
    ],
  },

  age_26_coaching_calling: {
    id: 'age_26_coaching_calling',
    chapterTitle: {
      en: 'Chapter VIII · The Chalk Line & The Whistle',
      ml: 'അദ്ധ്യായം 8 · ചുണ്ണാമ്പ് വരയും വിസിലും',
    },
    ageDisplay: 26,
    timelineOffsetMonths: 144,
    seasonLabel: { en: 'Morning Practice', ml: 'പ്രഭാത പരിശീലനം' },
    location: { en: 'Azad Maidan, Ground 4', ml: 'ആസാദ് മൈതാനം, ഗ്രൗണ്ട് 4' },
    mood: 'dawn',
    paragraphs: () => [
      {
        en: 'At 6:10 a.m., the maidan still smells of wet chalk and tea. Only now, you are the one carrying the scarred leather ball in your jacket pocket.',
        ml: 'രാവിലെ 6:10-ന് മൈതാനത്ത് ഇപ്പോഴും നനഞ്ഞ ചുണ്ണാമ്പിന്റെയും ചായയുടെയും മണമാണ്. വ്യത്യാസം ഒന്നുമാത്രം—ഇന്ന് ആ പഴയ ലെതർ ബോൾ നിന്റെ ജാക്കറ്റ് പോക്കറ്റിലാണ്.',
      },
      {
        en: 'Coach Kulkarni sits under the trees nodding occasionally while you guide twelve kids through basic footwork. One boy wears damp canvas shoes stuffed with newspaper.',
        ml: 'മരത്തണലിലിരുന്ന് കോച്ച് കുൽക്കർണി നോക്കുമ്പോൾ നീ പന്ത്രണ്ട് കുട്ടികൾക്ക് ബാറ്റിംഗ് പഠിപ്പിക്കുകയാണ്. അതിൽ ഒരു പയ്യന്റെ കാലിൽ പത്രക്കടലാസ് വെച്ചുണക്കിയ നനഞ്ഞ ക്യാൻവാസ് ഷൂസ് ആണുള്ളത്.',
      },
    ],
    choices: [
      {
        id: 'complete_coach_legacy',
        label: {
          en: 'Toss him the new ball and mark the crease cleanly',
          ml: 'അവന് പുതിയ പന്ത് എറിഞ്ഞുകൊടുത്ത് ക്രീസ് വരച്ചുകൊടുക്കുക',
        },
        subtext: {
          en: 'Some legacies belong to the ground itself.',
          ml: 'ചില പാരമ്പര്യങ്ങൾ ഈ മൈതാനത്തിന് സ്വന്തമാണ്.',
        },
        consequenceHint: {
          en: 'Complete Life Epilogue',
          ml: 'സമാപന അദ്ധ്യായത്തിലേക്ക്',
        },
        effect: {
          morale: 12,
          ageDelta: 5,
        },
        outcomeText: {
          en: 'You never walked out beneath fifty thousand lights—yet thirty kids walked out further than they ever could have without you.',
          ml: 'അമ്പതിനായിരം പേർക്ക് മുന്നിൽ കളിച്ചില്ലെങ്കിലും, മുപ്പത് കുട്ടികളെ അവരുടെ സ്വപ്നങ്ങളിലേക്ക് കൈപിടിച്ച് നടത്താൻ നിനക്ക് സാധിച്ചു.',
        },
        diaryTitle: {
          en: 'Took over the morning coaching clinic at Azad Maidan',
          ml: 'ആസാദ് മൈതാനത്തെ പ്രഭാത പരിശീലനത്തിന്റെ ചുമതല ഏറ്റെടുത്തു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'ending_coach_mentor',
      },
    ],
  },

  age_26_international_debut: {
    id: 'age_26_international_debut',
    chapterTitle: {
      en: 'Chapter VIII · Walking Out Through the Tunnel',
      ml: 'അദ്ധ്യായം 8 · സ്റ്റേഡിയം ടണലിലൂടെയുള്ള ആ നടത്തം',
    },
    ageDisplay: 26,
    timelineOffsetMonths: 146,
    seasonLabel: { en: 'Test Match Morning', ml: 'ടെസ്റ്റ് മത്സര പ്രഭാതം' },
    location: { en: 'National Stadium · Players’ Tunnel', ml: 'ദേശീയ സ്റ്റേഡിയം · പ്ലെയേഴ്സ് ടണൽ' },
    mood: 'stadium',
    paragraphs: (state) => {
      const parentLine =
        state.relationships.father.closeness >= 15
          ? {
              en: 'Somewhere behind the sightscreen in Row G sit your father and mother—your father wearing the same quiet, pressed shirt he wore to parent-teacher meetings twelve years ago.',
              ml: 'സൈറ്റ്സ്ക്രീനിന് പിന്നിലെ ഗാലറിയിൽ അച്ഛനും അമ്മയും ഇരിക്കുന്നുണ്ട്—പന്ത്രണ്ട് വർഷം മുമ്പ് സ്കൂൾ മീറ്റിംഗിന് ഇട്ടിരുന്ന അതേ വൃത്തിയുള്ള ഷർട്ടാണ് അച്ഛൻ ഇന്നും ഇട്ടിരിക്കുന്നത്.',
            }
          : {
              en: 'Earlier this morning, your father called for barely thirty seconds—his voice cracked once on your name before he cleared his throat.',
              ml: 'രാവിലെ അച്ഛൻ മുപ്പത് സെക്കൻഡ് വിളിച്ചിരുന്നു—നിന്റെ പേര് വിളിച്ചപ്പോൾ ആ ശബ്ദം ഒന്നിടറിയത് നീ വ്യക്തമായി കേട്ടു.',
            };
      return [
        {
          en: 'Twelve years between a damp coconut mat at 6:15 a.m. and this cool concrete tunnel. Test Cap #314 rests inside your blazer pocket.',
          ml: 'രാവിലെ 6:15-ലെ ആ ചകിരിപ്പായയിൽ നിന്ന് ഈ സ്റ്റേഡിയം ടണലിലേക്കുള്ള പന്ത്രണ്ട് വർഷത്തെ ദൂരം. ബ്ലേസർ പോക്കറ്റിൽ ടെസ്റ്റ് ക്യാപ്പ് #314 ഭാരമുള്ളൊരു സ്വപ്നം പോലെ ഇരിക്കുന്നു.',
        },
        {
          en: `${parentLine.en} Rohan texted from Bengaluru at dawn: "Don’t forget the footbridge." Meera gave you a quick fist-bump near the physio room without melodrama.`,
          ml: `${parentLine.ml} പുലർച്ചെ രോഹന്റെ മെസ്സേജ് വന്നിരുന്നു: "ആ നടപ്പാലം മറക്കല്ലേ മച്ചാ." ഫിസിയോ മുറിക്ക് അരികിൽ വെച്ച് മീര ചെറുതായി ചിരിച്ച് ആശംസ നേർന്നു.`,
        },
        {
          en: 'Ahead of you, stadium lights and forty-two thousand voices rise as the openers walk off. It is your turn.',
          ml: 'മുന്നിൽ നാൽപ്പത്തിരണ്ടായിരം കാണികളുടെ ആരവം ഉയരുന്നു. ഓപ്പണർമാർ മടങ്ങുകയാണ്. ഇനി നിന്റെ ഊഴമാണ്.',
        },
      ];
    },
    choices: [
      {
        id: 'step_onto_test_turf',
        label: {
          en: 'Touch your cap once and step out into the stadium',
          ml: 'ക്യാപ്പിൽ ഒന്ന് തൊട്ട് മൈതാനത്തേക്ക് ഇറങ്ങുക',
        },
        subtext: {
          en: 'Play your first session in international whites.',
          ml: 'അന്താരാഷ്ട്ര ക്രിക്കറ്റിലെ ആദ്യ സെഷൻ നേരിടുക.',
        },
        consequenceHint: {
          en: 'Begins Test Debut Session',
          ml: 'ടെസ്റ്റ് അരങ്ങേറ്റം തുടങ്ങുന്നു',
        },
        effect: {
          setTier: 'International Cap',
          setTeamName: 'India Test XI',
          incrementCaps: 1,
          reputation: 25,
          finances: 12000,
          morale: 15,
        },
        outcomeText: {
          en: 'Every sound sharpened—the crunch of spikes on turf, the murmur of the slips, the steady beat of your own breathing.',
          ml: 'പുല്ലിൽ സ്പൈക്സ് അമരുന്ന ശബ്ദവും സ്ലിപ്പിലെ സംസാരവും സ്വന്തം ശ്വാസത്തിന്റെ താളവും മാത്രം.',
        },
        diaryTitle: {
          en: 'Earned Test Cap #314 after twelve years of climbing',
          ml: 'പന്ത്രണ്ട് വർഷത്തെ പോരാട്ടത്തിന് ശേഷം ടെസ്റ്റ് ക്യാപ്പ് #314 സ്വന്തമാക്കി',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'age_26_international_debut',
        startsMatchId: 'match_test_debut',
      },
    ],
  },

  ending_international_legacy: {
    id: 'ending_international_legacy',
    chapterTitle: {
      en: 'Milestone · Beyond the Boundary',
      ml: 'നാഴികക്കല്ല് · അതിരുകൾക്ക് അപ്പുറം',
    },
    ageDisplay: 33,
    timelineOffsetMonths: 230,
    seasonLabel: { en: 'Late Career', ml: 'കരിയറിന്റെ പുതിയ ഘട്ടം' },
    location: { en: 'National Pavilion', ml: 'ദേശീയ പവലിയൻ' },
    mood: 'stadium',
    isEnding: false,
    endingArchetype: {
      en: 'Test Cricketer & Quiet Pioneer',
      ml: 'ടെസ്റ്റ് ക്രിക്കറ്റർ',
    },
    paragraphs: (state) => [
      {
        en: 'Years later, when commentators summarize your career in three tidy graphics, they miss everything that actually made it—the wet canvas shoes, late-night math sheets beside tea, and the lonely bus home at sixteen.',
        ml: 'വർഷങ്ങൾക്ക് ശേഷം കമന്റേറ്റർമാർ മൂന്ന് ചെറിയ കണക്കുകളിൽ നിന്റെ കരിയർ ചുരുക്കി പറയുമ്പോൾ, നനഞ്ഞ ക്യാൻവാസ് ഷൂസും രാത്രിയിലെ കണക്ക് പുസ്തകവും പതിനാറാം വയസ്സിലെ ഏകാന്തമായ ബസ് യാത്രയും അതിലുണ്ടാകില്ല.',
      },
      {
        en: `You have built ${state.stats.runs.toLocaleString()} career runs and ${state.stats.internationalCaps} international appearances—yet life keeps moving forward beyond the applause.`,
        ml: `${state.stats.runs.toLocaleString()} റൺസും ${state.stats.internationalCaps} അന്താരാഷ്ട്ര മത്സരങ്ങളുമായി നീ മുന്നോട്ട് നീങ്ങുന്നു—ആരവങ്ങൾക്ക് അപ്പുറവും ജീവിതം തുടരുന്നു.`,
      },
    ],
    choices: [
      {
        id: 'continue_post_intl',
        label: {
          en: 'Step into the next chapter of life',
          ml: 'ജീവിതത്തിന്റെ അടുത്ത ഘട്ടത്തിലേക്ക് കടക്കുക',
        },
        subtext: {
          en: 'Continue shaping your career, family, and legacy without an artificial ending.',
          ml: 'കൃത്രിമമായൊരു അവസാനമില്ലാതെ ജീവിതവും ഭാവിയും തുടർന്നും കെട്ടിപ്പടുക്കുക.',
        },
        effect: { monthsAdvance: 3, morale: 4 },
        outcomeText: {
          en: 'You walked out of the pavilion with quiet gratitude, ready for whatever comes next.',
          ml: 'നിറഞ്ഞ മനസ്സോടെ നീ പവലിയനിൽ നിന്ന് അടുത്ത ജീവിതഘട്ടത്തിലേക്ക് ഇറങ്ങി.',
        },
        diaryTitle: {
          en: 'Stepped into an open new chapter',
          ml: 'പുതിയൊരു ജീവിതഘട്ടത്തിലേക്ക് പ്രവേശിച്ചു',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'open_ended_life',
      },
    ],
  },

  ending_domestic_giant: {
    id: 'ending_domestic_giant',
    chapterTitle: {
      en: 'Milestone · Heartbeat of the State',
      ml: 'നാഴികക്കല്ല് · സംസ്ഥാന ക്രിക്കറ്റിന്റെ ഹൃദയമിടിപ്പ്',
    },
    ageDisplay: 32,
    timelineOffsetMonths: 218,
    seasonLabel: { en: 'Senior Season', ml: 'സീനിയർ സീസൺ' },
    location: { en: 'State Dressing Room', ml: 'സംസ്ഥാന ഡ്രസ്സിംഗ് റൂം' },
    mood: 'match',
    isEnding: false,
    endingArchetype: {
      en: 'Domestic Legend & Captain',
      ml: 'രഞ്ജി ഇതിഹാസവും ക്യാപ്റ്റനും',
    },
    paragraphs: (state) => [
      {
        en: 'You never wore the international crest on your chest—and for a winter or two in your twenties, that ache woke you at three in the morning. Yet time softened the sharp edges into pride without bitterness.',
        ml: 'ഇന്ത്യൻ ജേഴ്സി അണിയാൻ കഴിഞ്ഞില്ലെങ്കിലും—ഒരു കാലത്ത് അത് രാത്രികളിൽ ഉറക്കം കെടുത്തിയിരുന്നെങ്കിലും—കാലം ആ വേദനയെ കയ്പില്ലാത്ത അഭിമാനമാക്കി മാറ്റി.',
      },
      {
        en: `Across ${state.stats.matches} recorded seasons and ${state.stats.runs.toLocaleString()} runs, you led your state side and gave your parents stability. What comes next belongs entirely to you.`,
        ml: `${state.stats.runs.toLocaleString()} റൺസുമായി സംസ്ഥാന ടീമിനെ നയിച്ച് മാതാപിതാക്കൾക്ക് സമാധാനമുള്ളൊരു ജീവിതം നൽകാൻ നിനക്കായി. ഇനി മുന്നോട്ടുള്ള വഴി നിന്റെ കൈകളിലാണ്.`,
      },
    ],
    choices: [
      {
        id: 'continue_post_domestic',
        label: {
          en: 'Carry these lessons into the seasons ahead',
          ml: 'ഈ അനുഭവങ്ങളുമായി വരും സീസണുകളിലേക്ക് തുടരുക',
        },
        subtext: {
          en: 'Keep playing, mentor juniors, or define a new life goal.',
          ml: 'തുടർന്നും കളിക്കുകയോ പുതിയൊരു ജീവിതലക്ഷ്യം തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.',
        },
        effect: { monthsAdvance: 3, temperament: 3 },
        outcomeText: {
          en: 'You packed your kitbag once more—calm, unhurried, and open to the road ahead.',
          ml: 'തിടുക്കമില്ലാതെ, പക്വതയോടെ നീ മുന്നോട്ടുള്ള യാത്ര തുടർന്നു.',
        },
        diaryTitle: {
          en: 'Carried domestic pride forward',
          ml: 'രഞ്ജി അനുഭവങ്ങളുമായി മുന്നോട്ട്',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'open_ended_life',
      },
    ],
  },

  ending_coach_mentor: {
    id: 'ending_coach_mentor',
    chapterTitle: {
      en: 'New Calling · Keeper of the Maidan',
      ml: 'പുതിയ വഴി · മൈതാനത്തിന്റെ കാവൽക്കാരൻ',
    },
    ageDisplay: 32,
    timelineOffsetMonths: 216,
    seasonLabel: { en: 'October Morning', ml: 'ഒക്ടോബർ പ്രഭാതം' },
    location: { en: 'Azad Maidan, Ground 4', ml: 'ആസാദ് മൈതാനം, ഗ്രൗണ്ട് 4' },
    mood: 'dawn',
    isEnding: false,
    endingArchetype: {
      en: 'Coach & Ground Mentor',
      ml: 'പരിശീലകനും വഴികാട്ടിയും',
    },
    paragraphs: () => [
      {
        en: 'The world outside the fence rarely knows the names of maidan coaches. There are no replays for the person who fixes a fourteen-year-old’s grip before a selector breaks his confidence.',
        ml: 'പുറംലോകം മൈതാന കോച്ചുമാരുടെ പേരുകൾ ഓർക്കാറില്ല. ഒരു പതിനാലുകാരന്റെ ആത്മവിശ്വാസം തകരുന്നതിന് മുമ്പ് കൈപിടിച്ച് ശരിയാക്കുന്നവർക്ക് റീപ്ലേകളില്ല.',
      },
      {
        en: 'Every morning at 6:15 a.m., the smell of wet chalk still feels like home—and your work as a mentor is only beginning.',
        ml: 'ഇന്നും രാവിലെ 6:15-ന് മൈതാനത്തെ നനഞ്ഞ ചുണ്ണാമ്പിന്റെ മണം സ്വന്തം വീടുപോലെ തോന്നുന്നു—നിന്റെ പരിശീലന ജീവിതം ഇവിടെ തുടങ്ങുകയാണ്.',
      },
    ],
    choices: [
      {
        id: 'begin_coaching_life',
        label: {
          en: 'Begin coaching & mentoring life in earnest',
          ml: 'പരിശീലനത്തിന്റെയും വഴികാട്ടലിന്റെയും പുതിയ ജീവിതം തുടങ്ങുക',
        },
        subtext: {
          en: 'Shape young players, manage academy finances, and live beyond the crease.',
          ml: 'പുതിയ തലമുറയെ വാർത്തെടുത്ത് ജീവിതം മുന്നോട്ട് നയിക്കുക.',
        },
        effect: { monthsAdvance: 2, reputation: 4 },
        outcomeText: {
          en: 'You blew the morning whistle at 6:15 a.m. and welcomed the first batch onto the damp coir matting.',
          ml: 'രാവിലെ 6:15-ന് വിസിൽ മുഴക്കി ആദ്യ ബാച്ച് കുട്ടികളെ നീ മൈതാനത്തേക്ക് ക്ഷണിച്ചു.',
        },
        diaryTitle: {
          en: 'First morning as a full-time mentor',
          ml: 'പരിശീലകനായുള്ള ആദ്യ പ്രഭാതം',
        },
        diaryCategory: 'milestone',
        nextNodeId: 'open_ended_life',
      },
    ],
  },

  ending_sunday_grace: {
    id: 'ending_sunday_grace',
    chapterTitle: {
      en: 'New Calling · For the Love of the Game',
      ml: 'പുതിയ വഴി · കളിയോടുള്ള ശുദ്ധമായ സ്നേഹം',
    },
    ageDisplay: 29,
    timelineOffsetMonths: 180,
    seasonLabel: { en: 'Sunday Morning', ml: 'ഞായറാഴ്ച പ്രഭാതം' },
    location: { en: 'Neighbourhood Park & Home', ml: 'നാട്ടിലെ മൈതാനവും വീടും' },
    mood: 'kitchen',
    isEnding: false,
    endingArchetype: {
      en: 'Life Beyond the Boundary',
      ml: 'അതിരുകൾക്ക് അപ്പുറമുള്ള ജീവിതം',
    },
    paragraphs: () => [
      {
        en: 'You chose a steady life off the selector treadmill—and discovered that cricket shines brightest when your rent doesn’t depend on a coin toss.',
        ml: 'സെലക്ഷൻ സമ്മർദ്ദങ്ങളിൽ നിന്ന് മാറിനിന്നപ്പോഴാണ് ക്രിക്കറ്റിന്റെ യഥാർത്ഥ ഭംഗി മനസ്സിലായത്.',
      },
      {
        en: 'Every Sunday at seven, you still pull on yellowed pads, time one clean cover drive into the morning sun, and keep building a full life ahead.',
        ml: 'എല്ലാ ഞായറാഴ്ചയും ഏഴു മണിക്ക് പാഡ് കെട്ടി ഇറങ്ങി കളിക്കുമ്പോഴും മുന്നോട്ടുള്ള ജീവിതം സ്വന്തം ഇഷ്ടപ്രകാരം കെട്ടിപ്പടുക്കുകയാണു നീ.',
      },
    ],
    choices: [
      {
        id: 'continue_beyond_boundary',
        label: {
          en: 'Continue building life beyond the boundary',
          ml: 'അതിരുകൾക്ക് അപ്പുറമുള്ള ജീവിതം തുടരുക',
        },
        subtext: {
          en: 'Balance work, family, Sunday cricket, and new ambitions.',
          ml: 'ജോലിയും കുടുംബവും ഞായറാഴ്ച ക്രിക്കറ്റുമായി മുന്നോട്ട് പോകുക.',
        },
        effect: { monthsAdvance: 3, morale: 5 },
        outcomeText: {
          en: 'You finished tea at the corner stall and walked home with a clear, unhurried week ahead.',
          ml: 'ചായക്കടയിൽ നിന്ന് കട്ടൻചായ കുടിച്ച് സമാധാനത്തോടെ നീ വീട്ടിലേക്ക് നടന്നു.',
        },
        diaryTitle: {
          en: 'Stepped into an unhurried life beyond cricket',
          ml: 'സമ്മർദ്ദങ്ങളില്ലാത്ത പുതിയ ജീവിതത്തിലേക്ക്',
        },
        diaryCategory: 'life',
        nextNodeId: 'open_ended_life',
      },
    ],
  },
};
