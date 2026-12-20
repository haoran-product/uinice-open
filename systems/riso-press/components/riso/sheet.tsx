"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Sheet · Riso Press
 * A loose leaf slid in from the edge of the press bed: paper stock, full 2px ink frame,
 * 3px blue plate off register, square cut, 32px sheet margin, ribbon bleeding off the top, Antonio title over a 3px rule.
 * <Sheet><SheetTrigger>Edit</SheetTrigger><SheetContent side="right"><SheetHeader><SheetTitle>Run sheet</SheetTitle></SheetHeader></SheetContent></Sheet>
 */
function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "dr-halftone fixed inset-0 z-50 bg-(--dr-backdrop) duration-(--dr-medium) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "dr-overlay fixed z-50 flex flex-col rounded-none border-2 border-(--dr-rule) duration-(--dr-medium) ease-dr-move outline-none motion-safe:transition-[translate]",
          "data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=left]:w-[min(460px,calc(100%-36px))] data-[side=right]:w-[min(460px,calc(100%-36px))]",
          "data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=bottom]:max-h-[86dvh] data-[side=top]:max-h-[86dvh]",
          "data-[side=right]:data-starting-style:translate-x-full data-[side=right]:data-ending-style:translate-x-full data-[side=left]:data-starting-style:-translate-x-full data-[side=left]:data-ending-style:-translate-x-full data-[side=top]:data-starting-style:-translate-y-full data-[side=top]:data-ending-style:-translate-y-full data-[side=bottom]:data-starting-style:translate-y-full data-[side=bottom]:data-ending-style:translate-y-full",
          className
        )}
        {...props}
      >
        <span aria-hidden className="dr-ribbon dr-ribbon-bleed">
          <i />
          <i />
          <i />
          <i />
        </span>
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            className="absolute top-[14px] right-[14px] grid size-[30px] place-items-center text-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg]:size-[14px]"
          >
            <XIcon strokeWidth={2.5} />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-[10px] border-b-[3px] border-(--dr-rule) px-(--dr-margin) pt-[42px] pr-[60px] pb-[14px]", className)}
      {...props}
    />
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn("flex min-h-0 flex-1 flex-col gap-[14px] overflow-y-auto px-(--dr-margin) py-[18px] text-[14px] leading-[1.5]", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-wrap items-center justify-end gap-[10px] border-t border-foreground/40 px-(--dr-margin) py-[14px]", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("dr-display dr-ghost text-[40px] text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("dr-folio", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription }
