import { useRouter } from "@tanstack/react-router";

import { getLocale, locales, localizeUrl, setLocale } from "@/shared/i18n/routing";

import { languageOptionVariants } from "./language-switcher.variants";

type TLocale = (typeof locales)[number];

type TLocaleMeta = {
  /** Short visible code shown in the toggle (e.g. "EN"). */
  code: string;
  /** Full accessible name exposed to screen readers (e.g. "English"). */
  name: string;
};

/**
 * Visible + accessible metadata per locale. Kept outside the component so the
 * reference is stable across renders. `Record<TLocale, ...>` forces us to add
 * an entry whenever a new locale is compiled into paraglide.
 */
const LOCALE_META: Record<TLocale, TLocaleMeta> = {
  en: { code: "EN", name: "English" },
  "pt-BR": { code: "PT", name: "Português (BR)" },
};

export const LanguageSwitcher = () => {
  const router = useRouter();
  const currentLocale = getLocale();

  const handleSelect = (locale: TLocale) => {
    if (locale === currentLocale) {
      return;
    }

    // NOTE: switch locale without paraglide's default full-page reload, then navigate client-side so the UI doesn't flash.
    const localizedUrl = localizeUrl(window.location.href, { locale });
    setLocale(locale, { reload: false });

    void router.navigate({ href: localizedUrl.href, replace: true });
  };

  return (
    <div className="inline-flex items-center gap-0.5 rounded-md border border-border bg-muted/50 p-0.5">
      {locales.map((locale) => (
        <LanguageOption isActive={locale === currentLocale} key={locale} locale={locale} onSelect={handleSelect} />
      ))}
    </div>
  );
};

type TLanguageOptionProps = {
  locale: TLocale;
  isActive: boolean;
  onSelect: (locale: TLocale) => void;
};

const LanguageOption = ({ locale, isActive, onSelect }: TLanguageOptionProps) => {
  const meta = LOCALE_META[locale];

  return (
    <button
      aria-label={meta.name}
      aria-pressed={isActive}
      className={languageOptionVariants({ active: isActive })}
      onClick={() => {
        onSelect(locale);
      }}
      type="button"
    >
      {meta.code}
    </button>
  );
};
