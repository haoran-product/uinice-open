"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Carbon Edge
 * 0px razor-sharp Carbon Tile (.ce-tile-raised) crowned with a 3px IBM Blue top rail that tilts subtly toward the pointer with a machined neutral specular sheen. Static under prefers-reduced-motion and touch input.
 *   <HoloCard className="w-72 p-4"><b>Pro member</b><span className="ce-meta ce-num">MM-0042</span></HoloCard>
 */
const SHEEN = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in oklab, var(--ce-brand) 10%, transparent), transparent 55%)",
  "linear-gradient(115deg, transparent 30%, color-mix(in oklab, var(--foreground) 6%, transparent) calc(var(--holo-x) * 0.6 + 20%), transparent 75%)",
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
  /** Largest tilt in degrees. */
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
          "ce-tile-raised group/holo relative isolate overflow-hidden rounded-none border border-(--ce-rule) border-t-[3px] border-t-(--ce-brand) bg-(--ce-layer-01) p-4 font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] text-card-foreground",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,border-color] duration-200 ease-ce will-change-transform hover:border-(--ce-rule-strong) data-active:duration-75 motion-reduce:transform-none motion-reduce:transition-none",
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
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-150 ease-ce group-data-active/holo:opacity-100 motion-reduce:hidden"
          />
        )}
      </div>
    </div>
  )
}

export { HoloCard }
