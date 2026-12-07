import { suggestNextCategoryForSummary } from './aiSchema';
import {
  DynamicLifeEvent,
  EventCategory,
  GameState,
  PostRetirementGoal,
} from './types';

function makeLocalEventId(state: GameState, scenarioKey: string): string {
  return `evt_${scenarioKey}_v${state.stateVersion}`;
}

export function getPostRetirementGoalLabel(goal: PostRetirementGoal): {
  en: string;
  ml: string;
} {
  switch (goal) {
    case 'Coaching':
      return { en: 'Coaching & Academy', ml: 'കോച്ചിംഗും അക്കാദമിയും' };
    case 'CricketAdministration':
      return { en: 'Cricket Administration', ml: 'ക്രിക്കറ്റ് അഡ്മിനിസ്ട്രേഷൻ' };
    case 'Commentary':
      return { en: 'Broadcast & Commentary', ml: 'കമന്ററിയും എഴുത്തും' };
    case 'Business':
      return { en: 'Sports & Family Business', ml: 'ബിസിനസ്സും സംരംഭവും' };
    case 'FamilyLife':
      return { en: 'Family & Quiet Roots', ml: 'കുടുംബവും നാട്ടിലെ ജീവിതവും' };
    case 'Mentoring':
      return { en: 'Mentoring Young Players', ml: 'യുവതാരങ്ങൾക്ക് വഴികാട്ടി' };
    case 'PersonalInterests':
      return { en: 'Personal Writing & Travel', ml: 'വ്യക്തിപരമായ യാത്രകളും എഴുത്തും' };
  }
}

function buildLocalTemplatePool(state: GameState): DynamicLifeEvent[] {
  const name = state.profile.name;
  const town = state.profile.hometown;
  const recentDropped = state.flags.includes('recently_dropped');
  const tier = state.stats.selectionTier;
  const goal = state.postRetirementGoal ?? 'Coaching';
  const goalLabel = getPostRetirementGoalLabel(goal);

  const pool: DynamicLifeEvent[] = [];

  if (state.retired) {
    pool.push(
      {
        id: makeLocalEventId(state, `post_${goal}_morning`),
        source: 'scheduler',
        category: 'post_retirement',
        scenarioKey: `post_${goal}_morning`,
        motifKey: 'post_morning_routine',
        chapterTitle: {
          en: `${goalLabel.en} · New Routine`,
          ml: `${goalLabel.ml} · പുതിയ ദിനചര്യ`,
        },
        location: {
          en: `${town} · Morning Schedule`,
          ml: `${town} · പ്രഭാത തിരക്കുകൾ`,
        },
        mood: goal === 'Coaching' || goal === 'Mentoring' ? 'dawn' : 'kitchen',
        monthsAdvance: 4,
        involvedCharacters: ['kulkarni', 'rohan'],
        paragraphs: [
          {
            en:
              goal === 'Coaching'
                ? `Your playing kit rests at the bottom of the almirah now, replaced by a whistle, a notebook, and a bag of scuffed SG balls. At 6:15 a.m. in ${town}, a fourteen-year-old left-arm bowler asks why his wrist collapses at release.`
                : goal === 'Commentary'
                  ? `Before the local broadcast mic goes live, producers hand you a sheet of unfamiliar names. From the upper tier, cricket moves slower and looks lonelier than it ever felt at the crease.`
                  : goal === 'CricketAdministration'
                    ? `Three files sit on the district association desk: a leaking roof at the municipal nets, overdue umpire stipends, and a sponsor pushing for floodlit hospitality boxes instead.`
                    : `Life after competitive selection in ${town} no longer turns on selection lists. Still, the rhythm of seasons stays in your shoulders as you invest your mornings into ${goalLabel.en.toLowerCase()}.`,
            ml:
              goal === 'Coaching'
                ? `കളിച്ചിരുന്ന കിറ്റ്ബാഗ് ഇപ്പോൾ അലമാരയുടെ താഴത്തെ തട്ടിലാണ്; പകരം ഒരു വിസിലും നോട്ടുബുക്കും പഴയ പന്തുകളുമാണ് കയ്യിൽ. പുലർച്ചെ 6:15-ന് ${town}-ലെ മൈതാനത്ത് പതിനാലുകാരനായ ഒരു ഇടംകൈയൻ ബൗളർ പന്ത് പിടിക്കുന്നതിലെ പിഴവ് ചോദിച്ച് അടുത്തുവരുന്നു.`
                : goal === 'Commentary'
                  ? `ബ്രോഡ്കാസ്റ്റ് മൈക്ക് ഓണാകുന്നതിന് മുമ്പ് പ്രൊഡ്യൂസർമാർ പുതിയ കളിക്കാരുടെ ലിസ്റ്റ് കയ്യിൽ തരുന്നു. ഗാലറിയുടെ മുകളിൽ നിന്ന് നോക്കുമ്പോൾ കളിക്ക് മറ്റൊരു വേഗവും നിശബ്ദതയുമാണ്.`
                  : goal === 'CricketAdministration'
                    ? `ജില്ലാ അസോസിയേഷൻ മേശപ്പുറത്ത് മൂന്ന് ഫയലുകളുണ്ട്: ചോരുന്ന നെറ്റ് ഷെഡ്, അമ്പയർമാരുടെ കുടിശ്ശികയായ പ്രതിഫലം, പിന്നെ സ്പോൺസർമാരുടെ പ്രദർശന മത്സര നിർദ്ദേശം.`
                    : `സെലക്ഷൻ ലിസ്റ്റുകളുടെ സമ്മർദ്ദമില്ലാത്ത ജീവിതമാണിപ്പോൾ ${town}-ൽ. എന്നാലും ക്രിക്കറ്റ് നൽകിയ ശീലങ്ങൾ കൈവിടാതെ ${goalLabel.ml} എന്ന വഴിയിലൂടെ നീ മുന്നോട്ട് നടക്കുന്നു.`,
          },
        ],
        choices: [
          {
            id: 'invest_craft_post',
            label: {
              en: `Commit deeply to ${goalLabel.en}`,
              ml: `${goalLabel.ml} കൂടുതൽ ഗൗരവത്തോടെ ഏറ്റെടുക്കുക`,
            },
            subtext: {
              en: 'Give steady hours without chasing quick applause.',
              ml: 'പെട്ടെന്നുള്ള കയ്യടികൾ പ്രതീക്ഷിക്കാതെ ആത്മാർത്ഥമായി പ്രവർത്തിക്കുക.',
            },
            intentType: 'post_retirement_pursuit',
            riskLevel: 'low',
            targetCharacterId: 'kulkarni',
          },
          {
            id: 'help_rohan_project',
            label: {
              en: 'Invite Rohan and younger locals for evening tea',
              ml: 'രോഹനെയും ചെറുപ്പക്കാരായ കളിക്കാരെയും വൈകുന്നേരത്തെ ചായയ്ക്ക് വിളിക്കുക',
            },
            subtext: {
              en: 'Pass along honest lessons without lecturing.',
              ml: 'ഉപദേശങ്ങൾ അടിച്ചേൽപ്പിക്കാതെ അനുഭവങ്ങൾ പങ്കുവയ്ക്കുക.',
            },
            intentType: 'relationship_care',
            riskLevel: 'low',
            targetCharacterId: 'rohan',
          },
          {
            id: 'rest_family_post',
            label: {
              en: 'Keep the weekend unscheduled at home',
              ml: 'വാരാന്ത്യം കുടുംബത്തോടൊപ്പം വീട്ടിൽ ശാന്തമായി ചെലവഴിക്കുക',
            },
            subtext: {
              en: 'Make up for the years of train departures and missed dinners.',
              ml: 'വർഷങ്ങളോളം ട്രെയിൻ യാത്രകളിൽ നഷ്ടപ്പെട്ട വീട്ടിലെ നിമിഷങ്ങൾ തിരിച്ചുപിടിക്കുക.',
            },
            intentType: 'rest_recover',
            riskLevel: 'low',
            targetCharacterId: 'mother',
          },
        ],
      },
      {
        id: makeLocalEventId(state, `post_${goal}_crossroad`),
        source: 'scheduler',
        category: 'family',
        scenarioKey: `post_${goal}_crossroad`,
        motifKey: 'post_family_evening',
        chapterTitle: {
          en: 'Evening Porch · Quiet Reckoning',
          ml: 'വീടിന്റെ വരാന്ത · സന്ധ്യാനേരം',
        },
        location: {
          en: `${town} · Family Courtyard`,
          ml: `${town} · വീട്ടുതൊടി`,
        },
        mood: 'kitchen',
        monthsAdvance: 5,
        involvedCharacters: ['father', 'meera'],
        paragraphs: [
          {
            en: `Monsoon thunder rolls distantly behind the coconut palms. Rajesh sets two glasses of black tea on the parapet—without checking train timetables or scorecards for the first time in years.`,
            ml: `തെങ്ങുകൾക്ക് അപ്പുറത്ത് നിന്ന് മഴയുടെ ഇടിമുഴക്കം കേൾക്കുന്നുണ്ട്. അച്ഛൻ രാജേഷ് രണ്ട് ഗ്ലാസ് കട്ടൻചായ തിണ്ണയിൽ വയ്ക്കുന്നു—വർഷങ്ങൾക്ക് ശേഷം ആദ്യമായാണ് അദ്ദേഹം സ്കോർകാർഡോ ട്രെയിൻ സമയമോ തിരക്കാതെ നിൽക്കുന്നത്.`,
          },
        ],
        choices: [
          {
            id: 'talk_father_calmly',
            label: {
              en: 'Sit with your father and talk about the next year',
              ml: 'അച്ഛനോടൊപ്പം ഇരുന്ന് അടുത്ത വർഷത്തെ കാര്യങ്ങൾ സംസാരിക്കുക',
            },
            subtext: {
              en: 'Acknowledge what both of you carried quietly.',
              ml: 'രണ്ടുപേരും ഉള്ളിലൊതുക്കിയ കാര്യങ്ങൾ തുറന്നുപറയുക.',
            },
            intentType: 'relationship_care',
            riskLevel: 'low',
            targetCharacterId: 'father',
          },
          {
            id: 'plan_finances_post',
            label: {
              en: 'Review savings and expand your independent work',
              ml: 'സമ്പാദ്യം പരിശോധിച്ച് സ്വന്തം സംരംഭം വിപുലീകരിക്കുക',
              },
            subtext: {
              en: 'Build long-term security beyond match fees.',
              ml: 'മാച്ച് ഫീസിനപ്പുറമുള്ള സാമ്പത്തിക സുരക്ഷ ഉറപ്പാക്കുക.',
            },
            intentType: 'work_finances',
            riskLevel: 'moderate',
          },
        ],
      }
    );
  }

  if (state.injuryStatus.active && state.injuryStatus.recoveryWeeksRemaining > 0) {
    pool.push({
      id: makeLocalEventId(state, 'rehab_meera_clinic'),
      source: 'scheduler',
      category: 'injury_recovery',
      scenarioKey: 'rehab_meera_clinic',
      motifKey: 'physio_band',
      chapterTitle: {
        en: 'Rehab Room · Slow Clocks',
        ml: 'ഫിസിയോ മുറി · ക്ഷമയുടെ ആഴ്ചകൾ',
      },
      location: {
        en: `${town} Sports Clinic`,
        ml: `${town} സ്പോർട്സ് ക്ലിനിക്`,
      },
      mood: 'quiet',
      monthsAdvance: 2,
      involvedCharacters: ['meera', 'kulkarni'],
      paragraphs: [
        {
          en: `Meera wraps an ice band around the strained joint while watching you eye the outdoor turf through the blinds. Selection trials are three weeks away, and your teammates' practice shadows stretch across the grass.`,
          ml: `ജനാലയ്ക്ക് പുറത്തെ മൈതാനത്തേക്ക് നോക്കുന്ന നിന്നെ ശ്രദ്ധിച്ചുകൊണ്ട് മീര വേദനയുള്ള ഭാഗത്ത് ഐസ് ബാൻഡ് കെട്ടുന്നു. ട്രയൽസിന് മൂന്നാഴ്ച മാത്രമേയുള്ളൂ; സഹതാരങ്ങൾ നെറ്റ്സിൽ പന്ത് അടിക്കുന്ന ശബ്ദം അകത്തുനിന്ന് കേൾക്കാം.`,
        },
      ],
      choices: [
        {
          id: 'follow_rehab_strictly',
          label: {
            en: 'Trust Meera’s recovery chart and delay batting',
            ml: 'മീരയുടെ നിർദ്ദേശം അനുസരിച്ച് പൂർണ്ണമായി വിശ്രമമെടുക്കുക',
          },
          subtext: {
            en: 'Give the tissue two full quiet months to mend.',
            ml: 'പരിക്ക് പൂർണ്ണമായി മാറാൻ ആവശ്യമായ സമയം നൽകുക.',
          },
          intentType: 'rest_recover',
          riskLevel: 'low',
          targetCharacterId: 'meera',
        },
        {
          id: 'light_shadow_work',
          label: {
            en: 'Do seated shadow drills & study match footage',
            ml: 'ഭാരമില്ലാത്ത വ്യായാമങ്ങളും വീഡിയോ അനാലിസിസും മാത്രം ചെയ്യുക',
          },
          subtext: {
            en: 'Keep cricket instincts sharp without risking relapse.',
            ml: 'പരിക്ക് കൂട്ടാതെ കളിയോടുള്ള ഏകാഗ്രത നിലനിർത്തുക.',
          },
          intentType: 'study_academics',
          riskLevel: 'low',
        },
        {
          id: 'rush_back_nets',
          label: {
            en: 'Strap it tight and return to full-pace nets early',
            ml: 'ബാൻഡേജ് മുറുക്കി കെട്ടി നേരത്തെ തന്നെ നെറ്റ്സിൽ ഇറങ്ങുക',
          },
          subtext: {
            en: 'Risk long-term damage to avoid losing your spot.',
            ml: 'സ്ഥാനം നഷ്ടപ്പെടാതിരിക്കാൻ വലിയ റിസ്ക് എടുക്കുക.',
          },
          intentType: 'bold_ambition',
          riskLevel: 'high',
          targetCharacterId: 'kulkarni',
        },
      ],
    });
  }

  if (recentDropped && !state.retired) {
    pool.push({
      id: makeLocalEventId(state, 'dropped_comeback_grind'),
      source: 'scheduler',
      category: 'setback',
      scenarioKey: 'dropped_comeback_grind',
      motifKey: 'squad_omission_morning',
      chapterTitle: {
        en: 'Off the Squad List · Second Wind',
        ml: 'സ്ക്വാഡിൽ നിന്നൊഴിവായ പ്രഭാതം',
      },
      location: {
        en: `${town} Municipal Nets`,
        ml: `${town} മുനിസിപ്പൽ നെറ്റ്സ്`,
      },
      mood: 'monsoon',
      monthsAdvance: 3,
      involvedCharacters: ['kulkarni', 'vikram'],
      paragraphs: [
        {
          en: `Your name wasn’t on the morning travel list, and the whatsapp group went quiet before 8 a.m. Coach Kulkarni refuses to let you stew at home—he points toward an empty lane where damp coir matting needs sweeping first.`,
          ml: `രാവിലത്തെ യാത്രാ ലിസ്റ്റിൽ നിന്റെ പേരില്ലായിരുന്നു; എട്ടു മണിക്ക് മുമ്പേ ടീം ഗ്രൂപ്പും നിശബ്ദമായി. വീട്ടിൽ വിഷമിച്ചിരിക്കാൻ കോച്ച് കുൽക്കർണി സമ്മതിച്ചില്ല—നനഞ്ഞ ചകിരിപ്പായ വിരിച്ച ഒഴിഞ്ഞ നെറ്റ്സിലേക്ക് അദ്ദേഹം വിരൽചൂണ്ടുന്നു.`,
        },
      ],
      choices: [
        {
          id: 'rebuild_club_runs',
          label: {
            en: 'Go back to two-day club cricket and pile up quiet runs',
            ml: 'ക്ലബ് ക്രിക്കറ്റിലേക്ക് മടങ്ങി സ്ഥിരതയോടെ റൺസ്/വിക്കറ്റുകൾ നേടുക',
          },
          subtext: {
            en: 'No shortcuts—earn selector trust back inning by inning.',
            ml: 'കുറുക്കുവഴികളില്ല; ഓരോ മത്സരത്തിലൂടെയും വിശ്വാസം തിരിച്ചുപിടിക്കുക.',
          },
          intentType: 'train_cricket',
          riskLevel: 'low',
          targetCharacterId: 'kulkarni',
        },
        {
          id: 'fix_flaw_video',
          label: {
            en: 'Record your alignment and spend hours correcting balance',
            ml: 'വീഡിയോ കണ്ട് സാങ്കേതിക പിഴവുകൾ മണിക്കൂറുകളോളം തിരുത്തുക',
          },
          subtext: {
            en: 'Address the exact weakness that cost your spot.',
            ml: 'സ്ഥാനം നഷ്ടപ്പെടാൻ കാരണമായ പിഴവ് പരിഹരിക്കുക.',
          },
          intentType: 'accept_setback',
          riskLevel: 'low',
        },
        {
          id: 'confront_selectors',
          label: {
            en: 'Question the selection committee publicly in local press',
            ml: 'പ്രാദേശിക മാധ്യമങ്ങളിൽ സെലക്ഷനെതിരെ തുറന്നടിക്കുക',
          },
          subtext: {
            en: 'Feels satisfying for an hour; usually closes dressing-room doors.',
            ml: 'ആദ്യം ആശ്വാസം തോന്നുമെങ്കിലും ഭാവി അവസരങ്ങൾ അടയാൻ സാധ്യതയുണ്ട്.',
          },
          intentType: 'bold_ambition',
          riskLevel: 'high',
        },
      ],
    });
  }

  if (!state.retired && !state.injuryStatus.active) {
    pool.push(
      {
        id: makeLocalEventId(state, 'monsoon_technique_session'),
        source: 'scheduler',
        category: 'training',
        scenarioKey: 'monsoon_technique_session',
        motifKey: 'wet_ball_session',
        chapterTitle: {
          en: 'Before the Sun · Wet-Ball Drill',
          ml: 'പുലർച്ചെ മഴനനഞ്ഞ പിച്ച്',
        },
        location: {
          en: `${town} Red-Earth Ground`,
          ml: `${town} റെഡ്-എർത്ത് മൈതാനം`,
        },
        mood: 'dawn',
        monthsAdvance: 3,
        involvedCharacters: ['kulkarni', 'rohan'],
        paragraphs: [
          {
            en: `Overhead clouds hang low over ${town}. ${name}, wearing damp canvas shoes, faces twenty minutes of half-volley and back-of-a-length drills with weighted balls while Rohan feeds the chute.`,
            ml: `${town}-ന് മുകളിൽ മഴക്കാറുകൾ മൂടിക്കിടക്കുന്നു. നനഞ്ഞ ക്യാൻവാസ് ഷൂസുമിട്ട് ${name} പ്രാക്ടീസിന് ഇറങ്ങുന്നു. രോഹൻ എറിഞ്ഞുകൊടുക്കുന്ന പന്തുകളിൽ ഇരുപത് മിനിറ്റ് തുടർച്ചയായ ഡ്രില്ലുകളാണ് മുന്നിൽ.`,
          },
        ],
        choices: [
          {
            id: 'extra_balance_drill',
            label: {
              en: 'Focus strictly on footwork & late decision-making',
              ml: 'ഫുട്‌വർക്കിലും ഷോട്ട് തിരഞ്ഞെടുപ്പിലും ശ്രദ്ധ കേന്ദ്രീകരിക്കുക',
            },
            subtext: {
              en: 'Build lasting technique even if legs ache tomorrow.',
              ml: 'ക്ഷീണം കൂടിയാലും സാങ്കേതിക മികവ് മെച്ചപ്പെടുത്തുക.',
            },
            intentType: 'train_cricket',
            riskLevel: 'moderate',
            targetCharacterId: 'kulkarni',
          },
          {
            id: 'stop_before_strain',
            label: {
              en: 'Finish crisp 35-minute block and stretch with Meera',
              ml: 'കൃത്യസമയത്ത് നിർത്തി സ്ട്രെച്ചിംഗും വിശ്രമവും ഉറപ്പാക്കുക',
            },
            subtext: {
              en: 'Keep fatigue low ahead of the weekend fixture.',
              ml: 'വാരാന്ത്യ മത്സരത്തിന് മുമ്പ് ശരീരം തളരാതെ നോക്കുക.',
            },
            intentType: 'rest_recover',
            riskLevel: 'low',
            targetCharacterId: 'meera',
          },
          {
            id: 'help_teammate_gear',
            label: {
              en: 'Share your spare grips and work on Rohan’s run-up',
              ml: 'രോഹന്റെ റൺ-അപ്പ് ശരിയാക്കാൻ ഒപ്പം നിൽക്കുക',
            },
            subtext: {
              en: 'Look beyond your own scorecard for once.',
              ml: 'സ്വന്തം പ്രകടനത്തിനപ്പുറം കൂട്ടുകാരനെ സഹായിക്കുക.',
            },
            intentType: 'relationship_care',
            riskLevel: 'low',
            targetCharacterId: 'rohan',
          },
        ],
      },
      {
        id: makeLocalEventId(state, 'league_fixture_weekend'),
        source: 'scheduler',
        category: 'match_trial',
        scenarioKey: 'league_fixture_weekend',
        motifKey: 'match_selector_sideline',
        chapterTitle: {
          en: `${tier} · Competitive Weekend Fixture`,
          ml: `${tier} · നിർണ്ണായക വാരാന്ത്യ മത്സരം`,
        },
        location: {
          en: `${town} Turf Pavilion`,
          ml: `${town} ടർഫ് പവലിയൻ`,
        },
        mood: state.stats.selectionTier === 'International Cap' ? 'stadium' : 'match',
        monthsAdvance: 4,
        involvedCharacters: ['vikram', 'kulkarni'],
        paragraphs: [
          {
            en: `A damp morning pitch greets ${state.stats.teamName}. Word travels along the dressing-room bench that an observer from the selection panel stopped by to watch the middle session.`,
            ml: `${state.stats.teamName} ടീമിനെ കാത്തിരിക്കുന്നത് അൽപ്പം ഈർപ്പമുള്ള പിച്ചാണ്. ഉച്ചയ്ക്ക് മുമ്പുള്ള സെഷൻ കാണാൻ സെലക്ഷൻ പാനലിലെ ഒരംഗം ഗാലറിയിൽ എത്തിയിട്ടുണ്ടെന്ന് ഡ്രസ്സിംഗ് റൂമിൽ സംസാരമുണ്ട്.`,
          },
        ],
        choices: [
          {
            id: 'play_measured_knock',
            label: {
              en: 'Anchor your side with disciplined, patient cricket',
              ml: 'ക്ഷമയോടെയും അച്ചടക്കത്തോടെയും ടീമിനായി ഇന്നിംഗ്സ് കരുപ്പിടിപ്പിക്കുക',
            },
            subtext: {
              en: 'Trust temperament and preparation under pressure.',
              ml: 'സമ്മർദ്ദത്തിൽ ടെക്നിക്കും മനഃസ്ഥിരതയും തെളിയിക്കുക.',
            },
            intentType: 'play_match',
            riskLevel: 'moderate',
          },
          {
            id: 'counter_attack_match',
            label: {
              en: 'Take the initiative early against the new ball',
              ml: 'തുടക്കം മുതലേ ബൗളർമാർക്കെതിരെ ആക്രമിച്ചു കളിക്കുക',
            },
            subtext: {
              en: 'High impact if your timing holds; unforgiving if tired.',
              ml: 'ടൈമിംഗ് ശരിയായാൽ വലിയ ഇംപാക്ട്; അല്ലെങ്കിൽ തിരിച്ചടി.',
            },
            intentType: 'bold_ambition',
            riskLevel: 'high',
          },
        ],
      },
      {
        id: makeLocalEventId(state, 'household_finances_evening'),
        source: 'scheduler',
        category: 'finances',
        scenarioKey: 'household_finances_evening',
        motifKey: 'kitchen_ledger',
        chapterTitle: {
          en: 'Dining Table · Numbers & Priorities',
          ml: 'അത്താഴമേശ · കണക്കുകളും മുൻഗണനകളും',
        },
        location: {
          en: `${town} Home Kitchen`,
          ml: `${town} വീട്ടിലെ അടുക്കള`,
        },
        mood: 'kitchen',
        monthsAdvance: 3,
        involvedCharacters: ['father', 'mother'],
        paragraphs: [
          {
            en: `Sunita quietly sets an electricity bill beside a cracked willow bat that needs re-gripping and fresh toe-binding. Between travel expenses and coaching fees, money stretches thin this month.`,
            ml: `അമ്മ സുനിത നിശബ്ദമായി കറന്റ് ബില്ലിന് അരികിൽ പൊട്ടിയ ബാറ്റ് വയ്ക്കുന്നു. യാത്രാച്ചെലവും കിറ്റ് റിപ്പയറും കാരണം ഈ മാസം കൈയിലെ പണം തികയാത്ത അവസ്ഥയാണ്.`,
          },
        ],
        choices: [
          {
            id: 'weekend_coaching_gig',
            label: {
              en: 'Coach junior school kids on Sundays for ₹2,200',
              ml: 'ഞായറാഴ്ചകളിൽ ജൂനിയർ കുട്ടികൾക്ക് കോച്ചിംഗ് നൽകി വരുമാനം കണ്ടെത്തുക',
            },
            subtext: {
              en: 'Relieves home pressure cleanly, though it costs rest.',
              ml: 'വീട്ടിലെ സാമ്പത്തിക ഭാരം കുറയും, പക്ഷേ വിശ്രമം കുറയും.',
            },
            intentType: 'work_finances',
            riskLevel: 'low',
            targetCharacterId: 'father',
          },
          {
            id: 'borrow_kit_save_money',
            label: {
              en: 'Tape the old bat for one more month and hand savings to Mother',
              ml: 'പഴയ ബാറ്റ് തന്നെ ടേപ്പ് ചുറ്റി ഉപയോഗിച്ച് പണം അമ്മയ്ക്ക് നൽകുക',
            },
            subtext: {
              en: 'Pride waits; household bills come first.',
              ml: 'പുതിയ സാധനങ്ങൾ വേണ്ട; വീട്ടിലെ ആവശ്യങ്ങൾക്കാണ് മുൻഗണന.',
            },
            intentType: 'relationship_care',
            riskLevel: 'low',
            targetCharacterId: 'mother',
          },
        ],
      },
      {
        id: makeLocalEventId(state, 'rohan_life_crossroads'),
        source: 'scheduler',
        category: 'relationship',
        scenarioKey: 'rohan_life_crossroads',
        motifKey: 'station_platform_talk',
        chapterTitle: {
          en: 'Platform Bench · Parallel Lives',
          ml: 'റെയിൽവേ പ്ലാറ്റ്‌ഫോം · മാറുന്ന വഴികൾ',
        },
        location: {
          en: `${town} Junction · Dusk`,
          ml: `${town} റെയിൽവേ സ്റ്റേഷൻ · സന്ധ്യ`,
        },
        mood: 'quiet',
        monthsAdvance: 4,
        involvedCharacters: ['rohan', 'meera'],
        paragraphs: [
          {
            en: `Rohan arrives straight from an afternoon office interview in a starched shirt you barely recognize. "Not all of us get ten more seasons to wait on selectors," he says without bitterness as a goods train rumbles past.`,
            ml: `ഇന്റർവ്യൂ കഴിഞ്ഞ് ഇസ്തിരിയിട്ട ഷർട്ടിൽ വരുന്ന രോഹനെ കണ്ടപ്പോൾ ആദ്യം തിരിച്ചറിയാൻ പോലും പ്രയാസമായിരുന്നു. "എല്ലാവർക്കും സെലക്ടർമാരെ കാത്തിരിക്കാൻ പത്തു സീസണുകളൊന്നും കിട്ടില്ലെടാ," ഒരു ഗുഡ്സ് ട്രെയിൻ കടന്നുപോകുന്നതിനിടെ അവൻ ശാന്തമായി പറയുന്നു.`,
          },
        ],
        choices: [
          {
            id: 'celebrate_rohan_honestly',
            label: {
              en: 'Listen without guilt-tripping him and wish him well',
              ml: 'അവന്റെ തീരുമാനത്തെ പൂർണ്ണ മനസ്സോടെ പിന്തുണയ്ക്കുക',
            },
            subtext: {
              en: 'Real friendship survives different ambitions.',
              ml: 'വ്യത്യസ്ത വഴികൾ തിരഞ്ഞെടുത്താലും സൗഹൃദം നിലനിൽക്കും.',
            },
            intentType: 'relationship_care',
            riskLevel: 'low',
            targetCharacterId: 'rohan',
          },
          {
            id: 'convince_one_more_season',
            label: {
              en: 'Ask him to stay for one last club season together',
              ml: 'ഒരു സീസൺ കൂടി ഒപ്പം കളിക്കാൻ അവനോട് അഭ്യർത്ഥിക്കുക',
            },
            subtext: {
              en: 'Honest plea—he may say no.',
              ml: 'ഹൃദയം തുറന്ന് ചോദിക്കാം; അവന്റെ തീരുമാനം എന്തും ആകാം.',
            },
            intentType: 'accept_setback',
            riskLevel: 'moderate',
            targetCharacterId: 'rohan',
          },
        ],
      }
    );

    if (state.age <= 21) {
      pool.push({
        id: makeLocalEventId(state, 'exam_timetable_pressure'),
        source: 'scheduler',
        category: 'academics',
        scenarioKey: 'exam_timetable_pressure',
        motifKey: 'study_desk_lamp',
        chapterTitle: {
          en: 'Exam Hall & Attendance Ledger',
          ml: 'പരീക്ഷാ ഹാളും അറ്റൻഡൻസ് രജിസ്റ്ററും',
        },
        location: {
          en: `${town} College Corridor`,
          ml: `${town} കോളേജ് വരാന്ത`,
        },
        mood: 'kitchen',
        monthsAdvance: 3,
        involvedCharacters: ['father'],
        paragraphs: [
          {
            en: `Internal assessments clash directly with an outstation camp. The principal warns you once politely: sports quota softens attendance rules, not blank answer sheets.`,
            ml: `ഇന്റേണൽ പരീക്ഷകളും ഔട്ട്സ്റ്റേഷൻ ക്യാമ്പും ഒരേ ആഴ്ചയിലാണ് വരുന്നത്. പ്രിൻസിപ്പൽ വ്യക്തമായി പറഞ്ഞു: സ്പോർട്സ് ക്വാട്ട ഹാജരിൽ ഇളവ് നൽകും, പക്ഷേ പരീക്ഷ എഴുതാതിരുന്നാൽ ജയിക്കില്ല.`,
          },
        ],
        choices: [
          {
            id: 'study_late_nights',
            label: {
              en: 'Cut evening outings and clear the papers cleanly',
              ml: 'രാത്രി വൈകിയിരുന്ന് പഠിച്ച് പരീക്ഷകൾ നന്നായി എഴുതുക',
            },
            subtext: {
              en: 'Keeps academic safety net intact and reassures Rajesh.',
              ml: 'പഠനം സുരക്ഷിതമാക്കും; അച്ഛനും സമാധാനമാകും.',
            },
            intentType: 'study_academics',
            riskLevel: 'low',
            targetCharacterId: 'father',
          },
          {
            id: 'prioritize_camp_bare_pass',
            label: {
              en: 'Commit to the camp and scrape through with minimum revision',
              ml: 'ക്യാമ്പിന് മുൻഗണന നൽകി അത്യാവശ്യം മാത്രം പഠിക്കുക',
            },
            subtext: {
              en: 'Sharpens cricket edge; risks grades slipping.',
              ml: 'ക്രിക്കറ്റിൽ മികവ് കൂടും; മാർക്ക് കുറയാൻ സാധ്യതയുണ്ട്.',
            },
            intentType: 'train_cricket',
            riskLevel: 'moderate',
          },
        ],
      });
    }
  }

  return pool;
}

export function generateDeterministicNextEvent(state: GameState): DynamicLifeEvent {
  const suggestedCategory: EventCategory = suggestNextCategoryForSummary(state);
  const pool = buildLocalTemplatePool(state);
  const recentScenarios = new Set(state.careerMemory.recentScenarios);

  const exactMatch = pool.find(
    (e) => e.category === suggestedCategory && !recentScenarios.has(e.scenarioKey)
  );
  if (exactMatch) return exactMatch;

  const nonRecent = pool.find((e) => !recentScenarios.has(e.scenarioKey));
  if (nonRecent) return nonRecent;

  // Deterministic rotation if all scenarios have appeared once
  const idx = state.stateVersion % pool.length;
  const fallback = pool[idx];
  return {
    ...fallback,
    id: `${fallback.id}_rot_${state.stateVersion}`,
  };
}
