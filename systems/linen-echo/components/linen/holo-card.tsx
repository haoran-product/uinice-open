"use client"

/**
 * HoloCard · Linen Echo
 * Subtle 24px showcase banner card (.le-banner-card) with restrained pointer-tracked specular
 * linen light sheen for featured narrator collections and exhibition spotlights.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function HoloCard({
  className,
  maxTilt = 6,
  sheen = true,
  children,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  maxTilt?: number
  sheen?: boolean
}) {
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / Math.max(1, r.width)
    const py = (e.clientY - r.top) / Math.max(1, r.height)
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  function handleLeave() {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
  }

  return (
    <div
      data-slot="holo-card"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        ...style,
      }}
      className={cn(
        "le-banner-card relative overflow-hidden p-[20px] font-le-sans transition-transform duration-[150ms] ease-(--le-ease)",
        className
      )}
      {...props}
    >
      {sheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-[150ms]"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0,0,0,0.045), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export { HoloCard }
