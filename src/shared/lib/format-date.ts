import { format, formatDistance, formatRelative } from "date-fns";

import { getLocale } from "@/shared/i18n/routing";

import { getDateFnsLocale } from "./date-fns-locale";

/**
 * Formats a date using the current Paraglide locale.
 * Use inside non-React code (utilities, mappers, tests).
 * Inside components prefer the reactive `useFormatDate` hook.
 *
 * @param date    - Date or timestamp to format
 * @param pattern - Unicode date pattern (defaults to `"PP"` → e.g. "Apr 29, 2024")
 */
export const formatDate = (date: Date | number, pattern = "PP"): string => {
  return format(date, pattern, { locale: getDateFnsLocale(getLocale()) });
};

export const formatDateTime = (date: Date | number, pattern = "PPpp"): string => {
  return format(date, pattern, { locale: getDateFnsLocale(getLocale()) });
};

export const formatDateDistance = (date: Date | number, baseDate: Date | number = new Date()): string => {
  return formatDistance(date, baseDate, {
    locale: getDateFnsLocale(getLocale()),
    addSuffix: true,
  });
};

export const formatDateRelative = (date: Date | number, baseDate: Date | number = new Date()): string => {
  return formatRelative(date, baseDate, {
    locale: getDateFnsLocale(getLocale()),
  });
};
