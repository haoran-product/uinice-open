"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cyanotype/button"

/**
 * Sheet · Cyanotype Plan
 * Blueprint sliding inspection artboard (.hb-board + .hb-overlay): 8px inner corner radius (--hb-r-board),
 * 2px primary top channel bar (never a left vertical bar), recessed header/footer with 0.5px dividers,
 * and bold Space Grotesk title (.hb-display).
 *   <Sheet><SheetTrigger render={<Button variant="secondary" />}>Open order</SheetTrigger>
 *     <SheetContent side="right"><SheetHeader><SheetTitle>Sheet A-204 · Rev 04</SheetTitle></SheetHeader><SheetBody>…</SheetBody><SheetFooter>…</SheetFooter></SheetContent></Sheet>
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
        "fixed inset-0 z-50 bg-(--hb-backdrop) transition-opacity duration-(--hb-medium) ease-(--hb-ease) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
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
          "hb-board hb-overlay fixed z-50 flex flex-col border-t-2 border-t-primary font-hb-sans text-[14px] transition-[translate] duration-(--hb-medium) ease-(--hb-ease) outline-none motion-reduce:transition-none",
          "data-[side=right]:inset-y-0 data-[side=right]:end-0 data-[side=right]:w-[min(440px,calc(100%-3rem))] data-[side=right]:rounded-none data-[side=right]:rounded-s-(--hb-r-board) data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full",
          "data-[side=left]:inset-y-0 data-[side=left]:start-0 data-[side=left]:w-[min(440px,calc(100%-3rem))] data-[side=left]:rounded-none data-[side=left]:rounded-e-(--hb-r-board) data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full",
          "data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:max-h-[85dvh] data-[side=top]:rounded-none data-[side=top]:rounded-b-(--hb-r-board) data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full",
          "data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:rounded-none data-[side=bottom]:rounded-t-(--hb-r-board) data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={<Button variant="secondary" size="icon-xs" className="absolute top-[16px] end-[16px]" />}
          >
            <XIcon />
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
      className={cn("hb-rule grid gap-[4px] bg-(--hb-well)/45 p-(--hb-pad-node) pe-[56px]", className)}
      {...props}
    />
  )
}

/** Scrolling middle part between header and footer. */
function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn("grid min-h-0 flex-1 content-start gap-(--hb-gap-node) overflow-y-auto p-(--hb-pad-node)", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex items-center justify-end gap-(--hb-gap-tight) border-t-[0.5px] border-(--hb-hair) bg-(--hb-well)/55 px-(--hb-pad-node) py-[14px]", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("hb-display text-[20px] leading-[1.15] text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("font-hb-mono text-[12px] leading-[18px] text-(--hb-ink-dim)", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription }
