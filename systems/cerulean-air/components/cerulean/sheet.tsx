"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cerulean/button"

/**
 * Sheet · Cerulean Air
 * Floating 28px .ca-float drawer inset 12px from the viewport edge with Cerulean Air Elevation/Float shadow,
 * 22px Outfit Regular title, airy 24px body padding, and a hairline footer bar.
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
        "fixed inset-0 z-50 bg-(--ca-backdrop) backdrop-blur-[4px] transition-opacity duration-250 ease-ca data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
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
          "ca-float fixed z-50 flex flex-col rounded-[28px] text-[14px] transition-[translate,opacity] duration-250 ease-ca outline-none motion-reduce:transition-none",
          "data-[side=right]:inset-y-[12px] data-[side=right]:right-[12px] data-[side=right]:w-[min(436px,calc(100%-24px))] data-[side=right]:data-ending-style:translate-x-[calc(100%+24px)] data-[side=right]:data-starting-style:translate-x-[calc(100%+24px)]",
          "data-[side=left]:inset-y-[12px] data-[side=left]:left-[12px] data-[side=left]:w-[min(436px,calc(100%-24px))] data-[side=left]:data-ending-style:-translate-x-[calc(100%+24px)] data-[side=left]:data-starting-style:-translate-x-[calc(100%+24px)]",
          "data-[side=top]:inset-x-[12px] data-[side=top]:top-[12px] data-[side=top]:max-h-[calc(85dvh-24px)] data-[side=top]:data-ending-style:-translate-y-[calc(100%+24px)] data-[side=top]:data-starting-style:-translate-y-[calc(100%+24px)]",
          "data-[side=bottom]:inset-x-[12px] data-[side=bottom]:bottom-[12px] data-[side=bottom]:max-h-[calc(85dvh-24px)] data-[side=bottom]:data-ending-style:translate-y-[calc(100%+24px)] data-[side=bottom]:data-starting-style:translate-y-[calc(100%+24px)]",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={<Button variant="ghost" size="icon-sm" className="absolute top-[18px] right-[18px]" />}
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
  return <div data-slot="sheet-header" className={cn("grid gap-[6px] px-[24px] pt-[24px] pr-[56px] pb-[14px]", className)} {...props} />
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn("grid min-h-0 flex-1 content-start gap-[14px] overflow-y-auto px-[24px] pb-[24px]", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex items-center justify-end gap-[8px] border-t border-border/70 px-[24px] py-[16px]", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-ca-display text-[22px] leading-[1.25] font-normal tracking-[-0.005em] text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-[13px] text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription }
