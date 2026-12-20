"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Terracotta Linen
 * 12px-radius floating notification framed in a 0.5px 30%-ink hairline with measured float elevation (0 2px 8px),
 * 1.5-stroke status icons, 14px medium title, 12px tertiary ink description, and a hairline close button.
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
        "pointer-events-none fixed inset-x-[16px] bottom-[16px] z-50 mx-auto w-auto max-w-[376px] outline-none sm:right-[20px] sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const toastSurface = "tl-folio-toast rounded-(--tl-r-menu) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover font-tl-sans text-popover-foreground shadow-tl-float"

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        toastSurface,
        "tl-focus group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none",
        "[--gap:0.625rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.625rem] [--scale:calc(max(0,1-(var(--toast-index)*0.05)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_400ms_var(--tl-ease),opacity_350ms,height_150ms] motion-reduce:[transition:opacity_150ms]",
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
  "tl-folio-toast-body flex items-center gap-(--tl-gap-md) py-[12px] pr-[10px] pl-(--tl-px-lg) font-tl-sans text-(length:--tl-text-body) leading-(--tl-leading) [&_svg]:pointer-events-none [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        contentLayout,
        "h-full overflow-hidden transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return <ToastPrimitive.Title data-slot="toast-title" className={cn("tl-display text-(length:--tl-text-body) font-semibold text-foreground", className)} {...props} />
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("tl-meta text-(length:--tl-text-xs) text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

const actionClass =
  "tl-hair-btn tl-focus tl-press shrink-0 cursor-pointer rounded-(--tl-r-tag) px-(--tl-px-sm) py-[3px] text-(length:--tl-text-xs) leading-(--tl-leading) font-semibold outline-none"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(actionClass, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "tl-focus grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-(--tl-r-tag) text-(--tl-ink-3) outline-none hover:bg-(--tl-stone) hover:text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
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
      <CheckIcon aria-hidden className="text-(--tl-success)" />
    ) : type === "error" ? (
      <OctagonXIcon aria-hidden className="text-(--tl-danger-ink)" />
    ) : type === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-(--tl-warning)" />
    ) : type === "info" ? (
      <InfoIcon aria-hidden className="text-(--tl-info)" />
    ) : type === "loading" ? (
      <Loader2Icon aria-hidden className="animate-spin text-(--tl-ink-3) motion-reduce:animate-none" />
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

/** Static toast card (no provider or timers) for documentation and previews. */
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
        <span data-slot="toast-icon" className="grid shrink-0 place-items-center">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        {title != null && <div className="font-medium text-foreground">{title}</div>}
        {description != null && <div className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</div>}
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
