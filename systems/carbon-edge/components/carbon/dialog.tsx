"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/carbon/button"

/**
 * Dialog · Carbon Edge
 * Measured IBM Carbon v11 Modal (.ce-float): 0px sharp corners, 640px default width (sm 480px, lg 768px), layer-01 body with 16px padding, 48px top-right close key, and Carbon's signature 64px full-bleed split-column action bar (.ce-modal-footer).
 *   <Dialog><DialogTrigger render={<Button />}>Refund</DialogTrigger><DialogContent size="sm">
 *     <DialogHeader><DialogTitle>Refund #10480?</DialogTitle><DialogDescription>…</DialogDescription></DialogHeader>
 *     <DialogFooter><DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>…</DialogFooter></DialogContent></Dialog>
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
        "fixed inset-0 isolate z-50 bg-(--ce-scrim) transition-opacity duration-150 ease-ce data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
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
  /** sm = 480px (confirmations), default = 640px (Carbon modal standard), lg = 768px. */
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
          "ce-float fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto bg-(--ce-layer-01) p-4 text-[14px] leading-[20px] tracking-[0.16px] text-foreground transition-opacity duration-150 ease-ce outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 data-[size=default]:sm:max-w-[640px] data-[size=lg]:sm:max-w-[768px] data-[size=sm]:sm:max-w-[480px] has-data-[slot=dialog-footer]:pb-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={<Button variant="ghost" size="icon-lg" className="absolute top-0 right-0" />}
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
  return <div data-slot="dialog-header" className={cn("grid gap-1 pr-12", className)} {...props} />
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
      className={cn("ce-modal-footer -mx-4 mt-4 border-t border-(--ce-rule)", className)}
      {...props}
    >
      {showCloseButton && <DialogPrimitive.Close render={<Button variant="secondary" />}>Cancel</DialogPrimitive.Close>}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("ce-heading text-[20px] leading-[28px] text-foreground", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-[14px] leading-[20px] tracking-[0.16px] text-(--ce-ink-secondary) *:[a]:text-(--ce-brand-text) *:[a]:underline *:[a]:underline-offset-2",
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
