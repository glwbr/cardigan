import * as DialogPrimitive from "@radix-ui/react-dialog";
import type React from "react";

import { cn } from "@/shared/lib/cn";

import {
  type TResponsiveSide,
  resolveSideClasses,
  sheetContentBaseClasses,
  sheetOverlayClasses,
} from "./sheet.variants";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetPortal = DialogPrimitive.Portal;

type TSheetOverlayProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>;

export const SheetOverlay = ({ className, ...props }: TSheetOverlayProps) => (
  <DialogPrimitive.Overlay className={cn(sheetOverlayClasses, className)} {...props} />
);

type TSheetContentProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  side?: TResponsiveSide;
};

export const SheetContent = ({ side = "right", className, children, ...props }: TSheetContentProps) => (
  <SheetPortal>
    <SheetOverlay />
    <DialogPrimitive.Content className={cn(sheetContentBaseClasses, resolveSideClasses(side), className)} {...props}>
      {children}
    </DialogPrimitive.Content>
  </SheetPortal>
);

type TSheetHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export const SheetHeader = ({ className, ...props }: TSheetHeaderProps) => (
  <div className={cn("flex flex-col gap-1 border-b border-border px-6 py-4", className)} {...props} />
);

type TSheetFooterProps = React.HTMLAttributes<HTMLDivElement>;

export const SheetFooter = ({ className, ...props }: TSheetFooterProps) => (
  <div
    className={cn("flex flex-row items-center justify-end gap-2 border-t border-border px-6 py-4", className)}
    {...props}
  />
);

type TSheetBodyProps = React.HTMLAttributes<HTMLDivElement>;

export const SheetBody = ({ className, ...props }: TSheetBodyProps) => (
  <div className={cn("flex-1 overflow-y-auto px-6 py-4", className)} {...props} />
);

type TSheetTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>;

export const SheetTitle = ({ className, ...props }: TSheetTitleProps) => (
  <DialogPrimitive.Title className={cn("text-lg font-semibold text-foreground", className)} {...props} />
);

type TSheetDescriptionProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>;

export const SheetDescription = ({ className, ...props }: TSheetDescriptionProps) => (
  <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />
);
