"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Helve Foundry
 * Swiss cartographic specimen plate: 72 × 32 land grid in --ha-well ink crossed by hairline equator and prime
 * meridian guides, square-cut data markers (chart-1…5 or semantic status), and a reversed carbon placard
 * tooltip (.ha-plate) showing label and IBM Plex Mono tabular figure.
 *   <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 licenses", color: 1, pulse: true }]} />
 */
type MapMarker = {
  id: string
  lat: number
  lng: number
  label: React.ReactNode
  /** Second line in the tooltip, e.g. "1,284 licenses". */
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
  const s = 0.56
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

const statusTone: Record<string, string> = { success: "var(--ha-success)", warning: "var(--ha-warning)", destructive: "var(--destructive)" }
const markerColor = (c: MapMarker["color"] = 1) => (typeof c === "number" ? `var(--chart-${c})` : statusTone[c])
const project = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * COLS,
  y: ((LAT_TOP - Math.max(-60, Math.min(LAT_TOP, lat))) / LAT_SPAN) * ROWS,
})

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "World specimen map",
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
      className={cn(
        "ha-callout-plate relative w-full overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card shadow-none",
        className
      )}
      {...props}
    >
      <div className="ha-window-bar h-[34px] justify-between ha-strip px-[12px]">
        <span className="flex items-center gap-[8px]">
          <span className="ha-index font-ha-mono text-[10px] text-(--ha-dim)">
            GRID · {COLS}×{ROWS}
          </span>
        </span>
        <span className="ha-num font-ha-mono text-[10px] text-(--ha-dim)">
          {active ? `${active.lat.toFixed(1)}°, ${active.lng.toFixed(1)}°` : `${markers.length} POINTS`}
        </span>
      </div>
      <div className="relative p-[12px]">
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <line x1={0} y1={eqY} x2={COLS} y2={eqY} stroke="var(--ha-hair)" strokeWidth={0.14} strokeDasharray="0.8 0.8" />
        <line x1={merX} y1={0} x2={merX} y2={ROWS} stroke="var(--ha-hair)" strokeWidth={0.14} strokeDasharray="0.8 0.8" />
        <path d={CELLS} className="fill-(--ha-well)" />
        {markers.map((m) => {
          const p = project(m.lat, m.lng)
          const r = m.size ?? 0.62
          const box = r * 1.9
          const desc = [m.label, m.value].filter((v) => typeof v === "string" || typeof v === "number").join(", ")
          return (
            <g
              key={m.id}
              tabIndex={0}
              role="button"
              aria-label={desc || m.id}
              data-slot="map-marker"
              onPointerEnter={() => setHot(m.id)}
              onPointerLeave={() => setHot((h) => (h === m.id ? null : h))}
              onFocus={() => setHot(m.id)}
              onBlur={() => setHot((h) => (h === m.id ? null : h))}
              className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-primary"
              style={{ color: markerColor(m.color) }}
            >
              {m.pulse && (
                <rect
                  x={p.x - box / 2}
                  y={p.y - box / 2}
                  width={box}
                  height={box}
                  fill="currentColor"
                  className="ha-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
              <rect
                x={p.x - box / 2}
                y={p.y - box / 2}
                width={box}
                height={box}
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
          className="ha-plate pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+12px)] gap-[2px] rounded-(--ha-ctl-r) px-[12px] py-[7px] text-[12px] leading-[16px] whitespace-nowrap"
          style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
        >
          <span className="font-medium text-(--ha-plate-ink)">{active.label}</span>
          {active.value && <span className="ha-num font-ha-mono text-[11px] text-(--ha-plate-dim)">{active.value}</span>}
        </div>
      )}
      </div>
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
