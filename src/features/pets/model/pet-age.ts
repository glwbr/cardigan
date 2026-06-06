import { differenceInMonths, differenceInYears, parseISO } from "date-fns";

/**
 * Returns a rough human age like "6 yrs", "8 mo". Kept locale-neutral on
 * purpose: units are short English because they live inside a compact badge;
 * switch to i18n-formatted output if we ever surface this prominently.
 */
export const getPetAge = (birthDate: string, now: Date = new Date()): string => {
  const date = parseISO(birthDate);
  const years = differenceInYears(now, date);
  if (years >= 1) {
    return `${years} ${years === 1 ? "yr" : "yrs"}`;
  }
  const months = Math.max(0, differenceInMonths(now, date));
  return `${months} mo`;
};
