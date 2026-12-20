/**
 * Map · Linen Echo
 * Minimal dotted geographic listener distribution matrix framed in a 16px optical-ring card
 * (.le-ring-card) with square coordinate markers and Fragment Mono telemetry tooltips.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type MapMarker = {
  id?: string
  label: string
  lat: number
  lng: number
  value?: React.ReactNode
  pulse?: boolean
  size?: number | string
  color?: 1 | 2 | 3 | 4 | 5 | "primary" | "accent" | "success" | "warning" | "danger" | string
}

function inLand(col: number, row: number) {
  const nAmer = col >= 4 && col <= 15 && row >= 4 && row <= 12 && !(col < 7 && row > 9)
  const sAmer = col >= 11 && col <= 16 && row >= 13 && row <= 20
  const europe = col >= 22 && col <= 30 && row >= 4 && row <= 9
  const africa = col >= 21 && col <= 30 && row >= 10 && row <= 18
  const asia = col >= 30 && col <= 43 && row >= 4 && row <= 14
  const oceania = col >= 38 && col <= 44 && row >= 16 && row <= 20
  return nAmer || sAmer || europe || africa || asia || oceania
}

function markerColor(c?: MapMarker["color"]) {
  if (c === "success") return "var(--le-ok)"
  if (c === "warning") return "var(--le-warn)"
  if (c === "danger" || c === "destructive") return "var(--le-bad)"
  if (c === "accent") return "var(--le-focus-blue)"
  return typeof c === "string" && c.startsWith("#") ? c : "var(--primary)"
}

function project(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 480
  const y = ((90 - lat) / 180) * 240
  return { x, y }
}

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "Regional listener map",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { markers?: MapMarker[] }) {
  const dots = React.useMemo(() => {
    const out: Array<{ cx: number; cy: number }> = []
    for (let r = 2; r < 22; r++) {
      for (let c = 2; c < 46; c++) {
        if (inLand(c, r)) out.push({ cx: c * 10 + 5, cy: r * 10 + 5 })
      }
    }
    return out
  }, [])

  return (
    <div
      data-slot="map"
      className={cn("le-ring-card relative overflow-hidden p-[16px] font-le-sans", className)}
      {...props}
    >
      <svg viewBox="0 0 480 240" className="h-auto w-full" role="img" aria-label={ariaLabel}>
        {dots.map((d, i) => (
          <rect
            key={i}
            x={d.cx - 1.5}
            y={d.cy - 1.5}
            width={3}
            height={3}
            rx={1}
            fill="var(--le-edge-strong)"
          />
        ))}
        {markers.map((m, i) => {
          const p = project(m.lat, m.lng)
          const fill = markerColor(m.color)
          const sz = typeof m.size === "number" ? m.size : 8
          return (
            <g key={m.id ?? `${m.label}-${i}`}>
              <rect
                x={p.x - sz / 2}
                y={p.y - sz / 2}
                width={sz}
                height={sz}
                rx={2}
                fill={fill}
              />
              <text
                x={p.x + sz / 2 + 5}
                y={p.y + 3}
                fill="var(--foreground)"
                fontSize={9.5}
                fontFamily="var(--le-mono)"
              >
                {m.label}
                {m.value !== undefined ? ` · ${m.value}` : ""}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export { DotMap as Map, type MapMarker }
