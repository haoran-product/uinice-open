"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Cerulean Air
 * Borderless 28px interactive tilt card (white or cerulean .ca-atmos with tone="atmos") swept by an airy
 * atmospheric cerulean light sheen following the pointer, resting calmly under reduced motion and touch input.
 */
const SHEEN_LIGHT = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in oklab, var(--ca-cerulean) 15%, transparent), transparent 58%)",
  "linear-gradient(125deg, transparent 28%, color-mix(in oklab, var(--ca-atmos-to) 9%, transparent) calc(var(--holo-x) * 0.6 + 18%), transparent 74%)",
].join(", ")

const SHEEN_ATMOS = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), rgb(255 255 255 / 0.24), transparent 55%)",
  "linear-gradient(125deg, transparent 26%, rgb(255 255 255 / 0.14) calc(var(--holo-x) * 0.6 + 18%), transparent 74%)",
].join(", ")

function HoloCard({
  className,
  tone = "default",
  maxTilt = 7,
  sheen = true,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: React.ComponentProps<"div"> & {
  tone?: "default" | "atmos"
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
    <div data-slot="holo-card-scene" className="[perspective:960px]">
      <div
        ref={ref}
        data-slot="holo-card"
        data-tone={tone}
        onPointerMove={move}
        onPointerLeave={leave}
        style={{ "--holo-x": "50%", "--holo-y": "50%", ...style } as React.CSSProperties}
        className={cn(
          "group/holo relative isolate overflow-hidden rounded-[28px] px-[24px] py-[22px] text-[14px]",
          tone === "atmos" ? "ca-atmos text-white shadow-ca-dock" : "bg-card text-card-foreground shadow-ca-soft",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-transform duration-500 ease-ca will-change-transform data-active:duration-100 motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            style={{ backgroundImage: tone === "atmos" ? SHEEN_ATMOS : SHEEN_LIGHT }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
