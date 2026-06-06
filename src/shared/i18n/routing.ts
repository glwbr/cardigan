/**
 * Re-exports from the Paraglide generated runtime.
 * This is the single entry point for i18n routing utilities across the app.
 *
 * `deLocalizeUrl` / `localizeUrl` work with URL objects (used by the TanStack Router rewrite).
 * `getLocale` / `setLocale` manage the active locale.
 * `locales` / `baseLocale` expose the compiled locale list from project.inlang/settings.json.
 */
export {
  baseLocale,
  deLocalizeUrl,
  getLocale,
  isLocale,
  locales,
  localizeUrl,
  setLocale,
} from "@/generated/paraglide/runtime.js";
