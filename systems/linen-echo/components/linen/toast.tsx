"use client"

/**
 * Toast · Linen Echo
 * 16px-radius translucent glass notification panel (.le-float-glass) elevated by the 6-layer
 * studio shadow stack with 32px outline action triggers and crisp monochrome/semantic icons.
 */

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { AlertCircleIcon, CheckCircle2Icon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const toastManager = ToastPrimitive.createToastManager()

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

function ToastProvider(props: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider toastManager={toastManager} {...props} />
}

function ToastPortal(props: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal {...props} />
}

function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn("le-toast-viewport", className)}
      {...props}
    />
  )
}

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn("le-toast-panel", className)}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-[2px]", className)}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-[14px] leading-[20px] font-medium text-foreground", className)}
      {...props}
    />
  )
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-[13px] leading-[18px] text-(--le-muted)", className)}
      {...props}
    />
  )
}

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn("le-outline-btn le-press mt-[6px] h-[28px] w-fit cursor-pointer px-[8px] text-[12px]", className)}
      {...props}
    />
  )
}

function ToastClose({ className, children, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Dismiss"
      className={cn("le-toast-close le-press", className)}
      {...props}
    >
      {children ?? <XIcon className="size-[14px]" />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({ type }: { type: string | undefined }) {
  if (type === "success") return <CheckCircle2Icon className="mt-[2px] size-[16px] shrink-0 text-(--le-ok)" />
  if (type === "warning") return <TriangleAlertIcon className="mt-[2px] size-[16px] shrink-0 text-(--le-warn)" />
  if (type === "error" || type === "destructive") {
    return <AlertCircleIcon className="mt-[2px] size-[16px] shrink-0 text-(--le-bad)" />
  }
  return <InfoIcon className="mt-[2px] size-[16px] shrink-0 text-foreground" />
}

function ToastCard({
  className,
  title,
  description,
  type = "info",
  action,
  onClose,
  ...props
}: React.ComponentProps<"div"> & {
  title: React.ReactNode
  description?: React.ReactNode
  type?: "info" | "success" | "warning" | "error"
  action?: React.ReactNode
  onClose?: () => void
}) {
  return (
    <div
      data-slot="toast-card"
      data-type={type}
      className={cn("le-toast-panel", className)}
      {...props}
    >
      <ToastIcon type={type} />
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <div className="text-[14px] leading-[20px] font-medium text-foreground">{title}</div>
        {description && <div className="text-[13px] leading-[18px] text-(--le-muted)">{description}</div>}
        {action && <div className="mt-[6px]">{action}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="le-toast-close le-press"
        >
          <XIcon className="size-[14px]" />
        </button>
      )}
    </div>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return (
    <ToastPortal>
      <ToastViewport>
        {toasts.map((t) => (
          <Toast key={t.id} toast={t}>
            <ToastIcon type={t.type} />
            <ToastContent>
              {t.title && <ToastTitle />}
              {t.description && <ToastDescription />}
              {t.actionProps && <ToastAction />}
            </ToastContent>
            <ToastClose />
          </Toast>
        ))}
      </ToastViewport>
    </ToastPortal>
  )
}

function Toaster() {
  return (
    <ToastProvider>
      <ToastList />
    </ToastProvider>
  )
}

const toast = Object.assign(
  (title: string, opts?: { description?: string; type?: string }) =>
    toastManager.add({ title, description: opts?.description, type: opts?.type ?? "info" }),
  {
    success: (title: string, description?: string) =>
      toastManager.add({ title, description, type: "success" }),
    error: (title: string, description?: string) =>
      toastManager.add({ title, description, type: "error" }),
    warning: (title: string, description?: string) =>
      toastManager.add({ title, description, type: "warning" }),
    info: (title: string, description?: string) =>
      toastManager.add({ title, description, type: "info" }),
  }
)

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
