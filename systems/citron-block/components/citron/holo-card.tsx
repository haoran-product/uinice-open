"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Citron Block
 * Neo-brutal tilt card (`.cb-block`): 2px solid black border, 5px corners, 4px hard black shadow
 * that lifts to a 6px modal shadow while active, with a crisp citron-band diagonal specular sweep.
 * Still under `prefers-reduced-motion`.
 */
const SHEEN = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in oklab, var(--primary) 26%, transparent), transparent 48%)",
  "linear-gradient(125deg, transparent 36%, color-mix(in oklab, var(--primary) 16%, transparent) calc(var(--holo-x) * 0.55 + 22%), transparent 68%)",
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
  maxTilt?: number
  sheen?: boolean
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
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
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const el = ref.current
    if (!el) return
    el.style.setProperty("--holo-rx", "0deg")
    el.style.setProperty("--holo-ry", "0deg")
    delete el.dataset.active
  }

  return (
    <div data-slot="holo-card-scene" className="[perspective:900px]">
      <div
        ref={ref}
        data-slot="holo-card"
        onPointerMove={move}
        onPointerLeave={leave}
        style={{ "--holo-x": "50%", "--holo-y": "50%", ...style } as React.CSSProperties}
        className={cn(
          "cb-block group/holo relative isolate overflow-hidden bg-card text-[14px] leading-[20px] font-medium text-card-foreground",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,box-shadow] duration-200 ease-cb will-change-transform data-active:shadow-cb-modal data-active:duration-100 motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            style={{ backgroundImage: SHEEN }}
            className="pointer-events-none absolute inset-0 z-10 rounded-(--cb-radius) opacity-0 transition-opacity duration-150 group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
