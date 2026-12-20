"use client"

/**
 * Button · Linen Echo
 * Crisp 36px near-black (#0F0F10) 10px-radius studio primary action paired with 32px 10px-radius
 * hairline-outlined white utility buttons, 36px full-circle playback/send orbs, and 75ms timing.
 */

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon, Loader2Icon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "le-press le-focus group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[6px] font-le-sans font-medium whitespace-nowrap select-none transition-[background-color,color,border-color,box-shadow,opacity] duration-[75ms] ease-(--le-ease) disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[15px]",
  {
    variants: {
      variant: {
        default:
          "rounded-[10px] bg-primary text-primary-foreground shadow-(--le-shadow-tile) hover:opacity-88",
        outline:
          "rounded-[10px] border border-(--le-edge) bg-card text-foreground hover:border-(--le-edge-strong) hover:bg-(--le-wash)",
        secondary:
          "rounded-[10px] bg-(--le-wash) text-foreground hover:bg-(--le-wash-strong)",
        ghost:
          "rounded-[8px] bg-transparent text-(--le-muted) hover:bg-(--le-wash) hover:text-foreground aria-expanded:bg-(--le-wash) aria-expanded:text-foreground",
        soft:
          "rounded-[12px] bg-card text-foreground shadow-(--le-shadow-tile) hover:bg-(--le-rail)",
        pill:
          "rounded-full bg-primary text-primary-foreground hover:opacity-88",
        destructive:
          "rounded-[10px] bg-(--le-bad) text-white hover:opacity-90",
        link: "h-auto! rounded-[6px] px-[2px]! text-(--le-focus-blue) underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-[24px] rounded-[8px] px-[8px] text-[12px] leading-[16px] tracking-[0.03px] [&_svg:not([class*='size-'])]:size-[13px]",
        sm: "h-[32px] px-[10px] text-[13px] leading-[20px] [&_svg:not([class*='size-'])]:size-[14px]",
        default: "h-[36px] px-[12px] text-[14px] leading-[20px]",
        lg: "h-[40px] rounded-[12px] px-[16px] text-[14px] leading-[20px]",
        icon: "size-[36px] rounded-full p-0",
        "icon-xs": "size-[24px] rounded-[6px] p-0 [&_svg:not([class*='size-'])]:size-[13px]",
        "icon-sm": "size-[32px] rounded-[10px] p-0 [&_svg:not([class*='size-'])]:size-[15px]",
        "icon-lg": "size-[40px] rounded-[12px] p-0 [&_svg:not([class*='size-'])]:size-[18px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  active,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    active?: boolean
  }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-active={active || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        active && "bg-(--le-wash) text-foreground",
        className
      )}
      {...props}
    />
  )
}

type ActionButtonStatus = "idle" | "pending" | "success" | "error"

function ActionButton({
  className,
  size = "default",
  variant = "default",
  status: controlledStatus,
  idleLabel = "Render audio",
  pendingLabel = "Synthesizing...",
  successLabel = "Saved",
  errorLabel = "Retry",
  onAction,
  disabled,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  size?: "default" | "lg"
  variant?: "default" | "secondary" | "outline"
  status?: ActionButtonStatus
  idleLabel?: string
  pendingLabel?: string
  successLabel?: string
  errorLabel?: string
  onAction?: () => void | Promise<void>
  disabled?: boolean
}) {
  const [internal, setInternal] = React.useState<ActionButtonStatus>("idle")
  const status = controlledStatus ?? internal

  async function trigger() {
    if (status === "pending" || disabled) return
    if (!controlledStatus) setInternal("pending")
    try {
      await onAction?.()
      if (!controlledStatus) setInternal("success")
    } catch {
      if (!controlledStatus) setInternal("error")
    }
  }

  return (
    <div data-slot="action-button" data-status={status} className={cn("inline-flex", className)} {...props}>
      <Button
        variant={status === "error" ? "destructive" : variant}
        size={size}
        disabled={disabled || status === "pending"}
        onClick={trigger}
      >
        {status === "pending" && <Loader2Icon className="animate-spin" />}
        {status === "success" && <CheckIcon />}
        {status === "error" && <RotateCcwIcon />}
        <span>
          {status === "idle"
            ? idleLabel
            : status === "pending"
              ? pendingLabel
              : status === "success"
                ? successLabel
                : errorLabel}
        </span>
      </Button>
    </div>
  )
}

function ButtonGroup({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "sm" | "default" | "lg"
}) {
  return (
    <div
      data-slot="button-group"
      data-size={size}
      role="group"
      className={cn("le-seg-track", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ButtonGroupItem({
  className,
  active,
  ...props
}: ButtonPrimitive.Props & { active?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="button-group-item"
      data-active={active || undefined}
      className={cn(
        "le-seg-pill le-press le-focus cursor-pointer gap-[5px] font-le-sans whitespace-nowrap disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

export {
  Button,
  buttonVariants,
  ActionButton,
  ButtonGroup,
  ButtonGroupItem,
  type ActionButtonStatus,
}
