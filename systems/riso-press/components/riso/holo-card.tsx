"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Riso Press
 * Collector proof plate: square-cut 2px ink frame with a 3px blue misregistration plate and optional halftone overprint sheen
 * that tracks pointer tilt (disabled for touch and prefers-reduced-motion).
 * <HoloCard className="w-[280px] p-[18px]"><b className="dr-display text-[28px]">Ed. 042</b></HoloCard>
 */
const INK_SHEEN = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in srgb, var(--dr-ink-blue) 14%, transparent), transparent 52%)",
  "linear-gradient(120deg, transparent 28%, color-mix(in srgb, var(--primary) 10%, transparent) calc(var(--holo-x) * 0.6 + 18%), transparent 74%)",
].join(", ")

function HoloCard({
  className,
  maxTilt = 8,
  sheen = true,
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

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const node = plateRef.current
    if (!node || e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = node.getBoundingClientRect()
    const rx = (e.clientX - rect.left) / rect.width
    const ry = (e.clientY - rect.top) / rect.height
    node.style.setProperty("--holo-rx", `${((0.5 - ry) * 2 * maxTilt).toFixed(2)}deg`)
    node.style.setProperty("--holo-ry", `${((rx - 0.5) * 2 * maxTilt).toFixed(2)}deg`)
    node.style.setProperty("--holo-x", `${(rx * 100).toFixed(1)}%`)
    node.style.setProperty("--holo-y", `${(ry * 100).toFixed(1)}%`)
    node.dataset.active = ""
  }

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const node = plateRef.current
    if (!node) return
    node.style.setProperty("--holo-rx", "0deg")
    node.style.setProperty("--holo-ry", "0deg")
    delete node.dataset.active
  }

  return (
    <div data-slot="holo-card-scene" className="[perspective:900px]">
      <div
        ref={plateRef}
        data-slot="holo-card"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ "--holo-x": "50%", "--holo-y": "50%", ...style } as React.CSSProperties}
        className={cn(
          "dr-halftone group/holo relative isolate overflow-hidden rounded-none border-2 border-(--dr-rule) bg-card text-[14px] text-card-foreground shadow-[3px_3px_0_0_var(--dr-ink-blue)]",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-transform duration-(--dr-medium) ease-dr will-change-transform data-active:duration-(--dr-quick) motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            style={{ backgroundImage: INK_SHEEN }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-(--dr-medium) group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
