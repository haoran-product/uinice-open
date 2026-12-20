"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Carbon Edge
 * Measured IBM Carbon v11 High-Contrast Toast Notification (.ce-notice-hc): 0px sharp 360px charcoal sheet (#393939 light / #f4f4f4 dark), 3px semantic top bar (Blue / Green / Yellow / Red), 0 2px 6px rgba(0,0,0,0.3) shadow, and 16px internal padding.
 *   toast.add({ title: "Batch STL-20261214-SG09 released", type: "success", actionProps: { children: "Audit log", onClick: openLog } })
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
        "pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-[400px] outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const toastSurface = "ce-notice-hc"

function toastAccent(type: string | undefined) {
  if (type === "success") return "border-t-(--ce-success)"
  if (type === "error") return "border-t-(--ce-danger)"
  if (type === "warning") return "border-t-(--ce-warning-bar)"
  return "border-t-(--ce-brand)"
}

function Toast({ className, toast: item, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      toast={item}
      data-slot="toast"
      className={cn(
        toastSurface,
        toastAccent(item?.type),
        "ce-focus group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none",
        "[--gap:0.5rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.5rem] [--scale:calc(max(0,1-(var(--toast-index)*0.04)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_240ms_var(--ce-ease),opacity_240ms,height_150ms] motion-reduce:[transition:opacity_150ms]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        className
      )}
      {...props}
    />
  )
}

const contentLayout =
  "flex min-h-(--ce-ctl-lg) items-center gap-3 py-3 pr-2 pl-4 text-[14px] leading-[18px] tracking-[0.16px] [&_svg]:pointer-events-none [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        contentLayout,
        "h-full overflow-hidden transition-opacity duration-150 data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return <ToastPrimitive.Title data-slot="toast-title" className={cn("font-semibold", className)} {...props} />
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("ce-label text-(--ce-hc-muted)", className)}
      {...props}
    />
  )
}

const actionClass =
  "ce-focus shrink-0 cursor-pointer rounded-none px-2 py-1 text-[14px] leading-[18px] font-normal tracking-[0.16px] text-(--ce-brand-text) outline-none hover:underline hover:underline-offset-2"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(actionClass, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "ce-focus grid size-8 shrink-0 cursor-pointer place-items-center rounded-none text-(--ce-hc-muted) outline-none hover:bg-white/10 hover:text-(--ce-hc-fg) [&_svg:not([class*='size-'])]:size-4",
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
      <CheckIcon aria-hidden className="text-(--ce-success)" />
    ) : type === "error" ? (
      <OctagonXIcon aria-hidden className="text-(--ce-danger)" />
    ) : type === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-(--ce-warning-bar)" />
    ) : type === "info" ? (
      <InfoIcon aria-hidden className="text-(--ce-brand)" />
    ) : type === "loading" ? (
      <Loader2Icon aria-hidden className="animate-spin text-(--ce-hc-muted) motion-reduce:animate-none" />
    ) : null
  if (!icon) return null
  return (
    <span data-slot="toast-icon" className="grid shrink-0 place-items-center">
      {icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((t) => (
    <Toast key={t.id} toast={t}>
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
  ))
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

/** Static Carbon high-contrast toast card for showcases and documentation previews. */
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
  /** Action label, e.g. "Undo". */
  action?: React.ReactNode
  onAction?: () => void
}) {
  return (
    <div data-slot="toast-card" role="status" className={cn(toastSurface, contentLayout, "w-full", className)} {...props}>
      {icon != null && (
        <span data-slot="toast-icon" className="grid shrink-0 place-items-center">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title != null && <div className="font-semibold">{title}</div>}
        {description != null && <div className="ce-label text-(--ce-hc-muted)">{description}</div>}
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
