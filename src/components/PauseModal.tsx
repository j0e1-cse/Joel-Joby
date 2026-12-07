import { X } from 'lucide-react';
import { UI_STRINGS, t } from '../engine/localization';
import { Language } from '../engine/types';
import { LanguageToggle } from './LanguageToggle';

interface PauseModalProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  playerName: string;
  canRetire?: boolean;
  retired?: boolean;
  onOpenRetireModal?: () => void;
  onResume: () => void;
  onRestart: () => void;
  onExitToTitle: () => void;
}

export function PauseModal({
  lang,
  onChangeLang,
  playerName,
  canRetire = false,
  retired = false,
  onOpenRetireModal,
  onResume,
  onRestart,
  onExitToTitle,
}: PauseModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B11]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-[#233041] bg-[#121B26] p-6 text-[#E8ECF2] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#233041] pb-4">
          <div>
            <h2 id="pause-modal-title" className="font-display text-2xl font-semibold">
              {t(UI_STRINGS.pausedTitle, lang)}
            </h2>
            <p className="mt-1 text-xs text-[#A9B4C2]">
              {playerName} · {t(UI_STRINGS.pausedSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onResume}
            aria-label={t(UI_STRINGS.close, lang)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[#A9B4C2] hover:bg-[#1A2533] hover:text-[#E8ECF2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between border-b border-[#233041] pb-4">
          <span className="text-xs font-medium text-[#A9B4C2]">
            {lang === 'ml' ? 'ഭാഷ / Language' : 'Language / ഭാഷ'}
          </span>
          <LanguageToggle lang={lang} onChange={onChangeLang} />
        </div>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="min-h-[46px] w-full rounded-lg bg-[#2F6F4E] px-4 py-2.5 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40]"
          >
            {t(UI_STRINGS.resumeChronicle, lang)}
          </button>
          {(canRetire || retired) && onOpenRetireModal && (
            <button
              type="button"
              onClick={onOpenRetireModal}
              className="min-h-[46px] w-full rounded-lg border border-[#473B23] bg-[#18212E] px-4 py-2.5 text-sm font-medium text-[#D6B46E] transition-colors hover:bg-[#202B3B]"
            >
              {retired
                ? t(UI_STRINGS.changeLifeGoal, lang)
                : t(UI_STRINGS.retireAndSetGoal, lang)}
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="min-h-[46px] w-full rounded-lg border border-[#324357] bg-[#0F1722] px-4 py-2.5 text-sm font-medium text-[#E8ECF2] transition-colors hover:bg-[#182331]"
          >
            {t(UI_STRINGS.startFreshLife, lang)}
          </button>
          <button
            type="button"
            onClick={onExitToTitle}
            className="min-h-[46px] w-full rounded-lg border border-[#233041] bg-transparent px-4 py-2.5 text-sm font-medium text-[#A9B4C2] transition-colors hover:bg-[#182331] hover:text-[#E8ECF2]"
          >
            {t(UI_STRINGS.saveReturnTitle, lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
