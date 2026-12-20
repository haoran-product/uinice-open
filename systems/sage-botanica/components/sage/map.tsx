"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Sage Botanica
 * Botanical world map framed inside Sage Botanica's asymmetric 41px leaf-cut wash (`.sb-leaf-cut`), plotted with
 * rounded botanical land tiles in `--sb-scoop`, double-ring pulsing sage markers, and a floating `.sb-canopy`
 * leaf-cut popover tooltip carrying uppercase spec labels and Outfit tabular values.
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

const LAND_TILES = (() => {
  const s = 0.58
  const half = s / 2
  const r = 0.16
  let d = ""
  LAND.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== "#") continue
      const lx = +(x + 0.5 - half).toFixed(2)
      const ty = +(y + 0.5 - half).toFixed(2)
      const inner = +(s - 2 * r).toFixed(2)
      d += `M${+(lx + r).toFixed(2)} ${ty}h${inner}q${r} 0 ${r} ${r}v${inner}q0 ${r} ${-r} ${r}h${-inner}q${-r} 0 ${-r} ${-r}v${-inner}q0 ${-r} ${r} ${-r}Z`
    }
  })
  return d
})()

const status: Record<string, string> = {
  success: "var(--sb-success)",
  warning: "var(--sb-warning)",
  destructive: "var(--destructive)",
}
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
      className={cn(
        "sb-leaf-cut relative w-full overflow-visible rounded-[14px] rounded-bl-[41px] border border-(--sb-vein) bg-(--sb-leaf)/45 px-[19px] py-[16px]",
        className
      )}
      {...props}
    >
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <path d={LAND_TILES} className="fill-(--sb-scoop)" />
        {markers.map((m) => {
          const p = project(m.lat, m.lng)
          const r = m.size ?? 0.72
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
              className="cursor-pointer outline-none [&:focus-visible>circle:last-child]:stroke-ring"
              style={{ color: colorOf(m.color) }}
            >
              {m.pulse && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r}
                  fill="currentColor"
                  className="sb-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
              <circle cx={p.x} cy={p.y} r={r * 1.65} fill="currentColor" fillOpacity={0.22} />
              <circle cx={p.x} cy={p.y} r={r} fill="currentColor" stroke="var(--card)" strokeWidth={0.28} />
            </g>
          )
        })}
      </svg>
      {active && at && (
        <div
          role="tooltip"
          data-slot="map-tooltip"
          className="sb-canopy pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+14px)] gap-[3px] rounded-[14px] rounded-bl-[24px] border border-(--sb-vein) bg-popover px-[13px] py-[8px] whitespace-nowrap text-popover-foreground shadow-sb-canopy"
          style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
        >
          <span className="sb-spec-label text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-brand-text)">
            {active.label}
          </span>
          {active.value && (
            <span className="font-sb-display text-[14px] leading-none font-semibold text-foreground tabular-nums">
              {active.value}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
