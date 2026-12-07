import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { UI_STRINGS, t } from '../engine/localization';
import { validateOriginConfig } from '../engine/narrativeEngine';
import {
  CricketRole,
  FamilyBackground,
  Language,
  LocalizedText,
  OriginConfig,
} from '../engine/types';
import { LanguageToggle } from './LanguageToggle';

interface OriginSetupProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onStartCareer: (origin: OriginConfig) => void;
}

const BACKGROUNDS: {
  id: FamilyBackground;
  title: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    id: 'WorkingClass',
    title: { en: 'Mill-Lane Tenements', ml: 'സാധാരണ തൊഴിലാളി കുടുംബം' },
    subtitle: {
      en: '₹1,800 savings · High fitness & grit',
      ml: '₹1,800 സമ്പാദ്യം · മികച്ച കായികക്ഷമതയും കരുത്തും',
    },
    detail: {
      en: 'Every pair of spikes is a household conversation. You grew up running early mornings with relentless stamina.',
      ml: 'ഒരു ജോഡി ഷൂസ് വാങ്ങണമെങ്കിൽ പോലും വീട്ടിൽ ആലോചിക്കേണ്ടി വരും. കഠിനാധ്വാനത്തിലൂടെ വളർന്ന ബാല്യം.',
    },
  },
  {
    id: 'AcademicFamily',
    title: { en: 'Professor’s Quarters', ml: 'അധ്യാപക കുടുംബം' },
    subtitle: {
      en: '₹5,200 savings · High academics & calm',
      ml: '₹5,200 സമ്പാദ്യം · പഠനമികവും ശാന്തതയും',
    },
    detail: {
      en: 'Books sit neatly beside your kitbag. Your parents expect board marks first—and steady proof before trusting cricket.',
      ml: 'കിറ്റ്ബാഗിനൊപ്പം എന്നും പുസ്തകങ്ങളുമുണ്ട്. പഠനത്തിൽ പിന്നോട്ട് പോകില്ലെന്ന് ഉറപ്പുണ്ടെങ്കിലേ വീട്ടുകാർ ക്രിക്കറ്റിനെ പിന്തുണയ്ക്കൂ.',
    },
  },
  {
    id: 'CricketLegacy',
    title: { en: 'Old Club House', ml: 'ക്രിക്കറ്റ് പാരമ്പര്യമുള്ള വീട്' },
    subtitle: {
      en: '₹3,900 savings · High technique & expectations',
      ml: '₹3,900 സമ്പാദ്യം · മികച്ച ടെക്നിക്കും പ്രതീക്ഷകളും',
    },
    detail: {
      en: 'Your uncle played two First-Class games thirty years ago. Everyone on the maidan already knows your surname.',
      ml: 'മുപ്പത് വർഷം മുമ്പ് അമ്മാവൻ ഫസ്റ്റ്-ക്ലാസ് കളിച്ചിട്ടുണ്ട്. മൈതാനത്ത് എല്ലാവർക്കും നിന്റെ കുടുംബപ്പേര് അറിയാം.',
    },
  },
];

const ROLES: {
  id: CricketRole;
  title: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    id: 'OpeningBatter',
    title: { en: 'Opening Batter', ml: 'ഓപ്പണിംഗ് ബാറ്റർ' },
    detail: {
      en: 'Faces the new ball on damp mornings. Anchored in technique and patience.',
      ml: 'പുതിയ പന്തിനെ നേരിടുന്ന താരം. കൃത്യമായ ടെക്നിക്കും ക്ഷമയുമാണ് കരുത്ത്.',
    },
  },
  {
    id: 'MiddleOrder',
    title: { en: 'Middle-Order Crisis Batter', ml: 'മിഡിൽ-ഓർഡർ ബാറ്റർ' },
    detail: {
      en: 'Walks in at 34 for 3. Combines steady nerves with clean striking.',
      ml: 'ടീം പ്രതിസന്ധിയിലാകുമ്പോൾ ക്രീസിലെത്തുന്നു. ശാന്തതയും കരുത്തുറ്റ ഷോട്ടുകളും.',
    },
  },
  {
    id: 'FastBowler',
    title: { en: 'Pace Bowler', ml: 'പേസ് ബൗളർ' },
    detail: {
      en: 'Lives on rhythm, run-up stamina, and managing shoulder workload.',
      ml: 'വേഗതയും താളവുമാണ് കരുത്ത്. ശരീരത്തിന്റെ ക്ഷീണം ശ്രദ്ധയോടെ നിയന്ത്രിക്കണം.',
    },
  },
  {
    id: 'SpinAllRounder',
    title: { en: 'Spin All-Rounder', ml: 'സ്പിൻ ഓൾറൗണ്ടർ' },
    detail: {
      en: 'Reads the pitch early, bowls patient overs, and bats with guile.',
      ml: 'പിച്ച് വേഗത്തിൽ വായിച്ചെടുക്കുന്നു; ക്ഷമയോടെ പന്തെറിയാനും ബാറ്റ് ചെയ്യാനും കഴിവുണ്ട്.',
    },
  },
];

export function OriginSetup({
  lang,
  onChangeLang,
  onBack,
  onStartCareer,
}: OriginSetupProps) {
  const [name, setName] = useState('');
  const [hometown, setHometown] = useState('Kochi');
  const [background, setBackground] = useState<FamilyBackground>('AcademicFamily');
  const [role, setRole] = useState<CricketRole>('OpeningBatter');
  const [errors, setErrors] = useState<{ name?: string; hometown?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const candidate: OriginConfig = { name, hometown, background, role };
    const validation = validateOriginConfig(candidate);
    if (!validation.valid) {
      setErrors({
        name: validation.nameError,
        hometown: validation.hometownError,
      });
      return;
    }
    setErrors({});
    onStartCareer(candidate);
  };

  return (
    <main className="min-h-screen bg-[#0B121B] px-4 py-8 text-[#E8ECF2] sm:px-8 lg:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#233041] pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#A9B4C2] transition-colors hover:bg-[#162231] hover:text-[#E8ECF2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t(UI_STRINGS.backToTitle, lang)}
          </button>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs font-medium text-[#A9B4C2] sm:inline">
              {t(UI_STRINGS.setupTag, lang)}
            </span>
            <LanguageToggle lang={lang} onChange={onChangeLang} />
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F3F5F8] text-balance sm:text-4xl">
              {t(UI_STRINGS.setupHeading, lang)}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#A9B4C2]">
              {t(UI_STRINGS.setupSub, lang)}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="player-name"
                    className="mb-1.5 block text-sm font-semibold text-[#E8ECF2]"
                  >
                    {t(UI_STRINGS.playerNameLabel, lang)}
                  </label>
                  <input
                    id="player-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={lang === 'ml' ? 'ഉദാ. അർജുൻ മേനോൻ' : 'e.g. Arjun Menon'}
                    className="min-h-[46px] w-full rounded-lg border border-[#2A394D] bg-[#121B26] px-3.5 py-2.5 text-sm text-[#E8ECF2] placeholder:text-[#6E7C8E] focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#E07A7A]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="player-hometown"
                    className="mb-1.5 block text-sm font-semibold text-[#E8ECF2]"
                  >
                    {t(UI_STRINGS.hometownLabel, lang)}
                  </label>
                  <input
                    id="player-hometown"
                    type="text"
                    value={hometown}
                    onChange={(e) => {
                      setHometown(e.target.value);
                      if (errors.hometown)
                        setErrors((prev) => ({ ...prev, hometown: undefined }));
                    }}
                    placeholder={lang === 'ml' ? 'ഉദാ. കൊച്ചി' : 'e.g. Kochi'}
                    className="min-h-[46px] w-full rounded-lg border border-[#2A394D] bg-[#121B26] px-3.5 py-2.5 text-sm text-[#E8ECF2] placeholder:text-[#6E7C8E] focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.hometown && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#E07A7A]">
                      {errors.hometown}
                    </p>
                  )}
                </div>
              </div>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-[#E8ECF2]">
                  {t(UI_STRINGS.householdLegend, lang)}
                </legend>
                <div className="space-y-3">
                  {BACKGROUNDS.map((bg) => {
                    const selected = background === bg.id;
                    return (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => setBackground(bg.id)}
                        aria-pressed={selected}
                        className={`w-full rounded-xl border p-4 text-left transition-colors ${
                          selected
                            ? 'border-[#C9A45C] bg-[#162130]'
                            : 'border-[#233041] bg-[#121B26] hover:border-[#374B63]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-lg font-semibold text-[#E8ECF2]">
                            {t(bg.title, lang)}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#C9A45C]">
                            {t(bg.subtitle, lang)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A9B4C2]">
                          {t(bg.detail, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-[#E8ECF2]">
                  {t(UI_STRINGS.disciplineLegend, lang)}
                </legend>
                <div className="space-y-2.5">
                  {ROLES.map((item) => {
                    const selected = role === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRole(item.id)}
                        aria-pressed={selected}
                        className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#3A7D5C] bg-[#142322]'
                            : 'border-[#233041] bg-[#121B26] hover:border-[#374B63]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#E8ECF2]">
                            {t(item.title, lang)}
                          </span>
                          <span className="text-xs font-medium text-[#52B080]">
                            {selected ? t(UI_STRINGS.selected, lang) : ''}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A9B4C2]">
                          {t(item.detail, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="rounded-xl border border-[#233041] bg-[#121B26] p-5">
                <p className="text-xs leading-relaxed text-[#A9B4C2]">
                  {t(UI_STRINGS.setupNote, lang)}
                </p>
                <button
                  type="submit"
                  className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2F6F4E] px-6 py-3 text-sm font-semibold text-[#F4F7F5] transition-colors hover:bg-[#265A40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
                >
                  {t(UI_STRINGS.stepOntoMaidan, lang)}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
