"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Helios HUD
 * Tactical sector matrix world map inside a dashed viewport frame (.hh-viewport-frame + .hh-scan) with a top
 * mono coordinate bar. Renders square land cells (no circular dots), square crosshair target reticles, and an
 * unclipped bracketed popover tooltip on hover/focus.
 * Usage: <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 orders", color: 1, pulse: true }]} />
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
  /** Marker half-size in grid cells (default 0.62). */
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

const CELLS = (() => {
  const s = 0.64
  const off = (1 - s) / 2
  let d = ""
  LAND.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== "#") continue
      d += `M${(x + off).toFixed(2)} ${(y + off).toFixed(2)}h${s}v${s}h-${s}Z`
    }
  })
  return d
})()

const status: Record<string, string> = { success: "var(--hh-success)", warning: "var(--hh-warning)", destructive: "var(--destructive)" }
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
    <div
      data-slot="map"
      className={cn("hh-viewport-frame relative grid w-full bg-card", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
        <span className="text-cyan">GEO // SECTOR MATRIX ({markers.length} NODES)</span>
        <span className="text-(--hh-brand-text) tabular-nums">
          {active ? `${active.lat.toFixed(2)}°N ${active.lng.toFixed(2)}°E` : "GRID 5° × 5°"}
        </span>
      </div>

      <div className="hh-scan relative p-(--hh-pad-chip)">
        <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
          <line x1="0" y1={ROWS / 2} x2={COLS} y2={ROWS / 2} stroke="var(--border)" strokeWidth={0.12} strokeDasharray="0.8 1.2" />
          <line x1={COLS / 2} y1="0" x2={COLS / 2} y2={ROWS} stroke="var(--border)" strokeWidth={0.12} strokeDasharray="0.8 1.2" />
          <path d={CELLS} className="fill-surface-3" />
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
                className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-ring"
                style={{ color: colorOf(m.color) }}
              >
                {m.pulse && (
                  <rect
                    x={p.x - r * 1.8}
                    y={p.y - r * 1.8}
                    width={r * 3.6}
                    height={r * 3.6}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={0.22}
                    className="hh-ping motion-reduce:hidden"
                  />
                )}
                <line x1={p.x - r * 2.2} y1={p.y} x2={p.x + r * 2.2} y2={p.y} stroke="currentColor" strokeWidth={0.18} strokeOpacity={0.55} />
                <line x1={p.x} y1={p.y - r * 2.2} x2={p.x} y2={p.y + r * 2.2} stroke="currentColor" strokeWidth={0.18} strokeOpacity={0.55} />
                <rect x={p.x - r * 2.4} y={p.y - r * 2.4} width={r * 4.8} height={r * 4.8} fill="transparent" />
                <rect
                  x={p.x - r}
                  y={p.y - r}
                  width={r * 2}
                  height={r * 2}
                  fill="currentColor"
                  stroke="var(--card)"
                  strokeWidth={0.24}
                />
              </g>
            )
          })}
        </svg>
        {active && at && (
          <div
            role="tooltip"
            data-slot="map-tooltip"
            className="hh-brackets pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+12px)] gap-0.5 rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-meta tracking-[0.06em] uppercase whitespace-nowrap text-popover-foreground shadow-hh-overlay"
            style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
          >
            <span className="font-bold text-(--hh-brand-text)">{active.label}</span>
            {active.value && <span className="text-hh-micro text-muted-foreground tabular-nums">{active.value}</span>}
          </div>
        )}
      </div>
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
