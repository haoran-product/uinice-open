"use client"

/**
 * Slider · Linen Echo
 * Signature 4px full-pill acoustic track (10% black rail) paired with a solid 12px charcoal
 * circle thumb (#2E2E2E, zero border/shadow), plus a 40px capsule SlideToConfirm control.
 */

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { ArrowRightIcon, CheckIcon, Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  label,
  showValue = false,
  ...props
}: SliderPrimitive.Root.Props & {
  label?: React.ReactNode
  showValue?: boolean
}) {
  const values = React.useMemo(() => {
    if (Array.isArray(value)) return value
    if (typeof value === "number") return [value]
    if (Array.isArray(defaultValue)) return defaultValue
    if (typeof defaultValue === "number") return [defaultValue]
    return [min]
  }, [value, defaultValue, min])

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn("flex w-full flex-col gap-[8px] font-le-sans select-none", className)}
      {...props}
    >
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-[8px]">
          {label && (
            <span className="text-[13px] leading-[18px] font-medium text-foreground">{label}</span>
          )}
          {showValue && (
            <SliderPrimitive.Value className="le-figure font-le-mono text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted)" />
          )}
        </div>
      )}
      <SliderPrimitive.Control className="relative flex h-[20px] w-full touch-none items-center">
        <SliderPrimitive.Track className="le-slider-track relative w-full overflow-hidden">
          <SliderPrimitive.Indicator className="h-full rounded-full bg-primary" />
        </SliderPrimitive.Track>
        {values.map((_, i) => (
          <SliderPrimitive.Thumb
            key={i}
            data-slot="slider-thumb"
            className="le-slider-dot le-focus block cursor-grab border-0 shadow-none active:cursor-grabbing active:scale-110"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

type SlideConfirmStatus = "idle" | "pending" | "success" | "error"

function SlideToConfirm({
  className,
  size = "default",
  label = "Slide to publish guide",
  pendingLabel = "Publishing...",
  successLabel = "Published",
  errorLabel = "Retry",
  status: controlledStatus,
  onConfirm,
  disabled = false,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  size?: "default" | "lg"
  label?: React.ReactNode
  pendingLabel?: React.ReactNode
  successLabel?: React.ReactNode
  errorLabel?: React.ReactNode
  status?: SlideConfirmStatus
  onConfirm?: () => void | Promise<void>
  disabled?: boolean
}) {
  const [internal, setInternal] = React.useState<SlideConfirmStatus>("idle")
  const [ratio, setRatio] = React.useState(0)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)
  const status = controlledStatus ?? internal
  const h = size === "lg" ? 48 : 40
  const knob = h - 8

  async function fire() {
    if (!controlledStatus) setInternal("pending")
    try {
      await onConfirm?.()
      if (!controlledStatus) setInternal("success")
    } catch {
      if (!controlledStatus) setInternal("error")
      setRatio(0)
    }
  }

  function updateFromClientX(clientX: number) {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const maxTravel = Math.max(1, rect.width - knob - 8)
    const next = Math.min(1, Math.max(0, (clientX - rect.left - knob / 2 - 4) / maxTravel))
    setRatio(next)
  }

  return (
    <div
      ref={trackRef}
      data-slot="slide-to-confirm"
      data-status={status}
      onPointerMove={(e) => {
        if (!dragging.current || disabled || status === "pending") return
        updateFromClientX(e.clientX)
      }}
      onPointerUp={() => {
        if (!dragging.current) return
        dragging.current = false
        if (ratio >= 0.85) {
          setRatio(1)
          void fire()
        } else {
          setRatio(0)
        }
      }}
      className={cn(
        "le-confirm-rail",
        size === "lg" ? "h-[48px]" : "h-[40px]",
        disabled && "pointer-events-none opacity-40",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-(--le-wash-strong) transition-[width] duration-[100ms]"
        style={{ width: `${Math.max(10, ratio * 100)}%` }}
      />
      <span className="pointer-events-none relative z-10 w-full text-center font-le-sans text-[13px] font-medium text-(--le-muted)">
        {status === "pending"
          ? pendingLabel
          : status === "success"
            ? successLabel
            : status === "error"
              ? errorLabel
              : label}
      </span>
      <button
        type="button"
        disabled={disabled || status === "pending"}
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onClick={() => {
          if (status === "idle" || status === "error") {
            setRatio(1)
            void fire()
          }
        }}
        aria-label={typeof label === "string" ? label : "Confirm"}
        style={{
          width: knob,
          height: knob,
          transform: `translateX(${ratio * 100}%)`,
        }}
        className="le-confirm-orb le-focus"
      >
        {status === "pending" ? (
          <Loader2Icon className="size-[14px] animate-spin" />
        ) : status === "success" ? (
          <CheckIcon className="size-[14px]" />
        ) : (
          <ArrowRightIcon className="size-[14px]" />
        )}
      </button>
    </div>
  )
}

export { Slider, SlideToConfirm, type SlideConfirmStatus }
