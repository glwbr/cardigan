/**
 * Extracts a human-readable error string from TanStack Form field errors.
 *
 * Zod v4 validators may produce errors as plain strings or as objects
 * with a `message` property. This helper normalises both shapes into
 * a single comma-separated string suitable for display.
 */
export const getFieldErrors = (errors: ReadonlyArray<string | { message?: string } | undefined>): string => {
  return errors
    .map((e) => (typeof e === "string" ? e : e?.message))
    .filter(Boolean)
    .join(", ");
};
