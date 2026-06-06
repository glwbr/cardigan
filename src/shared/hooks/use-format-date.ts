import { format, formatDistance, formatRelative } from "date-fns";
import React from "react";

import { getLocale } from "@/shared/i18n/routing";
import { getDateFnsLocale } from "@/shared/lib/date-fns-locale";

/**
 * Reactive date formatting hook.
 * Returns formatting functions bound to the current Paraglide locale.
 * Re-renders automatically on navigation (which is how locale changes occur
 * with URL-based locale routing).
 */
export const useFormatDate = () => {
  const locale = getDateFnsLocale(getLocale());

  return React.useMemo(
    () => ({
      formatDate: (date: Date | number, pattern = "PP") => format(date, pattern, { locale }),

      formatDateTime: (date: Date | number, pattern = "PPpp") => format(date, pattern, { locale }),

      formatDateDistance: (date: Date | number, baseDate: Date | number = new Date()) =>
        formatDistance(date, baseDate, { locale, addSuffix: true }),

      formatDateRelative: (date: Date | number, baseDate: Date | number = new Date()) =>
        formatRelative(date, baseDate, { locale }),
    }),
    [locale],
  );
};
