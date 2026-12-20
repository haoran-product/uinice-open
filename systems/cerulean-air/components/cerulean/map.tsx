"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Cerulean Air
 * Measured from Cerulean Air's Accounts-by-region card: 24px-rounded sunken sky-mist sea canvas (--ca-sunken) with subtle
 * white coordinate graticules, dot-matrix continents, glowing cerulean pin halos, floating ocean-ink .ca-callout-pill
 * tooltips, and interactive sunken region legend pills beneath the map.
 */
type MapMarker = {
  id: string
  lat: number
  lng: number
  label: React.ReactNode
  value?: React.ReactNode
  color?: 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive"
  pulse?: boolean
  size?: number
}

// Compact run-length [startCol, endCol] land spans per latitude row (72 × 32 equirectangular dot matrix).
const LAND_RUNS: [number, number][][] = [
  [[13, 20], [22, 31], [38, 40], [55, 56]],
  [[11, 16], [18, 20], [24, 31], [50, 60]],
  [[0, 0], [3, 17], [19, 22], [25, 30], [39, 43], [45, 71]],
  [[0, 1], [3, 18], [20, 22], [26, 27], [31, 32], [38, 71]],
  [[3, 17], [20, 22], [37, 70]],
  [[9, 18], [20, 23], [34, 35], [37, 63], [67, 67]],
  [[10, 24], [34, 64]],
  [[11, 23], [35, 63]],
  [[11, 21], [34, 36], [38, 41], [43, 62], [64, 64]],
  [[11, 20], [34, 35], [40, 59], [61, 61]],
  [[12, 20], [34, 38], [43, 59], [62, 63]],
  [[13, 19], [34, 60]],
  [[14, 16], [33, 59]],
  [[15, 16], [18, 18], [20, 20], [32, 47], [50, 58]],
  [[16, 18], [32, 46], [50, 52], [55, 57], [60, 60]],
  [[18, 18], [21, 21], [33, 45], [51, 51], [55, 57], [60, 60]],
  [[19, 23], [33, 45], [60, 60]],
  [[20, 25], [37, 45], [55, 56], [58, 59]],
  [[20, 26], [38, 44], [56, 56], [58, 60], [62, 63]],
  [[20, 28], [38, 43], [63, 64]],
  [[20, 28], [38, 43], [64, 64]],
  [[21, 28], [38, 43], [45, 45], [61, 64]],
  [[22, 27], [38, 43], [45, 45], [60, 65]],
  [[22, 27], [39, 42], [45, 45], [59, 65]],
  [[22, 26], [39, 42], [59, 66]],
  [[22, 25], [39, 41], [59, 66]],
  [[21, 24], [64, 65]],
  [[21, 23], [65, 65]],
  [[21, 22], [69, 70]],
  [[21, 22]],
  [[21, 21]],
  [],
]

const COLS = 72
const ROWS = LAND_RUNS.length
const LAT_TOP = 80
const LAT_SPAN = 140

const LAND_DOTS = (() => {
  const r = 0.34
  let d = ""
  LAND_RUNS.forEach((spans, y) => {
    for (const [start, end] of spans) {
      for (let x = start; x <= end; x++) {
        const cx = x + 0.5 - r
        const cy = y + 0.5
        d += `M${cx} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
      }
    }
  })
  return d
})()

const toneColor: Record<string, string> = {
  success: "var(--ca-up)",
  warning: "var(--ca-warn)",
  destructive: "var(--ca-down)",
}

const resolveColor = (c: MapMarker["color"] = 1) =>
  typeof c === "number" ? `var(--chart-${c})` : toneColor[c]

const project = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * COLS,
  y: ((LAT_TOP - Math.max(-60, Math.min(LAT_TOP, lat))) / LAT_SPAN) * ROWS,
})

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "Regional activity map",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { markers?: MapMarker[] }) {
  const [hot, setHot] = React.useState<string | null>(null)
  const active = markers.find((m) => m.id === hot)
  const at = active && project(active.lat, active.lng)

  return (
    <div
      data-slot="map"
      className={cn("grid w-full gap-[12px] rounded-[24px] bg-(--ca-sunken) p-[16px]", className)}
      {...props}
    >
      <div className="relative w-full overflow-hidden rounded-[16px] bg-(--ca-sunken)">
        <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
          {[8, 16, 24].map((gy) => (
            <line key={`h-${gy}`} x1={0} y1={gy} x2={COLS} y2={gy} stroke="var(--card)" strokeOpacity={0.6} strokeWidth={0.14} />
          ))}
          {[18, 36, 54].map((gx) => (
            <line key={`v-${gx}`} x1={gx} y1={0} x2={gx} y2={ROWS} stroke="var(--card)" strokeOpacity={0.6} strokeWidth={0.14} />
          ))}
          <path d={LAND_DOTS} className="fill-(--ca-line-strong)/70" />
          {markers.map((m) => {
            const p = project(m.lat, m.lng)
            const r = m.size ?? 0.68
            const isHot = m.id === hot
            const accessible = [m.label, m.value].filter((v) => typeof v === "string" || typeof v === "number").join(", ")
            return (
              <g
                key={m.id}
                tabIndex={0}
                role="button"
                aria-label={accessible || m.id}
                data-slot="map-marker"
                onPointerEnter={() => setHot(m.id)}
                onPointerLeave={() => setHot((h) => (h === m.id ? null : h))}
                onFocus={() => setHot(m.id)}
                onBlur={() => setHot((h) => (h === m.id ? null : h))}
                className="cursor-pointer outline-none [&:focus-visible>circle:last-child]:stroke-ring"
                style={{ color: resolveColor(m.color) }}
              >
                {m.pulse && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r}
                    fill="currentColor"
                    className="ca-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                  />
                )}
                <circle cx={p.x} cy={p.y} r={isHot ? r * 2.3 : r * 1.5} fill="currentColor" fillOpacity={isHot ? 0.24 : 0.12} />
                <circle cx={p.x} cy={p.y} r={r * 2.5} fill="transparent" />
                <circle cx={p.x} cy={p.y} r={r} fill="currentColor" stroke="var(--card)" strokeWidth={0.28} />
              </g>
            )
          })}
        </svg>
        {active && at && (
          <div
            role="tooltip"
            data-slot="map-tooltip"
            className="ca-callout-pill pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap shadow-ca-dock"
            style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
          >
            <span className="size-[8px] shrink-0 rounded-full" style={{ background: resolveColor(active.color) }} aria-hidden />
            <span className="font-normal">{active.label}</span>
            {active.value && <span className="font-ca-display font-light opacity-85 tabular-nums">{active.value}</span>}
          </div>
        )}
      </div>

      {markers.length > 0 && (
        <div className="flex flex-wrap items-center gap-[8px]">
          {markers.slice(0, 6).map((m) => {
            const selected = m.id === hot
            return (
              <button
                key={m.id}
                type="button"
                onPointerEnter={() => setHot(m.id)}
                onPointerLeave={() => setHot((h) => (h === m.id ? null : h))}
                onFocus={() => setHot(m.id)}
                onBlur={() => setHot((h) => (h === m.id ? null : h))}
                className={cn(
                  "ca-pill-tag cursor-pointer bg-card text-foreground transition-colors outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring",
                  selected && "bg-foreground text-background"
                )}
              >
                <span className="size-[7px] shrink-0 rounded-full" style={{ background: resolveColor(m.color) }} aria-hidden />
                <span>{m.label}</span>
                {m.value && <span className="font-ca-display font-light opacity-80 tabular-nums">{m.value}</span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
