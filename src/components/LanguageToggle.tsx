import { Language } from '../engine/types';

interface LanguageToggleProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center rounded-lg border border-[#2A394D] bg-[#0F1722] p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
          lang === 'en'
            ? 'bg-[#1D2B3B] text-[#D6B46E]'
            : 'text-[#8FA0B3] hover:text-[#E8ECF2]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('ml')}
        aria-pressed={lang === 'ml'}
        className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
          lang === 'ml'
            ? 'bg-[#1D2B3B] text-[#D6B46E]'
            : 'text-[#8FA0B3] hover:text-[#E8ECF2]'
        }`}
      >
        മലയാളം
      </button>
    </div>
  );
}
