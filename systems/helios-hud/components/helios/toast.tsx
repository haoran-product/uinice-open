"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Helios HUD
 * Unclipped telemetry notification on --popover with a 1.5px status-coloured frame, corner brackets (.hh-brackets),
 * framed square icon chip (.hh-icon-chip), hard offset shadow (shadow-hh-overlay), and Azeret Mono uppercase copy.
 * Mount <Toaster /> once at root; dispatch with toast.add({ title, description, type }).
 */
const toast = ToastPrimitive.createToastManager()

function ToastProvider(props: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal(props: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed inset-x-(--hh-pad-chip) bottom-(--hh-pad-chip) z-50 mx-auto w-auto max-w-[400px] outline-none sm:right-(--hh-pad-tile) sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const toastSurface =
  "hh-brackets rounded-none border-(length:--hh-frame) border-primary/80 bg-popover text-popover-foreground shadow-hh-overlay"

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        toastSurface,
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary",
        "[--gap:0.5rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.5rem] [--scale:calc(max(0,1-(var(--toast-index)*0.05)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_240ms_var(--hh-ease),opacity_240ms,height_140ms] motion-reduce:[transition:opacity_140ms]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "data-limited:opacity-0 data-starting-style:[transform:translateY(140%)]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(140%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+140%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-140%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+140%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-140%))]",
        className
      )}
      {...props}
    />
  )
}

const contentLayout =
  "flex items-center gap-(--hh-gap-chip) px-(--hh-pad-chip) py-(--hh-gap-chip) text-hh-body [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5"

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        contentLayout,
        "h-full overflow-hidden transition-opacity duration-(--hh-hover) data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("font-hh-mono text-hh-ctl font-bold tracking-[0.06em] uppercase text-foreground", className)}
      {...props}
    />
  )
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground", className)}
      {...props}
    />
  )
}

const actionClass =
  "hh-press shrink-0 cursor-pointer rounded-none border-(length:--hh-frame) border-primary bg-soft px-(--hh-gap-led) h-(--hh-ctl-sm) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-(--hh-brand-text) outline-none hover:bg-primary hover:text-primary-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(actionClass, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "grid size-(--hh-ctl-sm) shrink-0 cursor-pointer place-items-center rounded-none border-(length:--hh-hair) border-border text-faint outline-none hover:border-primary hover:bg-surface-2 hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({ type }: { type: string | undefined }) {
  const icon =
    type === "success" ? (
      <CheckIcon aria-hidden className="text-success" />
    ) : type === "error" ? (
      <OctagonXIcon aria-hidden className="text-destructive" />
    ) : type === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-warning" />
    ) : type === "info" ? (
      <InfoIcon aria-hidden className="text-cyan" />
    ) : type === "loading" ? (
      <Loader2Icon aria-hidden className="animate-spin text-primary motion-reduce:animate-none" />
    ) : null
  if (!icon) return null
  return (
    <span data-slot="toast-icon" className="hh-icon-chip size-(--hh-ctl-sm)">
      {icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((t) => {
    const borderTone =
      t.type === "error"
        ? "border-destructive"
        : t.type === "success"
          ? "border-success"
          : t.type === "info"
            ? "border-cyan"
            : "border-primary"
    return (
      <Toast key={t.id} toast={t} className={borderTone}>
        <ToastContent>
          <ToastIcon type={t.type} />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction />
          <ToastClose />
        </ToastContent>
      </Toast>
    )
  })
}

function Toaster({ children, toastManager = toast, ...props }: ToastPrimitive.Provider.Props) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

function ToastCard({
  className,
  icon,
  title,
  description,
  action,
  onAction,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  onAction?: () => void
}) {
  return (
    <div data-slot="toast-card" role="status" className={cn(toastSurface, contentLayout, "w-full", className)} {...props}>
      {icon != null && (
        <span data-slot="toast-icon" className="hh-icon-chip size-(--hh-ctl-sm)">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title != null && <div className="font-hh-mono text-hh-ctl font-bold tracking-[0.06em] uppercase">{title}</div>}
        {description != null && <div className="font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground">{description}</div>}
        {children}
      </div>
      {action != null && (
        <button type="button" onClick={onAction} className={actionClass}>
          {action}
        </button>
      )}
    </div>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  Toaster,
  Toast,
  ToastAction,
  ToastCard,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
