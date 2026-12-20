"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cyanotype/button"

/**
 * Dialog · Cyanotype Plan
 * Floating blueprint modal artboard (.hb-board + .hb-overlay, 8px radius, 2px primary top channel bar,
 * 4-corner 7px ticks, 20px measured padding) with 0.5px ruled header/footer separation over a Prussian backdrop.
 *   <Dialog><DialogTrigger render={<Button />}>Confirm</DialogTrigger><DialogContent size="sm">…</DialogContent></Dialog>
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
        "fixed inset-0 isolate z-50 bg-(--hb-backdrop) transition-opacity duration-(--hb-medium) ease-(--hb-ease) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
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
  /** sm = 384px (confirmations), default = 468px, lg = 592px. */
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
          "hb-node hb-overlay fixed top-1/2 start-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-(--hb-gap-node) overflow-y-auto rounded-(--hb-r-board) border-t-2 border-t-primary p-(--hb-pad-board) font-hb-sans text-[14px] leading-[20px] transition-[opacity,scale] duration-(--hb-medium) ease-(--hb-ease) outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-[size=default]:sm:max-w-[468px] data-[size=lg]:sm:max-w-[592px] data-[size=sm]:sm:max-w-[384px] motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={<Button variant="secondary" size="icon-xs" className="absolute top-(--hb-pad-zone) end-(--hb-pad-zone)" />}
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
  return <div data-slot="dialog-header" className={cn("hb-rule grid gap-(--hb-gap-tight) pe-[40px] pb-(--hb-pad-zone)", className)} {...props} />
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
      className={cn("mt-[4px] flex flex-col-reverse gap-(--hb-gap-item) border-t-[0.5px] border-(--hb-hair) pt-(--hb-pad-zone) sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {showCloseButton && <DialogPrimitive.Close render={<Button variant="ghost" size="sm" />}>Cancel</DialogPrimitive.Close>}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("hb-display text-[20px] leading-[1.15] text-foreground", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-[13px] leading-[20px] text-muted-foreground *:[a]:text-(--hb-brand-text) *:[a]:underline *:[a]:underline-offset-3",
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
