import { useState } from 'react';
import { X } from 'lucide-react';
import { POST_RETIREMENT_GOALS, UI_STRINGS, t } from '../engine/localization';
import { Language, PostRetirementGoal } from '../engine/types';

interface PostRetirementModalProps {
  lang: Language;
  currentGoal: PostRetirementGoal | null;
  alreadyRetired: boolean;
  onConfirmGoal: (goal: PostRetirementGoal) => void;
  onClose: () => void;
}

const GOAL_KEYS: PostRetirementGoal[] = [
  'Coaching',
  'CricketAdministration',
  'Commentary',
  'Business',
  'FamilyLife',
  'Mentoring',
  'PersonalInterests',
];

export function PostRetirementModal({
  lang,
  currentGoal,
  alreadyRetired,
  onConfirmGoal,
  onClose,
}: PostRetirementModalProps) {
  const [selectedGoal, setSelectedGoal] = useState<PostRetirementGoal>(
    currentGoal ?? 'Coaching'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B11]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="retire-modal-title"
    >
      <div className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#233041] bg-[#121B26] p-6 text-[#E8ECF2] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#233041] pb-4">
          <div>
            <h2 id="retire-modal-title" className="font-display text-2xl font-semibold">
              {alreadyRetired
                ? t(UI_STRINGS.changeLifeGoal, lang)
                : t(UI_STRINGS.retireModalTitle, lang)}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C2]">
              {t(UI_STRINGS.retireModalSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_STRINGS.close, lang)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#A9B4C2] hover:bg-[#1A2533] hover:text-[#E8ECF2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {GOAL_KEYS.map((goalKey) => {
            const meta = POST_RETIREMENT_GOALS[goalKey];
            const active = selectedGoal === goalKey;
            return (
              <button
                key={goalKey}
                type="button"
                onClick={() => setSelectedGoal(goalKey)}
                aria-pressed={active}
                className={`flex w-full flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#C9A45C] bg-[#182331]'
                    : 'border-[#233041] bg-[#0F1722] hover:border-[#3A4E68]'
                }`}
              >
                <span className="text-sm font-semibold text-[#F3F5F8]">
                  {t(meta.title, lang)}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-[#A9B4C2]">
                  {t(meta.summary, lang)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#233041] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg border border-[#324357] bg-[#0F1722] px-4 py-2 text-sm font-medium text-[#CBD4DF] hover:bg-[#182331]"
          >
            {t(UI_STRINGS.close, lang)}
          </button>
          <button
            type="button"
            onClick={() => onConfirmGoal(selectedGoal)}
            className="min-h-[44px] rounded-lg bg-[#2F6F4E] px-5 py-2 text-sm font-semibold text-[#F4F7F5] hover:bg-[#265A40]"
          >
            {t(UI_STRINGS.confirmLifeGoal, lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
