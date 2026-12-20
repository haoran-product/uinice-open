"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Sage Botanica
 * Asymmetric 41px bottom-left leaf-cut botanical card (`.sb-leaf-cut`) paired with Sage Botanica's decorative
 * right-edge parabolic scoop bay (`rounded-l-[82px] bg-(--sb-scoop)/45`) and a pointer-tracking translucent
 * sage dew-ring sheen. Static under `prefers-reduced-motion` and touch input.
 */
const DEW_SHEEN = [
  "radial-gradient(circle at var(--sb-holo-x) var(--sb-holo-y), color-mix(in oklab, var(--sb-brand) 16%, transparent) 0%, color-mix(in oklab, var(--sb-scoop) 22%, transparent) 28%, transparent 60%)",
  "linear-gradient(125deg, transparent 26%, color-mix(in oklab, var(--card) 30%, transparent) calc(var(--sb-holo-x) * 0.55 + 22%), transparent 74%)",
].join(", ")

function HoloCard({
  className,
  maxTilt = 6,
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
    el.style.setProperty("--sb-holo-rx", `${((0.5 - y) * 2 * maxTilt).toFixed(2)}deg`)
    el.style.setProperty("--sb-holo-ry", `${((x - 0.5) * 2 * maxTilt).toFixed(2)}deg`)
    el.style.setProperty("--sb-holo-x", `${(x * 100).toFixed(1)}%`)
    el.style.setProperty("--sb-holo-y", `${(y * 100).toFixed(1)}%`)
    el.dataset.active = ""
  }
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const el = ref.current
    if (!el) return
    el.style.setProperty("--sb-holo-rx", "0deg")
    el.style.setProperty("--sb-holo-ry", "0deg")
    delete el.dataset.active
  }

  return (
    <div data-slot="holo-card-scene" className="[perspective:960px]">
      <div
        ref={ref}
        data-slot="holo-card"
        onPointerMove={move}
        onPointerLeave={leave}
        style={{ "--sb-holo-x": "50%", "--sb-holo-y": "50%", ...style } as React.CSSProperties}
        className={cn(
          "sb-leaf-cut group/holo relative isolate overflow-hidden rounded-[14px] rounded-bl-[41px] bg-(--sb-leaf) p-[19px] text-[14px] text-(--sb-leaf-ink) shadow-none",
          "[transform:rotateX(var(--sb-holo-rx,0deg))_rotateY(var(--sb-holo-ry,0deg))] transition-transform duration-[420ms] ease-(--sb-ease) will-change-transform data-active:duration-[120ms] motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-[56px] rounded-l-[82px] bg-(--sb-scoop)/45"
        />
        <div className="relative z-[1]">{children}</div>
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            style={{ backgroundImage: DEW_SHEEN }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-[280ms] ease-(--sb-ease) group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
