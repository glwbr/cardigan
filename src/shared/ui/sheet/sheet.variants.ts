export type TSheetSide = "top" | "right" | "bottom" | "left";

type TBreakpoint = "base" | "sm" | "md" | "lg";

export type TResponsiveSide = TSheetSide | Partial<Record<TBreakpoint, TSheetSide>>;

export const sheetOverlayClasses =
  "fixed inset-0 z-40 bg-overlay data-[state=open]:animate-in data-[state=closed]:animate-out";

export const sheetContentBaseClasses = [
  "fixed z-50 flex flex-col bg-background text-foreground shadow-card focus:outline-none",
  "transition-transform duration-200 ease-out",
].join(" ");

const positionByBreakpoint: Record<TBreakpoint, Record<TSheetSide, string>> = {
  base: {
    top: "top-0 right-0 left-0 inset-y-auto bottom-auto max-h-[90vh] h-auto w-full max-w-none rounded-none border-b data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0 data-[state=closed]:translate-x-0",
    right:
      "top-0 right-0 bottom-0 inset-x-auto left-auto h-full w-full max-w-md max-h-none rounded-none border-l sm:max-w-lg data-[state=closed]:translate-x-full data-[state=open]:translate-x-0 data-[state=closed]:translate-y-0",
    bottom:
      "bottom-0 right-0 left-0 inset-y-auto top-auto max-h-[90vh] h-auto w-full max-w-none rounded-t-2xl border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0 data-[state=closed]:translate-x-0",
    left: "top-0 left-0 bottom-0 inset-x-auto right-auto h-full w-full max-w-md max-h-none rounded-none border-r sm:max-w-lg data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0 data-[state=closed]:translate-y-0",
  },
  sm: {
    top: "sm:top-0 sm:right-0 sm:left-0 sm:inset-y-auto sm:bottom-auto sm:max-h-[90vh] sm:h-auto sm:w-full sm:max-w-none sm:rounded-none sm:border-b sm:data-[state=closed]:-translate-y-full sm:data-[state=open]:translate-y-0 sm:data-[state=closed]:translate-x-0",
    right:
      "sm:top-0 sm:right-0 sm:bottom-0 sm:inset-x-auto sm:left-auto sm:h-full sm:w-full sm:max-w-lg sm:max-h-none sm:rounded-none sm:border-l sm:data-[state=closed]:translate-x-full sm:data-[state=open]:translate-x-0 sm:data-[state=closed]:translate-y-0",
    bottom:
      "sm:bottom-0 sm:right-0 sm:left-0 sm:inset-y-auto sm:top-auto sm:max-h-[90vh] sm:h-auto sm:w-full sm:max-w-none sm:rounded-t-2xl sm:border-t sm:data-[state=closed]:translate-y-full sm:data-[state=open]:translate-y-0 sm:data-[state=closed]:translate-x-0",
    left: "sm:top-0 sm:left-0 sm:bottom-0 sm:inset-x-auto sm:right-auto sm:h-full sm:w-full sm:max-w-lg sm:max-h-none sm:rounded-none sm:border-r sm:data-[state=closed]:-translate-x-full sm:data-[state=open]:translate-x-0 sm:data-[state=closed]:translate-y-0",
  },
  md: {
    top: "md:top-0 md:right-0 md:left-0 md:inset-y-auto md:bottom-auto md:max-h-[90vh] md:h-auto md:w-full md:max-w-none md:rounded-none md:border-b md:data-[state=closed]:-translate-y-full md:data-[state=open]:translate-y-0 md:data-[state=closed]:translate-x-0",
    right:
      "md:top-0 md:right-0 md:bottom-0 md:inset-x-auto md:left-auto md:h-full md:w-full md:max-w-lg md:max-h-none md:rounded-none md:border-l md:data-[state=closed]:translate-x-full md:data-[state=open]:translate-x-0 md:data-[state=closed]:translate-y-0",
    bottom:
      "md:bottom-0 md:right-0 md:left-0 md:inset-y-auto md:top-auto md:max-h-[90vh] md:h-auto md:w-full md:max-w-none md:rounded-t-2xl md:border-t md:data-[state=closed]:translate-y-full md:data-[state=open]:translate-y-0 md:data-[state=closed]:translate-x-0",
    left: "md:top-0 md:left-0 md:bottom-0 md:inset-x-auto md:right-auto md:h-full md:w-full md:max-w-lg md:max-h-none md:rounded-none md:border-r md:data-[state=closed]:-translate-x-full md:data-[state=open]:translate-x-0 md:data-[state=closed]:translate-y-0",
  },
  lg: {
    top: "lg:top-0 lg:right-0 lg:left-0 lg:inset-y-auto lg:bottom-auto lg:max-h-[90vh] lg:h-auto lg:w-full lg:max-w-none lg:rounded-none lg:border-b lg:data-[state=closed]:-translate-y-full lg:data-[state=open]:translate-y-0 lg:data-[state=closed]:translate-x-0",
    right:
      "lg:top-0 lg:right-0 lg:bottom-0 lg:inset-x-auto lg:left-auto lg:h-full lg:w-full lg:max-w-lg lg:max-h-none lg:rounded-none lg:border-l lg:data-[state=closed]:translate-x-full lg:data-[state=open]:translate-x-0 lg:data-[state=closed]:translate-y-0",
    bottom:
      "lg:bottom-0 lg:right-0 lg:left-0 lg:inset-y-auto lg:top-auto lg:max-h-[90vh] lg:h-auto lg:w-full lg:max-w-none lg:rounded-t-2xl lg:border-t lg:data-[state=closed]:translate-y-full lg:data-[state=open]:translate-y-0 lg:data-[state=closed]:translate-x-0",
    left: "lg:top-0 lg:left-0 lg:bottom-0 lg:inset-x-auto lg:right-auto lg:h-full lg:w-full lg:max-w-lg lg:max-h-none lg:rounded-none lg:border-r lg:data-[state=closed]:-translate-x-full lg:data-[state=open]:translate-x-0 lg:data-[state=closed]:translate-y-0",
  },
};

export const resolveSideClasses = (side: TResponsiveSide): string => {
  if (typeof side === "string") {
    return positionByBreakpoint.base[side];
  }

  const breakpoints: ReadonlyArray<TBreakpoint> = ["base", "sm", "md", "lg"];
  return breakpoints
    .map((bp) => {
      const sideAtBp = side[bp];
      return sideAtBp ? positionByBreakpoint[bp][sideAtBp] : "";
    })
    .filter(Boolean)
    .join(" ");
};
