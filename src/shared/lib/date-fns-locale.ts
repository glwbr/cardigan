import type { Locale } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { ptBR } from "date-fns/locale/pt-BR";

const localeMap: Record<string, Locale> = {
  en: enUS,
  "pt-BR": ptBR,
};

export const getDateFnsLocale = (language: string): Locale => {
  return localeMap[language] ?? enUS;
};
