"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Cyanotype Plan
 * Interactive tilting cyanotype specification plate (.hb-board + dual-tier .hb-grid-major) with an inner
 * dashed drafting calibration hairline and blueprint-cyan optical refraction sheen following the pointer.
 * Respects `prefers-reduced-motion` and touch pointers.
 *   <HoloCard className="w-[296px] p-[20px]"><b>Blueprint license</b><span className="font-hb-mono">CP-0042</span></HoloCard>
 */
const BLUEPRINT_SHEEN = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in oklab, var(--hb-brand) 16%, transparent), transparent 52%)",
  "linear-gradient(122deg, transparent 26%, color-mix(in oklab, var(--hb-hero-border) 14%, transparent) calc(var(--holo-x) * 0.55 + 22%), transparent 72%)",
].join(", ")

function HoloCard({
  className,
  maxTilt = 6.5,
  sheen = true,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: React.ComponentProps<"div"> & {
  maxTilt?: number
  sheen?: boolean
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const el = ref.current
    if (!el || e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty("--holo-rx", `${((0.5 - y) * 2 * maxTilt).toFixed(2)}deg`)
    el.style.setProperty("--holo-ry", `${((x - 0.5) * 2 * maxTilt).toFixed(2)}deg`)
    el.style.setProperty("--holo-x", `${(x * 100).toFixed(1)}%`)
    el.style.setProperty("--holo-y", `${(y * 100).toFixed(1)}%`)
    el.dataset.active = ""
  }
  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const el = ref.current
    if (!el) return
    el.style.setProperty("--holo-rx", "0deg")
    el.style.setProperty("--holo-ry", "0deg")
    delete el.dataset.active
  }

  return (
    <div data-slot="holo-card-scene" className="[perspective:1020px]">
      <div
        ref={ref}
        data-slot="holo-card"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ "--holo-x": "50%", "--holo-y": "50%", ...style } as React.CSSProperties}
        className={cn(
          "hb-node hb-grid-major group/holo relative isolate overflow-hidden rounded-(--hb-r-board) font-hb-sans text-[14px] leading-[20px]",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,border-color,box-shadow] duration-350 ease-(--hb-ease) will-change-transform data-active:border-primary data-active:shadow-(--hb-float) data-active:duration-(--hb-quick) motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        <span
          aria-hidden
          className="hb-zone pointer-events-none absolute inset-[7px] bg-transparent"
        />
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            style={{ backgroundImage: BLUEPRINT_SHEEN }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-(--hb-quick) ease-(--hb-ease) group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
