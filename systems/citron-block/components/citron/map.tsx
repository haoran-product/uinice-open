"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Citron Block
 * Dot-matrix world map rendered in paper-deep ink with black-outlined data markers (chart-1…5 or semantic tones)
 * and a hard-shadowed neo-brutal citron tooltip (.cb-overlay) on pointer or keyboard focus.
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

const DOTS = (() => {
  const s = 0.62
  const half = s / 2
  let d = ""
  LAND.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== "#") continue
      const rx = (x + 0.5 - half).toFixed(2)
      const ry = (y + 0.5 - half).toFixed(2)
      d += `M${rx} ${ry}h${s}v${s}h-${s}Z`
    }
  })
  return d
})()

const status: Record<string, string> = { success: "var(--cb-ok)", warning: "var(--cb-warn)", destructive: "var(--cb-err-fill)" }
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
    <div data-slot="map" className={cn("relative w-full", className)} {...props}>
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <path d={DOTS} className="fill-paper-deep" />
        {markers.map((m) => {
          const p = project(m.lat, m.lng)
          const r = m.size ?? 0.68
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
              className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-primary"
              style={{ color: colorOf(m.color) }}
            >
              {m.pulse && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r}
                  fill="currentColor"
                  className="cb-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.5} fill="transparent" />
              <rect
                x={p.x - r}
                y={p.y - r}
                width={r * 2}
                height={r * 2}
                fill="currentColor"
                stroke="var(--cb-line)"
                strokeWidth={0.28}
              />
            </g>
          )
        })}
      </svg>
      {active && at && (
        <div
          role="tooltip"
          data-slot="map-tooltip"
          className="cb-overlay pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+12px)] gap-[2px] bg-primary px-[10px] py-[6px] text-[12px] leading-[16px] whitespace-nowrap text-primary-foreground"
          style={{ left: `${(at.x / COLS) * 100}%`, top: `${(at.y / ROWS) * 100}%` }}
        >
          <span className="font-bold">{active.label}</span>
          {active.value && <span className="cb-figure font-cb-mono text-[11px] font-bold opacity-85">{active.value}</span>}
          <i aria-hidden className="absolute -bottom-[5px] left-1/2 size-[8px] -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-border bg-primary" />
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
