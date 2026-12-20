"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Helve Foundry
 * Crisp flat .ha-callout-plate specimen sheet with 1px hairline border that tilts tautly toward the pointer
 * and highlights its perimeter with carbon and cadmium accents. Zero gradients, zero soft shadow, zero glow;
 * static for touch and reduced motion.
 *   <HoloCard className="w-72 p-[20px]"><b>Foundry pass</b><span className="ha-num font-ha-mono">HF-0042</span></HoloCard>
 */
function HoloCard({
  className,
  maxTilt = 6,
  sheen: _sheen = false,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: React.ComponentProps<"div"> & {
  /** Largest tilt in degrees. */
  maxTilt?: number
  sheen?: boolean
}) {
  const plateRef = React.useRef<HTMLDivElement>(null)

  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const el = plateRef.current
    if (!el || e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = el.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    el.style.setProperty("--holo-rx", `${((0.5 - y) * 2 * maxTilt).toFixed(2)}deg`)
    el.style.setProperty("--holo-ry", `${((x - 0.5) * 2 * maxTilt).toFixed(2)}deg`)
    el.dataset.active = ""
  }
  const onReset = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const el = plateRef.current
    if (!el) return
    el.style.setProperty("--holo-rx", "0deg")
    el.style.setProperty("--holo-ry", "0deg")
    delete el.dataset.active
  }

  return (
    <div data-slot="holo-card-scene" className="[perspective:960px]">
      <div
        ref={plateRef}
        data-slot="holo-card"
        onPointerMove={onTilt}
        onPointerLeave={onReset}
        style={style}
        className={cn(
          "ha-callout-plate group/holo relative isolate overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card font-ha-sans text-[15px] text-card-foreground shadow-none",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,border-color,background-color] duration-(--ha-medium) ease-ha will-change-transform data-active:border-(--ha-ink-line) data-active:border-t-primary data-active:bg-(--ha-tray)/35 data-active:duration-(--ha-quick) motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}

export { HoloCard }
