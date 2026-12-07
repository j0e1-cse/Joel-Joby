import { LocalizedText, TimelineDate } from './types';

const MONTHS: LocalizedText[] = [
  { en: 'January', ml: 'ജനുവരി' },
  { en: 'February', ml: 'ഫെബ്രുവരി' },
  { en: 'March', ml: 'മാർച്ച്' },
  { en: 'April', ml: 'ഏപ്രിൽ' },
  { en: 'May', ml: 'മേയ്' },
  { en: 'June', ml: 'ജൂൺ' },
  { en: 'July', ml: 'ജൂലൈ' },
  { en: 'August', ml: 'ഓഗസ്റ്റ്' },
  { en: 'September', ml: 'സെപ്റ്റംബർ' },
  { en: 'October', ml: 'ഒക്ടോബർ' },
  { en: 'November', ml: 'നവംബർ' },
  { en: 'December', ml: 'ഡിസംബർ' },
];

export const BASE_START_YEAR = 2014;
export const BASE_START_MONTH = 9; // October (0-indexed)
export const BIRTH_YEAR = 2000;

export function getSeasonLabelForMonth(monthIndex: number): LocalizedText {
  const m = ((monthIndex % 12) + 12) % 12;
  if (m === 0 || m === 1) {
    return { en: 'Cool Season Cricket', ml: 'തണുപ്പുകാല ക്രിക്കറ്റ് സീസൺ' };
  }
  if (m === 2 || m === 3) {
    return { en: 'Dry Summer Trials', ml: 'വേനൽക്കാല ട്രയൽസ്' };
  }
  if (m === 4) {
    return { en: 'Pre-Monsoon Heat', ml: 'മഴയ്ക്ക് മുമ്പുള്ള ചൂട്' };
  }
  if (m >= 5 && m <= 7) {
    return { en: 'Southwest Monsoon', ml: 'കാലവർഷക്കാലം' };
  }
  if (m === 8) {
    return { en: 'Late Monsoon Nets', ml: 'മഴ മാറുന്ന മൈതാനം' };
  }
  return { en: 'Post-Monsoon Season', ml: 'തുലാമഴ സീസൺ' };
}

export function createStartTimeline(): TimelineDate {
  return {
    year: BASE_START_YEAR,
    monthIndex: BASE_START_MONTH,
    seasonTag: {
      en: 'October 2014 · Post-Monsoon',
      ml: 'ഒക്ടോബർ 2014 · തുലാമഴക്കാലം',
    },
  };
}

export function advanceTimelineByOffset(
  offsetMonths: number,
  seasonLabel: LocalizedText
): { timeline: TimelineDate; age: number } {
  const totalMonths = BASE_START_YEAR * 12 + BASE_START_MONTH + Math.max(0, offsetMonths);
  const year = Math.floor(totalMonths / 12);
  const monthIndex = totalMonths % 12;
  const age = Math.max(14, year - BIRTH_YEAR);

  return {
    timeline: {
      year,
      monthIndex,
      seasonTag: {
        en: `${MONTHS[monthIndex].en} ${year} · ${seasonLabel.en}`,
        ml: `${MONTHS[monthIndex].ml} ${year} · ${seasonLabel.ml}`,
      },
    },
    age,
  };
}

export function advanceTimelineByMonths(
  current: TimelineDate,
  monthsDelta: number,
  birthYear: number = BIRTH_YEAR,
  customSeasonLabel?: LocalizedText
): { timeline: TimelineDate; age: number; seasonLabel: LocalizedText } {
  const safeDelta = Math.max(1, Math.round(monthsDelta));
  const totalMonths = current.year * 12 + current.monthIndex + safeDelta;
  const year = Math.floor(totalMonths / 12);
  const monthIndex = totalMonths % 12;
  const age = Math.max(14, year - birthYear);
  const seasonLabel = customSeasonLabel ?? getSeasonLabelForMonth(monthIndex);

  return {
    timeline: {
      year,
      monthIndex,
      seasonTag: {
        en: `${MONTHS[monthIndex].en} ${year} · ${seasonLabel.en}`,
        ml: `${MONTHS[monthIndex].ml} ${year} · ${seasonLabel.ml}`,
      },
    },
    age,
    seasonLabel,
  };
}

export function isChronologicalAdvance(prev: TimelineDate, next: TimelineDate): boolean {
  if (next.year > prev.year) return true;
  if (next.year === prev.year && next.monthIndex >= prev.monthIndex) return true;
  return false;
}
