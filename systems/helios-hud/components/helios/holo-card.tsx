"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HoloCard · Helios HUD
 * Targeting card: a 1.5px-framed panel with four corner brackets and TR+BL 9px chamfers that tilts toward the pointer.
 * While the pointer is over it, a 1px cyan crosshair tracks the pointer, 1px scanlines fade in, and a mono readout
 * in the top-right corner shows the lock position (X 062 · Y 031). The sheen is the foreground at a few percent, never a rainbow.
 * Padding is the 20px tile pad; set your own with className. `sheen={false}` keeps the tilt and drops crosshair, scanlines and readout.
 * Still under `prefers-reduced-motion` (no tilt, no crosshair) and for touch.
 *   <HoloCard className="w-72"><b>Pro member</b><span className="font-hh-mono tabular-nums">MM-0042</span></HoloCard>
 */
// a faint spot under the pointer; the foreground at a few percent so it reads the same in both themes
const SHEEN = [
  "radial-gradient(circle at var(--holo-x) var(--holo-y), color-mix(in oklab, var(--foreground) 9%, transparent), transparent 55%)",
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
  const ref = React.useRef<HTMLDivElement>(null)
  const readout = React.useRef<HTMLSpanElement>(null)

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
    if (readout.current) {
      const pad = (n: number) => String(Math.round(n * 100)).padStart(3, "0")
      readout.current.textContent = `X ${pad(x)} · Y ${pad(y)}`
    }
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
          "group/holo hh-brackets relative isolate overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card p-(--hh-pad-tile) font-hh-sans text-hh-body text-card-foreground",
          "[transform:rotateX(var(--holo-rx,0deg))_rotateY(var(--holo-ry,0deg))] transition-[transform,border-color] duration-500 ease-hh will-change-transform data-active:border-(--hh-cyan) data-active:duration-100 motion-reduce:transform-none motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
        {sheen && (
          <span
            aria-hidden
            data-slot="holo-card-sheen"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-(--hh-hover) group-data-active/holo:opacity-100 motion-reduce:hidden"
          >
            <span className="hh-scan absolute inset-0" />
            <span className="absolute inset-0" style={{ backgroundImage: SHEEN }} />
            <span className="absolute inset-x-0 top-(--holo-y) h-(--hh-hair) bg-(--hh-cyan) opacity-60" />
            <span className="absolute inset-y-0 left-(--holo-x) w-(--hh-hair) bg-(--hh-cyan) opacity-60" />
            <span className="absolute top-(--holo-y) left-(--holo-x) size-(--hh-dot) -translate-1/2 border-(length:--hh-frame) border-(--hh-cyan)" />
            <span
              ref={readout}
              data-slot="holo-card-readout"
              className="absolute top-(--hh-gap-led) right-(--hh-pad-chip) font-hh-mono text-hh-micro tracking-[0.06em] text-(--hh-cyan) tabular-nums uppercase"
            />
          </span>
        )}
      </div>
    </div>
  )
}

export { HoloCard }
