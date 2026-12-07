import { MatchEncounterConfig } from './types';

export const MATCH_ENCOUNTERS: Record<string, MatchEncounterConfig> = {
  match_district_trial: {
    id: 'match_district_trial',
    title: {
      en: 'District U-16 Open Trials',
      ml: 'ജില്ലാ അണ്ടർ-16 ഓപ്പൺ ട്രയൽസ്',
    },
    subtitle: {
      en: 'Shivaji Gymkhana · Ground 2 · Matting on Damp Earth',
      ml: 'ശിവാജി ജിംഖാന · ഗ്രൗണ്ട് 2 · ഈർപ്പമുള്ള മാറ്റിംഗ് പിച്ച്',
    },
    format: 'Trial',
    discipline: 'batting',
    targetScoreOrWickets: 22,
    onSuccessNextNodeId: 'age_16_selected_district',
    onFailureNextNodeId: 'age_16_dropped_district',
    successDiaryTitle: {
      en: 'Held my nerve in the District U-16 trials',
      ml: 'ജില്ലാ അണ്ടർ-16 ട്രയൽസിൽ പതറാതെ പിടിച്ചുനിന്നു',
    },
    failureDiaryTitle: {
      en: 'Left out of the District U-16 shortlist',
      ml: 'ജില്ലാ അണ്ടർ-16 പട്ടികയിൽ ഇടം നേടാനായില്ല',
    },
    phases: [
      {
        phaseIndex: 0,
        overLabel: { en: 'Trial Net · Ball 1–3', ml: 'ട്രയൽ നെറ്റ് · ആദ്യ 3 പന്തുകൾ' },
        situation: {
          en: 'A tall medium-pacer from the railway colony runs in with the wind. Three selectors lean against the sightscreen, arms folded.',
          ml: 'റെയിൽവേ കോളനിയിൽ നിന്നുള്ള ഉയരമുള്ള ഒരു മീഡിയം പേസർ കാറ്റിനൊത്ത് ഓടിവരുന്നു. സൈറ്റ്സ്ക്രീനിന് അരികിൽ കൈകെട്ടി മൂന്ന് സെലക്ടർമാർ ശ്രദ്ധിക്കുന്നുണ്ട്.',
        },
        pitchCue: {
          en: 'Damp morning patch just short of a good length; occasional ball holds up.',
          ml: 'രാവിലത്തെ ഈർപ്പം കാരണം ചില പന്തുകൾ പിച്ചിൽ നിന്ന് അൽപ്പം തങ്ങി വരുന്നുണ്ട്.',
        },
        options: [
          {
            id: 'watch_seam',
            label: {
              en: 'Watch the seam & leave outside off',
              ml: 'സീം ശ്രദ്ധിച്ച് ഓഫ് സ്റ്റമ്പിന് പുറത്തുള്ള പന്തുകൾ വിടുക',
            },
            intent: {
              en: 'Play late under the eyes, letting the nervous energy settle.',
              ml: 'പരിഭ്രമം മാറ്റാൻ പന്ത് അടുത്തുവരുന്നത് വരെ കാത്തുനിൽക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Low risk · Builds composure', ml: 'കുറഞ്ഞ റിസ്ക് · പക്വത കാണിക്കാം' },
          },
          {
            id: 'soft_push',
            label: {
              en: 'Work into the mid-wicket gap',
              ml: 'മിഡ്-വിക്കറ്റ് ഗ്യാപ്പിലേക്ക് മൃദുവായി തട്ടി സിംഗിൾ എടുക്കുക',
            },
            intent: {
              en: 'Soft bottom hand, steal a crisp single to get off the mark.',
              ml: 'ബാറ്റിൽ അധികം മുറുക്കാതെ ആദ്യ റൺ നേടുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Balanced · Tests placement', ml: 'സന്തുലിതം · പ്ലേസ്മെന്റ് പരിശോധിക്കും' },
          },
          {
            id: 'cover_drive',
            label: {
              en: 'Lean into a full-blooded cover drive',
              ml: 'മുന്നോട്ടാഞ്ഞ് ശക്തമായൊരു കവർ ഡ്രൈവ് കളിക്കുക',
            },
            intent: {
              en: 'Show the selectors clean bat speed right away.',
              ml: 'ആദ്യം തന്നെ സെലക്ടർമാരുടെ ശ്രദ്ധ പിടിച്ചുപറ്റുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Higher risk on damp pitch', ml: 'ഈർപ്പമുള്ള പിച്ചിൽ റിസ്ക് കൂടുതൽ' },
          },
        ],
      },
      {
        phaseIndex: 1,
        overLabel: { en: 'Trial Net · Ball 4–7', ml: 'ട്രയൽ നെറ്റ് · 4–7 പന്തുകൾ' },
        situation: {
          en: 'The captain brings in a tight ring and switches to a sharp off-spinner tossing it above your eyeline.',
          ml: 'ക്യാപ്റ്റൻ ഫീൽഡർമാരെ അടുപ്പിച്ചു നിർത്തി; പന്ത് ഉയർത്തി എറിയുന്ന ഒരു ഓഫ് സ്പിന്നറെ കൊണ്ടുവരുന്നു.',
        },
        pitchCue: {
          en: 'Rough footmarks outside leg stump; turn is slow but biting.',
          ml: 'ലെഗ് സ്റ്റമ്പിന് പുറത്തെ പരുക്കൻ ഭാഗത്ത് പന്ത് പതുക്കെ തിരിയുന്നുണ്ട്.',
        },
        options: [
          {
            id: 'use_feet',
            label: {
              en: 'Skip down to the pitch of the ball',
              ml: 'മുന്നോട്ടിറങ്ങി പന്തിന്റെ പിച്ച് കണ്ട് കളിക്കുക',
            },
            intent: {
              en: 'Smother the spin and punch through extra cover.',
              ml: 'സ്പിൻ ഒഴിവാക്കി എക്സ്ട്രാ കവറിലൂടെ പായിക്കുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Rewards technique & footwork', ml: 'ഫുട്‌വർക്കും ടെക്നിക്കും തുണയ്ക്കും' },
          },
          {
            id: 'sweep_hard',
            label: {
              en: 'Sweep hard behind square',
              ml: 'സ്ക്വയറിന് പിന്നിലേക്ക് ശക്തമായി സ്വീപ്പ് ചെയ്യുക',
            },
            intent: {
              en: 'Disrupt the spinner’s length before he settles.',
              ml: 'ബൗളറുടെ താളം തെറ്റിക്കാൻ അപ്രതീക്ഷിത ഷോട്ട് കളിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'High reward · Top-edge danger', ml: 'വലിയ റൺസ് · ടോപ്പ് എഡ്ജ് ഭീഷണി' },
          },
          {
            id: 'pad_bat',
            label: {
              en: 'Defend tight with bat beside pad',
              ml: 'പാഡിനോട് ചേർത്ത് ബാറ്റ് പിടിച്ച് ഉറപ്പോടെ പ്രതിരോധിക്കുക',
            },
            intent: {
              en: 'Refuse to gift a cheap dismissal during a short trial.',
              ml: 'ചെറിയ ട്രയലിൽ എളുപ്പത്തിൽ വിക്കറ്റ് കളയാതിരിക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Safe · Keeps runs modest', ml: 'സുരക്ഷിതം · റൺസ് കുറയും' },
          },
        ],
      },
      {
        phaseIndex: 2,
        overLabel: { en: 'Final 3 Balls · Selectors Watching', ml: 'അവസാന 3 പന്തുകൾ · സെലക്ടർമാർ നോക്കുന്നു' },
        situation: {
          en: 'Your trial slot is almost over. The bowler bends his back for a heavy bumper followed by a full yorker-length delivery.',
          ml: 'നിങ്ങളുടെ സമയം തീരാറായി. ബൗളർ വേഗത്തിലൊരു ബൗൺസറും പിന്നാലെ യോർക്കറും എറിയാൻ ഒരുങ്ങുന്നു.',
        },
        pitchCue: {
          en: 'Skiddy bounce from the matting seam; fielders chirping at short leg.',
          ml: 'മാറ്റിംഗിൽ നിന്ന് പന്ത് വേഗത്തിൽ ഉയരുന്നുണ്ട്; ക്ലോസ് ഫീൽഡർമാർ സമ്മർദ്ദം കൂട്ടുന്നു.',
        },
        options: [
          {
            id: 'sway_and_guide',
            label: {
              en: 'Sway inside the line, then guide past point',
              ml: 'ലൈനിൽ നിന്ന് മാറിനിന്ന് പോയിന്റിലൂടെ പന്ത് തട്ടിവിടുക',
            },
            intent: {
              en: 'Trust your eyes and use the bowler’s own pace.',
              ml: 'ബൗളറുടെ വേഗത തന്നെ റൺസിനായി ഉപയോഗിക്കുക.',
            },
            type: 'clever',
            riskNote: { en: 'Rewards temperament', ml: 'മനഃസ്ഥിരതയ്ക്ക് മികച്ച ഫലം' },
          },
          {
            id: 'pull_front',
            label: {
              en: 'Take on the pull shot',
              ml: 'ധൈര്യത്തോടെ പുൾ ഷോട്ട് കളിക്കുക',
            },
            intent: {
              en: 'Stamp authority on the morning session.',
              ml: 'സെഷനിൽ ആധിപത്യം സ്ഥാപിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Big runs or mistimed splice', ml: 'വലിയ ഷോട്ട് അല്ലെങ്കിൽ പിഴയ്ക്കാൻ സാധ്യത' },
          },
          {
            id: 'dig_out',
            label: {
              en: 'Drop the bat cleanly on the yorker',
              ml: 'യോർക്കർ കൃത്യമായി തടഞ്ഞ് നോട്ട് ഔട്ടായി മടങ്ങുക',
            },
            intent: {
              en: 'Finish unbeaten and walk off with your stumps intact.',
              ml: 'വിക്കറ്റ് കളയാതെ ആത്മവിശ്വാസത്തോടെ തിരിച്ചുകയറുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Reliable finish', ml: 'വിശ്വസനീയമായ അവസാനം' },
          },
        ],
      },
    ],
  },

  match_ranji_breakthrough: {
    id: 'match_ranji_breakthrough',
    title: {
      en: 'State Ranji Trophy — Day 1 Morning',
      ml: 'രഞ്ജി ട്രോഫി — ഒന്നാം ദിനം രാവിലെ',
    },
    subtitle: {
      en: 'Brabourne Pavilion End · Red SG Leather · 34 for 3',
      ml: 'പവലിയൻ എൻഡ് · റെഡ് ബോൾ ക്രിക്കറ്റ് · സ്കോർ 34/3',
    },
    format: 'First-Class',
    discipline: 'batting',
    targetScoreOrWickets: 45,
    onSuccessNextNodeId: 'age_22_ranji_breakthrough_aftermath',
    onFailureNextNodeId: 'age_22_dropped_again',
    successDiaryTitle: {
      en: 'Weathered a brutal morning session in First-Class cricket',
      ml: 'രഞ്ജി ട്രോഫിയിലെ കടുപ്പമേറിയ പ്രഭാത സെഷൻ അതിജീവിച്ചു',
    },
    failureDiaryTitle: {
      en: 'Nick to second slip and the quiet walk back',
      ml: 'സെക്കൻഡ് സ്ലിപ്പിൽ ക്യാച്ച് നൽകി നിശബ്ദമായ മടക്കം',
    },
    phases: [
      {
        phaseIndex: 0,
        overLabel: { en: '14th Over · New Ball Still Talking', ml: '14-ാം ഓവർ · പുതിയ പന്തിന്റെ സ്വിംഗ്' },
        situation: {
          en: 'Three early wickets have fallen in forty minutes. Their state spearhead runs in at 138 kph with a broad grin and three slips waiting.',
          ml: 'നാൽപ്പത് മിനിറ്റിനുള്ളിൽ മൂന്ന് വിക്കറ്റുകൾ വീണു. 138 കിലോമീറ്റർ വേഗത്തിൽ പന്തെറിയുന്ന എതിർ പേസർ മൂന്ന് സ്ലിപ്പുകളുമായി മുന്നിലേക്ക് വരുന്നു.',
        },
        pitchCue: {
          en: 'Live grass tinge; ball swings late away from the right-hander.',
          ml: 'പിച്ചിൽ പച്ചപ്പുണ്ട്; പന്ത് അവസാന നിമിഷം പുറത്തേക്ക് സ്വിംഗ് ചെയ്യുന്നു.',
        },
        options: [
          {
            id: 'leave_stump',
            label: {
              en: 'Cover off-stump and let four go by',
              ml: 'ഓഫ് സ്റ്റമ്പ് മനസ്സിലാക്കി അപകടമുള്ള പന്തുകൾ വിടുക',
            },
            intent: {
              en: 'Make the bowler earn every inch in front of your pads.',
              ml: 'ബൗളറെ ക്ഷീണിപ്പിച്ച് പിഴവ് വരുത്തിക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Tests patience & temperament', ml: 'ക്ഷമയും ഏകാഗ്രതയും വേണം' },
          },
          {
            id: 'clip_pads',
            label: {
              en: 'Wait for the straight one off the hips',
              ml: 'കാലിന് നേരെ വരുന്ന പന്ത് ലെഗ് സൈഡിലേക്ക് തട്ടിവിടുക',
            },
            intent: {
              en: 'Turn the strike over and quieten the close-in chatter.',
              ml: 'സ്ട്രൈക്ക് മാറ്റി ഫീൽഡർമാരുടെ ആവേശം തണുപ്പിക്കുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Balanced · Needs clean wrists', ml: 'സന്തുലിതം · കൃത്യമായ ടൈമിംഗ് വേണം' },
          },
          {
            id: 'punch_backfoot',
            label: {
              en: 'Ride the bounce and punch past point',
              ml: 'ബൗൺസ് ഉപയോഗിച്ച് പോയിന്റിലൂടെ ബാക്ക്ഫൂട്ട് പഞ്ച് കളിക്കുക',
            },
            intent: {
              en: 'Force the third slip out to cover boundary.',
              ml: 'മൂന്നാം സ്ലിപ്പിനെ ബൗണ്ടറിയിലേക്ക് മാറ്റാൻ നിർബന്ധിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'High reward · Slip cordon alert', ml: 'വലിയ റൺസ് · സ്ലിപ്പ് അപകടം' },
          },
        ],
      },
      {
        phaseIndex: 1,
        overLabel: { en: '31st Over · Before Lunch', ml: '31-ാം ഓവർ · ലഞ്ചിന് തൊട്ടുമുമ്പ്' },
        situation: {
          en: 'The ball has lost its shine, but your legs are heavy from two hours on edge. Their left-arm spinner probes a tight off-stump line.',
          ml: 'രണ്ട് മണിക്കൂർ നീണ്ട പോരാട്ടം കാലുകളിൽ ക്ഷീണം നിറയ്ക്കുന്നു. ഇടംകൈയൻ സ്പിന്നർ കൃത്യമായ ലൈനിൽ പന്തെറിയുന്നു.',
        },
        pitchCue: {
          en: 'Footmarks widening; occasional delivery stops in the surface.',
          ml: 'ചില പന്തുകൾ പിച്ചിൽ നിന്ന് അൽപ്പം നിന്നാണ് വരുന്നത്.',
        },
        options: [
          {
            id: 'late_cut',
            label: {
              en: 'Wait deep in the crease and dab late',
              ml: 'ക്രീസിനുള്ളിൽ കാത്തുനിന്ന് ലേറ്റ് കട്ടിലൂടെ റൺസ് കണ്ടെത്തുക',
            },
            intent: {
              en: 'Pick up twos behind point without reaching forward.',
              ml: 'മുന്നോട്ട് ആയാതെ പോയിന്റിന് പിന്നിൽ രണ്ട് റൺസ് നേടുക.',
            },
            type: 'clever',
            riskNote: { en: 'Rewards craft & calmness', ml: 'സാങ്കേതിക മികവിന് ഗുണം' },
          },
          {
            id: 'loft_longon',
            label: {
              en: 'Clear the front leg and loft over long-on',
              ml: 'ലോംഗ്-ഓണിന് മുകളിലൂടെ ഉയർത്തി അടിക്കുക',
            },
            intent: {
              en: 'Break the stranglehold before the lunch bell.',
              ml: 'ലഞ്ചിന് മുമ്പ് സമ്മർദ്ദം ഒറ്റയടിക്ക് മാറ്റുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Risky against turn', ml: 'ടേൺ ഉള്ളപ്പോൾ റിസ്ക് കൂടുതൽ' },
          },
          {
            id: 'stride_forward',
            label: {
              en: 'Stride cleanly to the pitch and block',
              ml: 'മുന്നോട്ട് നീങ്ങി ഉറപ്പോടെ പ്രതിരോധിച്ച് ലഞ്ച് വരെ പിടിച്ചുനിൽക്കുക',
            },
            intent: {
              en: 'Survive to lunch and reset the dressing room mood.',
              ml: 'ഡ്രസ്സിംഗ് റൂമിന് ആത്മവിശ്വാസം നൽകുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Low risk · Protects wicket', ml: 'കുറഞ്ഞ റിസ്ക് · വിക്കറ്റ് കാത്തുസൂക്ഷിക്കാം' },
          },
        ],
      },
      {
        phaseIndex: 2,
        overLabel: { en: '52nd Over · Second New Spell', ml: '52-ാം ഓവർ · തിരക്കേറിയ ഉച്ചയ്ക്ക് ശേഷമുള്ള സ്പെൽ' },
        situation: {
          en: 'You are set at the crease, approaching a landmark knock that selectors cannot ignore. The captain brings back his fastest bowler with a leg-side trap.',
          ml: 'ക്രീസിൽ ഉറച്ചുനിന്നുകഴിഞ്ഞു. സെലക്ടർമാർക്ക് അവഗണിക്കാനാവാത്തൊരു ഇന്നിംഗ്സിന് അരികിൽ. എതിർ ക്യാപ്റ്റൻ വീണ്ടും ഫാസ്റ്റ് ബൗളറെ കൊണ്ടുവരുന്നു.',
        },
        pitchCue: {
          en: 'Dry afternoon sun; true bounce now if you commit early.',
          ml: 'ഉച്ചവെയിലിൽ പിച്ച് ബാറ്റിംഗിന് അൽപ്പം കൂടി അനുകൂലമായിട്ടുണ്ട്.',
        },
        options: [
          {
            id: 'straight_drive',
            label: {
              en: 'Hold your shape and drive past the bowler',
              ml: 'ബാലൻസ് തെറ്റാതെ ബൗളറുടെ അരികിലൂടെ സ്ട്രെയ്റ്റ് ഡ്രൈവ് കളിക്കുക',
            },
            intent: {
              en: 'Pure timing down the ground—no anger, just balance.',
              ml: 'ശക്തിയിലല്ല, കൃത്യമായ ടൈമിംഗിലാണ് കാര്യം.',
            },
            type: 'balanced',
            riskNote: { en: 'High craft · Classic payoff', ml: 'മികച്ച ക്രിക്കറ്റ് ഷോട്ട്' },
          },
          {
            id: 'hook_fence',
            label: {
              en: 'Hook toward deep fine leg',
              ml: 'ബൗൺസറിനെ ഡീപ്പ് ഫൈൻ ലെഗിലേക്ക് ഹുക്ക് ചെയ്യുക',
            },
            intent: {
              en: 'Take on the bouncer trap head-on.',
              ml: 'ഷോർട്ട് ബോൾ തന്ത്രത്തെ നേരിട്ട് വെല്ലുവിളിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'High variance · Fatigue matters', ml: 'ക്ഷീണം കൂടുതലെങ്കിൽ അപകടം' },
          },
          {
            id: 'rotate_quiet',
            label: {
              en: 'Dab and run, trust the non-striker',
              ml: 'പതിയെ തട്ടി സിംഗിളുകളിലൂടെ സ്കോർ ഉയർത്തുക',
            },
            intent: {
              en: 'Keep the scoreboard ticking without flashing.',
              ml: 'അനാവശ്യ റിസ്ക് ഇല്ലാതെ മുന്നേറുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Steady · Protects wicket', ml: 'സ്ഥിരതയുള്ള കളി' },
          },
        ],
      },
    ],
  },

  match_national_trial: {
    id: 'match_national_trial',
    title: {
      en: 'Challenger Series — Final Selection Audition',
      ml: 'ചലഞ്ചർ സീരീസ് — നിർണ്ണായക സെലക്ഷൻ പോരാട്ടം',
    },
    subtitle: {
      en: 'Floodlit Stadium · National Selectors in the Box',
      ml: 'ഫ്ലഡ്‌ലിറ്റ് സ്റ്റേഡിയം · ഗാലറിയിൽ ദേശീയ സെലക്ടർമാർ',
    },
    format: 'State',
    discipline: 'batting',
    targetScoreOrWickets: 52,
    onSuccessNextNodeId: 'age_26_international_debut',
    onFailureNextNodeId: 'age_25_ranji_stalwart',
    successDiaryTitle: {
      en: 'Answered every question under the Challenger floodlights',
      ml: 'ചലഞ്ചർ സീരീസിലെ ഫ്ലഡ്‌ലൈറ്റുകൾക്ക് കീഴിൽ ചോദ്യങ്ങൾക്കെല്ലാം മറുപടി നൽകി',
    },
    failureDiaryTitle: {
      en: 'Fell short when the national call hung in the air',
      ml: 'ദേശീയ ടീം വിളി അരികിലെത്തിയപ്പോൾ ചെറിയൊരു അകലത്തിൽ വീണുപോയി',
    },
    phases: [
      {
        phaseIndex: 0,
        overLabel: { en: 'Powerplay · Over 4', ml: 'പവർപ്ലേ · 4-ാം ഓവർ' },
        situation: {
          en: 'Under crisp evening lights, the white ball skids faster than expected. Vikram is fielding at backward point, watching every foot movement.',
          ml: 'വൈകുന്നേരത്തെ കൃത്രിമ വെളിച്ചത്തിൽ വെള്ളപ്പന്ത് പ്രതീക്ഷിച്ചതിലും വേഗത്തിൽ വരുന്നു. ബാക്ക്‌വേർഡ് പോയിന്റിൽ വിക്രം ശ്രദ്ധയോടെ നിൽക്കുന്നുണ്ട്.',
        },
        pitchCue: {
          en: 'Firm deck with true carry; outfield lightning fast.',
          ml: 'ഉറച്ച പിച്ചും വേഗതയേറിയ ഔട്ട്ഫീൽഡും.',
        },
        options: [
          {
            id: 'crisp_straight',
            label: {
              en: 'Wait under your eyes and punch straight',
              ml: 'പന്ത് കണ്ണുകൾക്ക് താഴെ എത്തുമ്പോൾ നേരെ പഞ്ച് ചെയ്യുക',
            },
            intent: {
              en: 'Show complete stillness at the crease.',
              ml: 'ക്രീസിലെ ശാന്തതയും നിയന്ത്രണവും തെളിയിക്കുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Relies on technique & calm', ml: 'ടെക്നിക്കും ശാന്തതയും തുണയ്ക്കും' },
          },
          {
            id: 'charge_early',
            label: {
              en: 'Step out and loft inside-out over cover',
              ml: 'മുന്നോട്ടിറങ്ങി കവറിന് മുകളിലൂടെ ഇൻസൈഡ്-ഔട്ട് അടിക്കുക',
            },
            intent: {
              en: 'Put immediate pressure on the opening pair.',
              ml: 'തുടക്കത്തിലേ ബൗളർമാരെ സമ്മർദ്ദത്തിലാക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Explosive if timed', ml: 'ടൈമിംഗ് ശരിയായാൽ ബൗണ്ടറി' },
          },
          {
            id: 'absorptive',
            label: {
              en: 'Respect the new ball for four deliveries',
              ml: 'ആദ്യ നാല് പന്തുകൾ പുതിയ പന്തിനെ ബഹുമാനിച്ച് കളിക്കുക',
            },
            intent: {
              en: 'Let the adrenaline settle before attacking.',
              ml: 'ആവേശം അടങ്ങിയ ശേഷം ആക്രമിക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Safe · Lower strike rate', ml: 'സുരക്ഷിതം · വേഗത കുറയും' },
          },
        ],
      },
      {
        phaseIndex: 1,
        overLabel: { en: 'Middle Overs · Over 24', ml: 'മധ്യ ഓവറുകൾ · 24-ാം ഓവർ' },
        situation: {
          en: 'Two wickets fall in quick succession at the other end. The asking rate climbs; a wrist-spinner is tossing wrong-uns into the wind.',
          ml: 'മറുവശത്ത് തുടർച്ചയായി രണ്ട് വിക്കറ്റുകൾ വീഴുന്നു. ഒരു റിസ്റ്റ് സ്പിന്നർ ഗൂഗ്ലികളുമായി ആക്രമിക്കുന്നു.',
        },
        pitchCue: {
          en: 'Ball gripping slightly under dew.',
          ml: 'മഞ്ഞ് വീണുതുടങ്ങിയതോടെ പന്ത് കൈയിൽ നിന്ന് വഴുതുന്നുണ്ട്.',
        },
        options: [
          {
            id: 'read_wrist',
            label: {
              en: 'Watch the hand and milk singles to long-off',
              ml: 'ബൗളറുടെ കൈ ശ്രദ്ധിച്ച് ലോംഗ്-ഓഫിലേക്ക് സിംഗിളുകൾ എടുക്കുക',
            },
            intent: {
              en: 'Rebuild the partnership calmly without panic.',
              ml: 'പരിഭ്രമമില്ലാതെ കൂട്ടുകെട്ട് കെട്ടിപ്പടുക്കുക.',
            },
            type: 'clever',
            riskNote: { en: 'Rewards temperament & experience', ml: 'അനുഭവസമ്പത്ത് തുണയ്ക്കും' },
          },
          {
            id: 'counter_slog',
            label: {
              en: 'Target the short square boundary',
              ml: 'ചെറിയ സ്ക്വയർ ബൗണ്ടറി ലക്ഷ്യമാക്കി അടിക്കുക',
            },
            intent: {
              en: 'Force the spinner off his length with power.',
              ml: 'ശക്തമായ ഷോട്ടിലൂടെ ബൗളറുടെ താളം തെറ്റിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'High risk if misread', ml: 'തിരിച്ചറിവ് തെറ്റിയാൽ അപകടം' },
          },
          {
            id: 'anchor_down',
            label: {
              en: 'Hold one end and rotate late',
              ml: 'ഒരു അറ്റം കാത്തുസൂക്ഷിച്ച് കളി അവസാന ഓവറുകളിലേക്ക് നീട്ടുക',
            },
            intent: {
              en: 'Keep wickets in hand for the final ten overs.',
              ml: 'അവസാന ഓവറുകൾക്കായി വിക്കറ്റുകൾ ബാക്കിവയ്ക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Measured approach', ml: 'കണക്കുകൂട്ടിയുള്ള നീക്കം' },
          },
        ],
      },
      {
        phaseIndex: 2,
        overLabel: { en: 'Death Overs · Over 46', ml: 'ഡെത്ത് ഓവറുകൾ · 46-ാം ഓവർ' },
        situation: {
          en: 'Forty-five thousand pairs of eyes, national selectors leaning forward, and a seamer aiming wide yorkers at your toes.',
          ml: 'നാൽപ്പത്തയ്യായിരം കാണികൾ, മുന്നോട്ട് ആഞ്ഞിരിക്കുന്ന സെലക്ടർമാർ, കാലിലേക്ക് യോർക്കർ എറിയുന്ന ബൗളർ.',
        },
        pitchCue: {
          en: 'Wet grass making the ball heavy and low.',
          ml: 'നനഞ്ഞ പുല്ല് കാരണം പന്ത് താഴ്ന്നു വരുന്നുണ്ട്.',
        },
        options: [
          {
            id: 'carve_gap',
            label: {
              en: 'Open the face late past short third',
              ml: 'അവസാന നിമിഷം ബാറ്റ് തിരിച്ച് ഷോർട്ട് തേർഡിന് അരികിലൂടെ തട്ടിവിടുക',
            },
            intent: {
              en: 'Precision placement over brute force.',
              ml: 'ബലത്തേക്കാൾ ബുദ്ധി ഉപയോഗിക്കുക.',
            },
            type: 'clever',
            riskNote: { en: 'High skill check', ml: 'മികച്ച കഴിവിന് വലിയ ഫലം' },
          },
          {
            id: 'clear_front',
            label: {
              en: 'Swing clean through the line over mid-wicket',
              ml: 'മിഡ്-വിക്കറ്റിന് മുകളിലൂടെ ശക്തിയായി ഉയർത്തി അടിക്കുക',
            },
            intent: {
              en: 'Leave nothing behind—back your strength.',
              ml: 'കരുത്തിൽ വിശ്വസിച്ച് പൂർണ്ണ ശക്തിയോടെ വീശുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Big finish or bowled', ml: 'വലിയ ഫിനിഷ് അല്ലെങ്കിൽ ക്ലീൻ ബൗൾഡ്' },
          },
          {
            id: 'hustle_twos',
            label: {
              en: 'Sprint every half-chance between the wickets',
              ml: 'വിക്കറ്റുകൾക്കിടയിൽ വേഗത്തിൽ ഓടി ഇരട്ട റൺസുകൾ നേടുക',
            },
            intent: {
              en: 'Trust your legs and grit to carry the innings home.',
              ml: 'ഫിറ്റ്നസും നിശ്ചയദാർഢ്യവും ഉപയോഗിക്കുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Tests fitness & fatigue', ml: 'ഫിറ്റ്നസും ക്ഷീണവും നിർണ്ണായകം' },
          },
        ],
      },
    ],
  },

  match_test_debut: {
    id: 'match_test_debut',
    title: {
      en: 'Test Debut — First Afternoon in Whites',
      ml: 'ടെസ്റ്റ് അരങ്ങേറ്റം — വെള്ള ജേഴ്സിയിലെ ആദ്യ ഉച്ചതിരിവ്',
    },
    subtitle: {
      en: '42,000 in the Stands · Cap #314 Resting in Your Pocket',
      ml: '42,000 കാണികൾ · പോക്കറ്റിൽ ടെസ്റ്റ് ക്യാപ്പ് #314',
    },
    format: 'International',
    discipline: 'batting',
    targetScoreOrWickets: 40,
    onSuccessNextNodeId: 'ending_international_legacy',
    onFailureNextNodeId: 'ending_international_legacy',
    successDiaryTitle: {
      en: 'Walked back to a standing ovation on Test debut',
      ml: 'ടെസ്റ്റ് അരങ്ങേറ്റത്തിൽ സ്റ്റേഡിയം ഒന്നടങ്കം എഴുന്നേറ്റ് നിന്ന് കൈയടിച്ചു',
    },
    failureDiaryTitle: {
      en: 'A harsh, honest first taste of Test cricket',
      ml: 'ടെസ്റ്റ് ക്രിക്കറ്റിന്റെ കാഠിന്യം ആദ്യമായി നേരിട്ടറിഞ്ഞ ദിനം',
    },
    phases: [
      {
        phaseIndex: 0,
        overLabel: { en: 'First Ball in Test Cricket', ml: 'ടെസ്റ്റ് ക്രിക്കറ്റിലെ ആദ്യ പന്ത്' },
        situation: {
          en: 'The noise drops to a hum as the opposing fast bowler marks his run-up. Your hands are slick inside your gloves; somehow you remember the coconut matting at age fourteen.',
          ml: 'ഗാലറിയിലെ ശബ്ദം പതിയെ നേർത്തൊരു മൂളലായി മാറുന്നു. എതിർ ഫാസ്റ്റ് ബൗളർ ഓടിത്തുടങ്ങുമ്പോൾ, പതിനാലാം വയസ്സിലെ ആ ചകിരിപ്പായയിലെ പ്രഭാതമാണ് പെട്ടെന്ന് ഓർമ്മ വരുന്നത്.',
        },
        pitchCue: {
          en: 'Hard, true Test pitch with rapid pace off the surface.',
          ml: 'വേഗതയും ബൗൺസുമുള്ള ഒന്നാന്തരം ടെസ്റ്റ് പിച്ച്.',
        },
        options: [
          {
            id: 'breathe_leave',
            label: {
              en: 'Take a slow breath and judge the line',
              ml: 'ദീർഘശ്വാസമെടുത്ത് പന്തിന്റെ ലൈൻ കൃത്യമായി വിലയിരുത്തുക',
            },
            intent: {
              en: 'Do not chase the occasion—just watch the seam.',
              ml: 'അരങ്ങേറ്റത്തിന്റെ സമ്മർദ്ദത്തിൽ കുടുങ്ങാതെ പന്തിൽ മാത്രം ശ്രദ്ധിക്കുക.',
            },
            type: 'defensive',
            riskNote: { en: 'Pure composure', ml: 'ശാന്തമായ തുടക്കം' },
          },
          {
            id: 'positive_push',
            label: {
              en: 'Meet it full-faced and glide for two',
              ml: 'ബാറ്റിന്റെ നടുക്ക് കൊള്ളിച്ച് രണ്ട് റൺസിനായി പായിക്കുക',
            },
            intent: {
              en: 'Feel the middle of the willow straight away.',
              ml: 'ആദ്യ പന്തിൽ തന്നെ ആത്മവിശ്വാസം നേടുക.',
            },
            type: 'balanced',
            riskNote: { en: 'Clean intent', ml: 'പോസിറ്റീവ് തുടക്കം' },
          },
        ],
      },
      {
        phaseIndex: 1,
        overLabel: { en: 'Tea Session · Reverse Swing', ml: 'ചായയ്ക്ക് ശേഷമുള്ള സെഷൻ · റിവേഴ്സ് സ്വിംഗ്' },
        situation: {
          en: 'An hour later, the old ball begins to tail wickedly in at 144 kph. Every run feels carved out of granite.',
          ml: 'ഒരു മണിക്കൂറിന് ശേഷം പഴയ പന്ത് 144 കിലോമീറ്റർ വേഗത്തിൽ ഉള്ളിലേക്ക് കയറാൻ തുടങ്ങുന്നു. ഓരോ റണ്ണും കഠിനാധ്വാനം കൊണ്ട് നേടേണ്ട അവസ്ഥ.',
        },
        pitchCue: {
          en: 'Slight variable bounce from the rough.',
          ml: 'റഫിൽ തട്ടി പന്ത് അപ്രതീക്ഷിതമായി ഉയരുന്നുണ്ട്.',
        },
        options: [
          {
            id: 'wait_late',
            label: {
              en: 'Play with soft hands right under your nose',
              ml: 'മൃദുവായ കൈകളോടെ ശരീരത്തോട് ചേർത്ത് പ്രതിരോധിക്കുക',
            },
            intent: {
              en: 'Let the ball come to you rather than lunging.',
              ml: 'മുന്നോട്ട് ആയാതെ പന്തിനെ അടുത്തേക്ക് വിളിക്കുക.',
            },
            type: 'clever',
            riskNote: { en: 'Mastery of craft', ml: 'പരിചയസമ്പന്നമായ പ്രതിരോധം' },
          },
          {
            id: 'counter_drive',
            label: {
              en: 'Lean into a straight drive when overpitched',
              ml: 'മുന്നിൽ വീഴുന്ന പന്തിൽ മനോഹരമായ സ്ട്രെയ്റ്റ് ഡ്രൈവ് കളിക്കുക',
            },
            intent: {
              en: 'Punish even the slightest lapse in length.',
              ml: 'ബൗളറുടെ ചെറിയ പിഴവിനെപ്പോലും ശിക്ഷിക്കുക.',
            },
            type: 'aggressive',
            riskNote: { en: 'Bold & memorable', ml: 'ധീരമായ പ്രത്യാക്രമണം' },
          },
        ],
      },
    ],
  },
};
