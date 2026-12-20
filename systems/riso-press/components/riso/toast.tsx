"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Toast · Riso Press
 * Floating pressroom dispatch slip: .dr-overlay frame (2px ink border, 3px blue plate) with a 3px top drum-1 rule,
 * 11px mono +18% title, 14px description, and a 23px .dr-plate action slug. Mount <Toaster /> once at the root.
 * toast.add({ title: "Proof pulled", description: "420 sheets queued on RZ-1070.", type: "success" })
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
        "pointer-events-none fixed inset-x-[18px] bottom-[18px] z-50 mx-auto w-auto max-w-[384px] outline-none sm:right-[18px] sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

const slipSurface = "dr-overlay rounded-none border-t-[3px] border-t-primary"

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        slipSurface,
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
        "[--gap:10px] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:10px] [--scale:calc(max(0,1-(var(--toast-index)*0.06)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_320ms_var(--dr-ease),opacity_320ms,height_150ms] motion-reduce:[transition:opacity_150ms]",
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

const slipLayout =
  "flex items-center gap-[12px] px-[14px] py-[12px] text-[14px] leading-[1.45] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[15px]"

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        slipLayout,
        "h-full overflow-hidden transition-opacity duration-(--dr-quick) data-behind:opacity-0 data-expanded:opacity-100",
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
      className={cn("font-dr-mono text-[11px] font-bold tracking-[0.18em] text-foreground uppercase", className)}
      {...props}
    />
  )
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-[13px] leading-[1.45] text-muted-foreground", className)}
      {...props}
    />
  )
}

const slugAction =
  "dr-plate h-(--dr-ctl-h-xs) shrink-0 cursor-pointer rounded-none px-[10px] font-dr-mono text-[9px] font-bold tracking-[0.14em] uppercase outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return <ToastPrimitive.Action data-slot="toast-action" className={cn(slugAction, className)} {...props} />
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "grid size-(--dr-ctl-h-xs) shrink-0 cursor-pointer place-items-center rounded-none border-2 border-transparent text-muted-foreground outline-none hover:border-(--dr-rule) hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-(--dr-ink-blue) [&_svg:not([class*='size-'])]:size-[12px]",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({ type }: { type: string | undefined }) {
  const glyph =
    type === "success" ? (
      <CheckIcon aria-hidden className="text-(--dr-spark)" />
    ) : type === "error" ? (
      <OctagonXIcon aria-hidden className="text-destructive" />
    ) : type === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-(--dr-warning)" />
    ) : type === "info" ? (
      <InfoIcon aria-hidden className="text-(--dr-ink-blue)" />
    ) : type === "loading" ? (
      <Loader2Icon aria-hidden className="animate-spin text-primary motion-reduce:animate-none" />
    ) : null
  if (!glyph) return null
  return (
    <span data-slot="toast-icon" className="grid shrink-0 place-items-center">
      {glyph}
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
    <div data-slot="toast-card" role="status" className={cn(slipSurface, slipLayout, "w-full", className)} {...props}>
      {icon != null && (
        <span data-slot="toast-icon" className="grid shrink-0 place-items-center">
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        {title != null && <div className="font-dr-mono text-[11px] font-bold tracking-[0.18em] text-foreground uppercase">{title}</div>}
        {description != null && <div className="text-[13px] leading-[1.45] text-muted-foreground">{description}</div>}
        {children}
      </div>
      {action != null && (
        <button type="button" onClick={onAction} className={slugAction}>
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
