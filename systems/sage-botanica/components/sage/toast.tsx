"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Sage Botanica
 * Floating leaf-cut .sb-canopy notification (14px/28px corners, canopy shadow) with a 30×30px 10px-radius botanical squircle
 * status icon tile and crisp action link. Mount <Toaster /> once and call `toast.add()`.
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
        "pointer-events-none fixed inset-x-[19px] bottom-[19px] z-50 mx-auto w-auto max-w-[380px] outline-none sm:right-[22px] sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const toastSurface = "sb-canopy"

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        toastSurface,
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
        "[--gap:10px] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:10px] [--scale:calc(max(0,1-(var(--toast-index)*0.05)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_420ms_var(--sb-ease),opacity_420ms,height_160ms] motion-reduce:[transition:opacity_150ms]",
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
  "flex items-center gap-[12px] py-[12px] pr-[12px] pl-[14px] text-[13px] leading-[19px] [&_svg]:pointer-events-none [&_svg]:stroke-[1.75] [&_svg:not([class*='size-'])]:size-[15px]"

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        contentLayout,
        "h-full overflow-hidden transition-opacity duration-[200ms] data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return <ToastPrimitive.Title data-slot="toast-title" className={cn("font-sb-display text-[14px] font-semibold", className)} {...props} />
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-[12px] leading-[18px] text-(--sb-mist)", className)}
      {...props}
    />
  )
}

const actionClass =
  "shrink-0 cursor-pointer rounded-[8px] bg-(--sb-leaf) px-[10px] py-[5px] text-[12px] font-semibold text-(--sb-brand-text) outline-none hover:bg-(--sb-scoop) focus-visible:outline-[1.5px] focus-visible:outline-ring"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(actionClass, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "grid size-[28px] shrink-0 cursor-pointer place-items-center rounded-[10px] text-(--sb-mist) outline-none hover:bg-(--sb-leaf) hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-ring [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({ type }: { type: string | undefined }) {
  const config =
    type === "success"
      ? { icon: <CheckIcon aria-hidden />, tone: "bg-(--sb-success-pill) text-white" }
      : type === "error"
        ? { icon: <OctagonXIcon aria-hidden />, tone: "bg-(--sb-danger-fill) text-white" }
        : type === "warning"
          ? { icon: <TriangleAlertIcon aria-hidden />, tone: "bg-(--sb-warning-pill) text-white" }
          : type === "info"
            ? { icon: <InfoIcon aria-hidden />, tone: "bg-(--sb-leaf) text-(--sb-brand-text)" }
            : type === "loading"
              ? { icon: <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />, tone: "bg-(--sb-leaf) text-(--sb-brand-text)" }
              : null
  if (!config) return null
  return (
    <span data-slot="toast-icon" className={cn("grid size-[30px] shrink-0 place-items-center rounded-[10px]", config.tone)}>
      {config.icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return toasts.map((t) => (
    <Toast key={t.id} toast={t}>
      <ToastContent>
        <ToastIcon type={t.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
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

/** Static toast look (no provider, no timers): for showcases, docs and empty-state previews. */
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
        <span data-slot="toast-icon" className="grid size-[30px] shrink-0 place-items-center rounded-[10px] bg-(--sb-leaf) text-(--sb-brand-text)">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        {title != null && <div className="font-sb-display text-[14px] font-semibold">{title}</div>}
        {description != null && <div className="text-[12px] leading-[18px] text-(--sb-mist)">{description}</div>}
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
