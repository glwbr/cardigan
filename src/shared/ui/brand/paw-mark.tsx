import type React from "react";

import { cn } from "@/shared/lib/cn";

type TPawMarkProps = React.SVGProps<SVGSVGElement>;

/**
 * Minimal paw glyph used as the app logo. Uses `currentColor` so the brand
 * color comes from the surrounding text class (e.g. `text-primary`).
 */
export const PawMark = ({ className, ...props }: TPawMarkProps) => (
  <svg
    aria-hidden="true"
    className={cn("h-6 w-6", className)}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <ellipse cx="6" cy="9" rx="2" ry="2.6" />
    <ellipse cx="10.5" cy="5.5" rx="2" ry="2.6" />
    <ellipse cx="13.5" cy="5.5" rx="2" ry="2.6" />
    <ellipse cx="18" cy="9" rx="2" ry="2.6" />
    <path d="M12 10.5c-3.2 0-6 2.8-6 5.6 0 1.9 1.4 3.4 3.3 3.4 1.1 0 1.8-.5 2.7-.5s1.6.5 2.7.5c1.9 0 3.3-1.5 3.3-3.4 0-2.8-2.8-5.6-6-5.6Z" />
  </svg>
);
