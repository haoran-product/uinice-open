"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Cyanotype Plan
 * Blueprint cartographic dot-matrix projection (72 × 32 mask, 80°N–60°S) framed inside a dashed schematic plate
 * with 0.5px latitude/meridian graticule hairlines, corner coordinate stamps, hollow beacon rings, and an .hb-overlay tooltip.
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

const status: Record<string, string> = { success: "var(--hb-success)", warning: "var(--hb-warning)", destructive: "var(--destructive)" }
const colorOf = (c: MapMarker["color"] = 1) => (typeof c === "number" ? `var(--chart-${c})` : status[c])
const project = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * COLS,
  y: ((LAT_TOP - Math.max(-60, Math.min(LAT_TOP, lat))) / LAT_SPAN) * ROWS,
})

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "Blueprint world projection",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { markers?: MapMarker[] }) {
  const [hot, setHot] = React.useState<string | null>(null)
  const active = markers.find((m) => m.id === hot)
  const at = active && project(active.lat, active.lng)
  const eqY = project(0, 0).y
  const merX = project(0, 0).x

  return (
    <div
      data-slot="map"
      className={cn("hb-board relative w-full overflow-hidden", className)}
      {...props}
    >
      <div className="hb-chrome" aria-hidden>
        <span className="hb-coord">Datum Grid</span>
        <span className="hb-coord">80°N · 180°W · Equirectangular</span>
      </div>
      <div className="hb-grid relative w-full p-(--hb-pad-zone)">
        <div className="hb-zone relative w-full p-(--hb-gap-item)">
          <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
            <line x1={0} y1={eqY} x2={COLS} y2={eqY} stroke="var(--hb-hair)" strokeWidth={0.14} strokeDasharray="0.9 0.9" />
            <line x1={merX} y1={0} x2={merX} y2={ROWS} stroke="var(--hb-hair)" strokeWidth={0.14} strokeDasharray="0.9 0.9" />
            <path d={DOTS} className="fill-(--hb-well-deep)" />
            {markers.map((m) => {
              const p = project(m.lat, m.lng)
              const r = m.size ?? 0.65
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
                  className="cursor-pointer outline-none [&:focus-visible>circle:last-child]:stroke-primary"
                  style={{ color: colorOf(m.color) }}
                >
                  {m.pulse && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={r * 1.75}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={0.18}
                      strokeOpacity={0.45}
                    />
                  )}
                  <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
                  <circle cx={p.x} cy={p.y} r={r} fill="var(--card)" stroke="currentColor" strokeWidth={0.34} />
                </g>
              )
            })}
          </svg>
          {active && at && (
            <div
              role="tooltip"
              data-slot="map-tooltip"
              className="hb-plate pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+12px)] gap-[3px] rounded-(--hb-r-ctl) px-[10px] py-[6px] text-[12px] leading-[16px] whitespace-nowrap shadow-(--hb-float)"
              style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
            >
              <span className="font-hb-display font-semibold">{active.label}</span>
              {active.value && <span className="hb-coord text-(--hb-hero-muted)">{active.value}</span>}
              <i aria-hidden className="absolute -bottom-[5px] left-1/2 size-[8px] -translate-x-1/2 rotate-45 border-r border-b border-(--hb-hero-border) bg-(--hb-hero-bg)" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
