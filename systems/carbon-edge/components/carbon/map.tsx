"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Carbon Edge
 * 72 × 32 dot-matrix world map rendered as a single SVG path on a flat Carbon surface (`--ce-rule-subtle` landmass dots).
 * Data markers carry Carbon chart/status hues (`chart-1`…`5`, `success`, `warning`, `destructive`) with optional reduced-motion-safe pulse.
 * Hovering or focusing a marker displays a high-contrast Carbon `.ce-notice-hc` tooltip (`rounded-none`, `shadow-ce-float`, tabular value).
 *   <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 orders", color: 1, pulse: true }]} />
 */
type MapMarker = {
  id: string
  lat: number
  lng: number
  label: React.ReactNode
  /** Second line in the tooltip, e.g. "1,284 orders". */
  value?: React.ReactNode
  color?: 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive"
  pulse?: boolean
  /** Dot radius in grid cells (default 0.62). */
  size?: number
}

const LAND = [
  ".............########.##########......###..............##...............",
  "...........######.###...########..................###########...........",
  "#..###############.####..######........#####.###########################",
  "##.################.###...##...##.....##################################",
  "...###############..###..............##################################.",
  ".........##########.####..........##.###########################...#....",
  "..........###############.........###############################.......",
  "...........#############...........#############################........",
  "...........###########............###.####.####################.#.......",
  "...........##########.............##....####################.#..........",
  "............#########.............#####....#################..##........",
  ".............#######..............###########################...........",
  "..............###................###########################............",
  "...............##.#.#...........################..#########.............",
  "................###.............###############...###..###..#...........",
  "..................#..#...........#############.....#...###..#...........",
  "...................#####.........#############..............#...........",
  "....................######...........#########.........##.##............",
  "....................#######...........#######...........#.###.##........",
  "....................#########.........######...................##.......",
  "....................#########.........######....................#.......",
  ".....................########.........######.#...............####.......",
  "......................######..........######.#..............######......",
  "......................######...........####..#.............#######......",
  "......................#####............####................########.....",
  "......................####.............###.................########.....",
  ".....................####.......................................##......",
  ".....................###.........................................#......",
  ".....................##..............................................##.",
  ".....................##.................................................",
  ".....................#..................................................",
  "........................................................................",
]
const COLS = 72
const ROWS = LAND.length
const LAT_TOP = 80
const LAT_SPAN = 140

const DOTS = (() => {
  const r = 0.34
  let d = ""
  LAND.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== "#") continue
      const cx = x + 0.5 - r
      const cy = y + 0.5
      d += `M${cx} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
    }
  })
  return d
})()

const status: Record<string, string> = { success: "var(--ce-success)", warning: "var(--ce-warning)", destructive: "var(--destructive)" }
const colorOf = (c: MapMarker["color"] = 1) => (typeof c === "number" ? `var(--chart-${c})` : status[c])
const project = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * COLS,
  y: ((LAT_TOP - Math.max(-60, Math.min(LAT_TOP, lat))) / LAT_SPAN) * ROWS,
})

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "World map",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { markers?: MapMarker[] }) {
  const [hot, setHot] = React.useState<string | null>(null)
  const active = markers.find((m) => m.id === hot)
  const at = active && project(active.lat, active.lng)

  return (
    <div data-slot="map" className={cn("ce-tile relative w-full rounded-none border border-(--ce-rule) border-t-2 border-t-(--ce-brand) p-4 font-ce-sans", className)} {...props}>
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <line x1={0} y1={(LAT_TOP / LAT_SPAN) * ROWS} x2={COLS} y2={(LAT_TOP / LAT_SPAN) * ROWS} stroke="var(--ce-rule)" strokeWidth={0.18} strokeDasharray="0.6 0.6" />
        <line x1={COLS / 2} y1={0} x2={COLS / 2} y2={ROWS} stroke="var(--ce-rule)" strokeWidth={0.18} strokeDasharray="0.6 0.6" />
        <path d={DOTS} className="fill-(--ce-rule-subtle)" />
        {markers.map((m) => {
          const p = project(m.lat, m.lng)
          const r = m.size ?? 0.62
          const label = [m.label, m.value].filter((v) => typeof v === "string" || typeof v === "number").join(", ")
          return (
            <g
              key={m.id}
              tabIndex={0}
              role="button"
              aria-label={label || m.id}
              data-slot="map-marker"
              onPointerEnter={() => setHot(m.id)}
              onPointerLeave={() => setHot((h) => (h === m.id ? null : h))}
              onFocus={() => setHot(m.id)}
              onBlur={() => setHot((h) => (h === m.id ? null : h))}
              className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-(--ce-focus) [&:focus-visible>rect:last-child]:stroke-[0.35]"
              style={{ color: colorOf(m.color) }}
            >
              {m.pulse && (
                <rect
                  x={p.x - r}
                  y={p.y - r}
                  width={r * 2}
                  height={r * 2}
                  fill="currentColor"
                  className="ce-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
              <rect x={p.x - r} y={p.y - r} width={r * 2} height={r * 2} fill="currentColor" stroke="var(--ce-layer-01)" strokeWidth={0.22} />
            </g>
          )
        })}
      </svg>
      {active && at && (
        <div
          role="tooltip"
          data-slot="map-tooltip"
          className="ce-notice-hc pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+10px)] gap-0.5 rounded-none border-t-2 border-t-(--ce-brand) px-3 py-1.5 text-[12px] leading-[16px] tracking-[0.32px] whitespace-nowrap shadow-ce-float"
          style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
        >
          <span className="font-semibold text-(--ce-hc-fg)">{active.label}</span>
          {active.value && <span className="ce-meta font-ce-mono text-(--ce-hc-muted)">{active.value}</span>}
          <i aria-hidden className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-(--ce-hc-bg)" />
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
