"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Citron Block
 * Neo-brutal notification block (.cb-block) measured from the kit: 66px min-height, 16px/12px padding, 12px gap,
 * 2px black border, 5px corners, 4px 4px hard shadow, bold title and tactile citron action button.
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
        "pointer-events-none fixed inset-x-[16px] bottom-[16px] z-50 mx-auto w-auto max-w-[360px] outline-none sm:right-[20px] sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const toastSurface = "cb-block min-h-[66px]"

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        toastSurface,
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        "[--gap:10px] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:10px] [--scale:calc(max(0,1-(var(--toast-index)*0.06)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_400ms_var(--cb-ease),opacity_400ms,height_140ms] motion-reduce:[transition:opacity_140ms]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+2px)] after:w-full after:content-['']",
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
  "flex items-center gap-[12px] px-[16px] py-[12px] text-[14px] leading-[20px] [&_svg]:pointer-events-none [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]"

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
  return <ToastPrimitive.Title data-slot="toast-title" className={cn("font-bold text-foreground", className)} {...props} />
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-[12px] leading-[16px] font-medium text-ink-dim", className)}
      {...props}
    />
  )
}

const actionClass =
  "cb-action h-(--cb-h-xs) shrink-0 cursor-pointer px-[10px] text-[12px] font-bold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(actionClass, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "grid size-[28px] shrink-0 cursor-pointer place-items-center rounded-(--cb-radius) border-2 border-transparent text-ink-dim outline-none hover:border-border hover:bg-citron-tint hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground [&_svg:not([class*='size-'])]:size-[14px]",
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
      <CheckIcon aria-hidden className="text-ok" />
    ) : type === "error" ? (
      <OctagonXIcon aria-hidden className="text-destructive" />
    ) : type === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-warn" />
    ) : type === "info" ? (
      <InfoIcon aria-hidden className="text-foreground" />
    ) : type === "loading" ? (
      <Loader2Icon aria-hidden className="animate-spin text-foreground motion-reduce:animate-none" />
    ) : null
  if (!icon) return null
  return (
    <span data-slot="toast-icon" className="cb-frame grid size-[30px] shrink-0 place-items-center bg-paper-alt">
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
  action?: React.ReactNode
  onAction?: () => void
}) {
  return (
    <div data-slot="toast-card" role="status" className={cn(toastSurface, contentLayout, "w-full", className)} {...props}>
      {icon != null && (
        <span data-slot="toast-icon" className="cb-frame grid size-[30px] shrink-0 place-items-center bg-paper-alt">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        {title != null && <div className="font-bold text-foreground">{title}</div>}
        {description != null && <div className="text-[12px] leading-[16px] font-medium text-ink-dim">{description}</div>}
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
