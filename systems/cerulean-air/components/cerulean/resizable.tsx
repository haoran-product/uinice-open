"use client"

import * as React from "react"
import { GripHorizontalIcon, GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Resizable · Cerulean Air
 * Floating 24px white workspace panes resting on the open sky-mist canvas, separated by an airy 12px sky gutter
 * with a centered cerulean hairline and optional Elevation/Soft white pill grip handle.
 */

type Direction = "horizontal" | "vertical"
type PanelLimits = { min: number; max: number }

type GroupContext = {
  direction: Direction
  sizes: number[]
  limits: PanelLimits[]
  resize: (handle: number, delta: number, base?: number[]) => void
  setEdge: (handle: number, edge: "min" | "max") => void
  groupRef: React.RefObject<HTMLDivElement | null>
}

const ResizableContext = React.createContext<GroupContext | null>(null)
const IndexContext = React.createContext(0)

function useGroup() {
  const ctx = React.useContext(ResizableContext)
  if (!ctx) throw new Error("ResizablePanel / ResizableHandle must be inside ResizablePanelGroup")
  return ctx
}

type PanelProps = React.ComponentProps<"div"> & { defaultSize?: number; minSize?: number; maxSize?: number }

function ResizablePanelGroup({
  className,
  direction,
  orientation,
  onLayout,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  direction?: Direction
  orientation?: Direction
  onLayout?: (sizes: number[]) => void
}) {
  const dir = direction ?? orientation ?? "horizontal"
  const groupRef = React.useRef<HTMLDivElement>(null)
  const items = React.Children.toArray(children).filter(React.isValidElement)
  const panels = items.filter((c) => c.type === ResizablePanel) as React.ReactElement<PanelProps>[]
  const limits = panels.map((p) => ({ min: p.props.minSize ?? 0, max: p.props.maxSize ?? 100 }))

  const [sizes, setSizes] = React.useState(() => {
    const given = panels.map((p) => p.props.defaultSize)
    const free = 100 - given.reduce<number>((a, b) => a + (b ?? 0), 0)
    const open = given.filter((g) => g === undefined).length
    return given.map((g) => g ?? Math.max(0, free / Math.max(1, open)))
  })

  const commit = React.useCallback(
    (next: number[]) => {
      setSizes(next)
      onLayout?.(next)
    },
    [onLayout]
  )

  const resize = (handle: number, delta: number, base = sizes) => {
    const a = handle - 1
    const b = handle
    if (a < 0 || b >= base.length) return
    const pair = base[a] + base[b]
    const lo = Math.max(limits[a].min, pair - limits[b].max)
    const hi = Math.min(limits[a].max, pair - limits[b].min)
    const nextA = Math.min(hi, Math.max(lo, base[a] + delta))
    const next = [...base]
    next[a] = nextA
    next[b] = pair - nextA
    commit(next)
  }

  const setEdge = (handle: number, edge: "min" | "max") =>
    resize(handle, edge === "min" ? -Infinity : Infinity)

  let panelIndex = 0
  return (
    <ResizableContext.Provider value={{ direction: dir, sizes, limits, resize, setEdge, groupRef }}>
      <div
        ref={groupRef}
        data-slot="resizable-panel-group"
        data-direction={dir}
        className={cn("flex size-full gap-0 rounded-[24px] bg-(--ca-sunken)/70 p-[6px] data-[direction=vertical]:flex-col", className)}
        {...props}
      >
        {items.map((child, i) => {
          const index = child.type === ResizablePanel ? panelIndex++ : panelIndex
          return (
            <IndexContext.Provider key={child.key ?? i} value={index}>
              {child}
            </IndexContext.Provider>
          )
        })}
      </div>
    </ResizableContext.Provider>
  )
}

function ResizablePanel({ className, style, ...rest }: PanelProps) {
  const { defaultSize, minSize, maxSize, ...props } = rest
  void defaultSize; void minSize; void maxSize
  const { sizes } = useGroup()
  const index = React.useContext(IndexContext)
  return (
    <div
      data-slot="resizable-panel"
      className={cn("min-h-0 min-w-0 overflow-auto rounded-[20px] bg-card", className)}
      style={{ flex: `${sizes[index] ?? 0} 1 0px`, ...style }}
      {...props}
    />
  )
}

function ResizableHandle({
  className,
  withHandle = false,
  step = 2,
  ...props
}: React.ComponentProps<"div"> & { withHandle?: boolean; step?: number }) {
  const { direction, sizes, limits, resize, setEdge, groupRef } = useGroup()
  const handle = React.useContext(IndexContext)
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ start: number; base: number[]; total: number } | null>(null)
  const horizontal = direction === "horizontal"
  const before = handle - 1

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    const rect = groupRef.current?.getBoundingClientRect()
    if (!rect) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { start: horizontal ? e.clientX : e.clientY, base: sizes, total: horizontal ? rect.width : rect.height }
    setDragging(true)
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d || d.total === 0) return
    const delta = (((horizontal ? e.clientX : e.clientY) - d.start) / d.total) * 100
    resize(handle, delta, d.base)
  }

  function end() {
    drag.current = null
    setDragging(false)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const amount = e.shiftKey ? 10 : step
    const back = horizontal ? "ArrowLeft" : "ArrowUp"
    const fwd = horizontal ? "ArrowRight" : "ArrowDown"
    if (e.key === back) resize(handle, -amount)
    else if (e.key === fwd) resize(handle, amount)
    else if (e.key === "Home") setEdge(handle, "min")
    else if (e.key === "End") setEdge(handle, "max")
    else return
    e.preventDefault()
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-valuenow={Math.round(sizes[before] ?? 0)}
      aria-valuemin={limits[before]?.min ?? 0}
      aria-valuemax={limits[before]?.max ?? 100}
      aria-label="Resize"
      data-slot="resizable-handle"
      data-direction={direction}
      data-dragging={dragging || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={onKeyDown}
      className={cn(
        "group/handle relative flex shrink-0 touch-none items-center justify-center outline-none select-none",
        "data-[direction=horizontal]:w-[12px] data-[direction=horizontal]:cursor-col-resize data-[direction=vertical]:h-[12px] data-[direction=vertical]:cursor-row-resize",
        "before:rounded-full before:bg-(--ca-line-strong)/60 before:transition-colors group-hover/handle:before:bg-(--ca-cerulean) focus-visible:before:bg-(--ca-cerulean) data-dragging:before:bg-(--ca-cerulean)",
        "data-[direction=horizontal]:before:h-[32px] data-[direction=horizontal]:before:w-[3px] data-[direction=vertical]:before:h-[3px] data-[direction=vertical]:before:w-[32px]",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden
          className="z-10 grid place-items-center rounded-full border border-(--ca-line-strong) bg-card text-(--ca-muted-2) shadow-ca-soft transition-colors group-hover/handle:border-(--ca-cerulean) group-hover/handle:text-(--ca-cerulean) group-data-dragging/handle:border-primary group-data-dragging/handle:bg-primary group-data-dragging/handle:text-primary-foreground data-[direction=horizontal]:h-[32px] data-[direction=horizontal]:w-[16px] data-[direction=vertical]:h-[16px] data-[direction=vertical]:w-[32px] [&_svg]:size-[12px] [&_svg]:stroke-[1.5]"
          data-direction={direction}
        >
          {horizontal ? <GripVerticalIcon /> : <GripHorizontalIcon />}
        </span>
      )}
    </div>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
