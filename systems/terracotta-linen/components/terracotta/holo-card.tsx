"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Terracotta Linen
 * Flat 10px-radius 0.5px-hairline linen folio card (`.tl-frame`) that subtly tilts toward the pointer
 * and crisp-highlights its 0.5px warm terracotta border on hover — zero CSS gradients, zero neon glow.
 *   <HoloCard className="w-[280px] p-[20px]"><b>Patron pass</b><span className="font-tl-mono tabular-nums">AL-0042</span></HoloCard>
 */
function HoloCard({
  className,
  maxTilt = 5,
  sheen = true,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: React.ComponentProps<"div"> & {
  /** Largest tilt in degrees. */
  maxTilt?: number
  /** Adds a subtle flat hairline frame shift on pointer hover (zero gradients). */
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
    <div data-slot="holo-card-scene" className="tl-folio-stage [perspective:920px]">
      <div
        ref={plateRef}
        data-slot="holo-card"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={style}
        className={cn(
          "tl-frame group/holo relative isolate overflow-hidden text-(length:--tl-text-body) leading-(--tl-leading)",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,border-color] duration-250 will-change-transform data-active:border-(--tl-wash-line) data-active:duration-100 motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            className="pointer-events-none absolute inset-[5px] z-10 rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-wash-line) opacity-0 transition-opacity duration-200 group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
