"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helios/button"

/**
 * Dialog · Helios HUD
 * Unclipped tactical modal bezel on --popover with a 1.5px frame, four-corner brackets (.hh-brackets),
 * 3px gold top rail (.hh-rail-top), and hard offset shadow (shadow-hh-overlay).
 * Header separates via a 1px hairline; Chakra Petch uppercase title + mono // description; footer docks on surface-2.
 * Usage: <Dialog><DialogTrigger render={<Button />}>Open</DialogTrigger><DialogContent>…</DialogContent></Dialog>
 */
function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-(--hh-backdrop) transition-opacity duration-(--hh-hover) ease-hh data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  size = "default",
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  size?: "sm" | "default" | "lg"
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-size={size}
        className={cn(
          "hh-brackets hh-rail-top fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-(--hh-gap-btn) overflow-y-auto rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-pad-tile) pt-[calc(var(--hh-pad-tile)+var(--hh-rail))] font-hh-sans text-hh-body text-popover-foreground shadow-hh-overlay transition-[opacity,scale] duration-(--hh-hover) ease-hh outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-[size=default]:sm:max-w-[464px] data-[size=lg]:sm:max-w-[592px] data-[size=sm]:sm:max-w-[380px] sm:p-(--hh-pad-panel) sm:pt-[calc(var(--hh-pad-panel)+var(--hh-rail))] motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="outline"
                size="icon-sm"
                className="absolute top-(--hh-pad-chip) right-(--hh-pad-chip)"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "grid gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pr-[40px] pb-(--hh-gap-chip)",
        className
      )}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-(--hh-gap-chip) border-t-(length:--hh-hair) border-border pt-(--hh-gap-chip) sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" size="sm" />}>Cancel</DialogPrimitive.Close>
      )}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-hh-display text-hh-read font-bold tracking-[0.05em] uppercase text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "font-hh-mono text-hh-meta tracking-[0.05em] uppercase text-muted-foreground before:mr-(--hh-gap-led) before:text-faint before:content-['//'] *:[a]:text-(--hh-brand-text) *:[a]:underline *:[a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
