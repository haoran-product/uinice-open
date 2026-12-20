"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/riso/button"

/**
 * Dialog · Riso Press
 * A proof sheet pulled onto the press bed: 2px ink frame, 3px blue plate off register, square cut,
 * 32px sheet margin, a 4-bar ribbon bleeding off the top edge, Antonio 40px title over a 3px head rule.
 * <Dialog><DialogTrigger>Open</DialogTrigger><DialogContent><DialogHeader><DialogTitle>Reprint</DialogTitle></DialogHeader></DialogContent></Dialog>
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
        "dr-halftone fixed inset-0 isolate z-50 bg-(--dr-backdrop) duration-(--dr-medium) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity",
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
          "dr-overlay fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-36px)] w-[calc(100%-36px)] -translate-1/2 flex-col gap-[18px] overflow-y-auto rounded-none p-(--dr-margin) pt-[42px] outline-none duration-(--dr-medium) ease-dr-move data-ending-style:translate-y-[calc(-50%+10px)] data-ending-style:opacity-0 data-starting-style:translate-y-[calc(-50%+10px)] data-starting-style:opacity-0 data-[size=default]:max-w-[520px] data-[size=lg]:max-w-[680px] data-[size=sm]:max-w-[400px] motion-safe:transition-[opacity,translate]",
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
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="absolute top-[14px] right-[14px] grid size-[30px] place-items-center text-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg]:size-[14px]"
          >
            <XIcon strokeWidth={2.5} />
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
      className={cn("flex flex-col gap-[10px] border-b-[3px] border-(--dr-rule) pr-[32px] pb-[14px]", className)}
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
        "flex flex-col-reverse gap-[10px] border-t border-foreground/40 pt-[14px] sm:flex-row sm:items-center sm:justify-end",
        className
      )}
      {...props}
    >
      {showCloseButton && <DialogPrimitive.Close render={<Button variant="outline" size="sm" />}>Cancel</DialogPrimitive.Close>}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("dr-display dr-ghost text-[40px] text-foreground", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "max-w-[56ch] text-[14px] leading-[1.5] text-muted-foreground [&_a]:text-(--dr-brand-text) [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4",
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
