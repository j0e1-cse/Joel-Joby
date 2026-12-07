import { clamp } from './attributes';
import { FamilyBackground, LocalizedText, Relationship, StateEffect } from './types';

export function getInitialRelationships(
  background: FamilyBackground
): Record<Relationship['id'], Relationship> {
  return {
    father: {
      id: 'father',
      name: { en: 'Rajesh', ml: 'രാജേഷ്' },
      relation: { en: 'Father', ml: 'അച്ഛൻ' },
      closeness: background === 'CricketLegacy' ? 42 : 34,
      trust: background === 'AcademicFamily' ? 38 : 44,
      statusLine:
        background === 'WorkingClass'
          ? {
              en: 'Pulling double shifts at the workshop to keep household bills square.',
              ml: 'വീട്ടിലെ ചെലവുകൾ മുടങ്ങാതിരിക്കാൻ വർക്ക്ഷോപ്പിൽ അധികസമയം ജോലി ചെയ്യുന്നു.',
            }
          : background === 'AcademicFamily'
            ? {
                en: 'Checking accounts every evening; believes steady degrees protect a family.',
                ml: 'എല്ലാ വൈകുന്നേരവും കണക്കുകൾ നോക്കും; നല്ലൊരു ജോലിയും പഠനവുമാണ് സുരക്ഷിതമെന്ന് വിശ്വസിക്കുന്നു.',
              }
            : {
                en: 'Carries quiet memories of an older brother who almost made it.',
                ml: 'വലിയ നിലയിലെത്താതെ പോയ ജ്യേഷ്ഠന്റെ ഓർമ്മകൾ മനസ്സിൽ സൂക്ഷിക്കുന്നു.',
              },
    },
    mother: {
      id: 'mother',
      name: { en: 'Sunita', ml: 'സുനിത' },
      relation: { en: 'Mother', ml: 'അമ്മ' },
      closeness: 58,
      trust: 54,
      statusLine: {
        en: 'Keeps the household running quietly; never misses an early alarm.',
        ml: 'വീട്ടിലെ കാര്യങ്ങളെല്ലാം നിശബ്ദമായി നോക്കും; രാവിലെത്തെ അലാറം ഒരിക്കലും തെറ്റിക്കില്ല.',
      },
    },
    rohan: {
      id: 'rohan',
      name: { en: 'Rohan Verma', ml: 'രോഹൻ വർമ്മ' },
      relation: { en: 'Childhood Friend', ml: 'കളിക്കൂട്ടുകാരൻ' },
      closeness: 65,
      trust: 62,
      statusLine: {
        en: 'Opens the club nets beside you before first-period school bells.',
        ml: 'സ്കൂൾ ബെല്ലടിക്കുന്നതിന് മുമ്പേ നിനക്കൊപ്പം മൈതാനത്ത് നെറ്റ് പ്രാക്ടീസിന് എത്തും.',
      },
    },
    kulkarni: {
      id: 'kulkarni',
      name: { en: 'Coach Kulkarni', ml: 'കോച്ച് കുൽക്കർണി' },
      relation: { en: 'Maidan Coach', ml: 'മൈതാന കോച്ച്' },
      closeness: 40,
      trust: 45,
      statusLine: {
        en: 'Coaches forty kids at dawn for chalk dust and bus fare.',
        ml: 'ബസ് കൂലി മാത്രം വാങ്ങി പുലർച്ചെ നാൽപ്പത് കുട്ടികളെ പരിശീലിപ്പിക്കുന്നു.',
      },
    },
    meera: {
      id: 'meera',
      name: { en: 'Meera Nair', ml: 'മീര നായർ' },
      relation: { en: 'Club Physio', ml: 'ക്ലബ് ഫിസിയോ' },
      closeness: 18,
      trust: 25,
      statusLine: {
        en: 'Studying sports physiotherapy while volunteering at local grounds.',
        ml: 'സ്പോർട്സ് ഫിസിയോതെറാപ്പി പഠനത്തിനൊപ്പം പ്രാദേശിക ക്ലബ്ബുകളിൽ സഹായിക്കുന്നു.',
      },
    },
    vikram: {
      id: 'vikram',
      name: { en: 'Vikram Rathore', ml: 'വിക്രം റാത്തോർ' },
      relation: { en: 'Academy Rival', ml: 'അക്കാദമി എതിരാളി' },
      closeness: -10,
      trust: 0,
      statusLine: {
        en: 'Trains at an expensive private turf academy across town.',
        ml: 'നഗരത്തിലെ വലിയൊരു പ്രൈവറ്റ് ടർഫ് അക്കാദമിയിലാണ് പരിശീലനം.',
      },
    },
  };
}

export function applyRelationshipDeltas(
  current: Record<Relationship['id'], Relationship>,
  deltas: StateEffect['relationships']
): Record<Relationship['id'], Relationship> {
  if (!deltas) return current;
  const next = { ...current };

  (Object.keys(deltas) as Relationship['id'][]).forEach((relId) => {
    const delta = deltas[relId];
    if (!delta || !next[relId]) return;
    next[relId] = {
      ...next[relId],
      closeness: clamp(next[relId].closeness + (delta.closeness ?? 0), -100, 100),
      trust: clamp(next[relId].trust + (delta.trust ?? 0), -100, 100),
      statusLine: delta.statusLine ?? next[relId].statusLine,
      drifted: delta.drifted ?? next[relId].drifted,
    };
  });

  return next;
}

export function describeBond(rel: Relationship): LocalizedText {
  if (rel.drifted) return { en: 'Drifted with distance', ml: 'ദൂരം കാരണം അകന്നു' };
  if (rel.closeness >= 65) return { en: 'Deeply close', ml: 'വളരെ അടുപ്പം' };
  if (rel.closeness >= 35) return { en: 'Warm & steady', ml: 'ഊഷ്മളമായ ബന്ധം' };
  if (rel.closeness >= 10) return { en: 'Cordial', ml: 'സൗഹൃദപരം' };
  if (rel.closeness >= -10) return { en: 'Distant', ml: 'അകലം' };
  return { en: 'Strained', ml: 'വഷളായ ബന്ധം' };
}
