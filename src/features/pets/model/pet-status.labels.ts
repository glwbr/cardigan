import type { VariantProps } from "class-variance-authority";

import * as m from "@/generated/paraglide/messages.js";
import type { badgeVariants } from "@/shared/ui/badge/badge.variants";

import type { TPetStatus } from "./pet-status.enum";

type TBadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

export const PET_STATUS_VARIANT: Record<TPetStatus, TBadgeVariant> = {
  active: "success",
  pending: "warning",
  archived: "outline",
};

export const getPetStatusLabel = (status: TPetStatus): string => {
  switch (status) {
    case "active":
      return m.pets_status_active();
    case "pending":
      return m.pets_status_pending();
    case "archived":
      return m.pets_status_archived();
  }
};
