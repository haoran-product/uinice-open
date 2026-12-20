"use client"

import * as React from "react"
import { GripHorizontalIcon, GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Resizable · Cyanotype Plan
 * Blueprint split drafting panes divided by a dashed engineering seam (--hb-dash) that locks solid primary
 * on focus or drag. Optional `withHandle` mounts a 4px-radius .hb-tool grip node on the divider.
 *   <ResizablePanelGroup direction="horizontal" className="hb-board h-80">
 *     <ResizablePanel defaultSize={30} minSize={20}>Inbox</ResizablePanel><ResizableHandle withHandle />
 *     <ResizablePanel>Message</ResizablePanel></ResizablePanelGroup>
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
  /** Alias of `direction` (newer shadcn name). */
  orientation?: Direction
  /** Called with the panel sizes (%) after every change. */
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
        className={cn("hb-board hb-grid flex size-full overflow-hidden data-[direction=vertical]:flex-col", className)}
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
      className={cn("min-h-0 min-w-0 overflow-auto", className)}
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
}: React.ComponentProps<"div"> & { withHandle?: boolean; /** Keyboard step in %. */ step?: number }) {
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
        "group/handle relative flex shrink-0 touch-none items-center justify-center border-(--hb-dash) outline-none transition-colors duration-(--hb-quick) ease-(--hb-ease) select-none hover:border-primary focus-visible:border-solid focus-visible:border-primary data-dragging:border-solid data-dragging:border-primary",
        "data-[direction=horizontal]:w-0 data-[direction=horizontal]:cursor-col-resize data-[direction=horizontal]:border-r data-[direction=horizontal]:border-dashed data-[direction=vertical]:h-0 data-[direction=vertical]:cursor-row-resize data-[direction=vertical]:border-b data-[direction=vertical]:border-dashed",
        "after:absolute data-[direction=horizontal]:after:inset-y-0 data-[direction=horizontal]:after:-inset-x-[8px] data-[direction=vertical]:after:inset-x-0 data-[direction=vertical]:after:-inset-y-[8px]",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden
          className="hb-tool hb-press z-10 grid place-items-center rounded-(--hb-r-ctl) text-(--hb-ink-dim) group-hover/handle:border-primary group-hover/handle:text-primary group-data-dragging/handle:border-primary group-data-dragging/handle:bg-(--hb-select) group-data-dragging/handle:text-(--hb-brand-text) data-[direction=horizontal]:h-(--hb-h-sm) data-[direction=horizontal]:w-[16px] data-[direction=vertical]:h-[16px] data-[direction=vertical]:w-(--hb-h-sm) [&_svg]:size-[12px] [&_svg]:stroke-[1.5]"
          data-direction={direction}
        >
          {horizontal ? <GripVerticalIcon /> : <GripHorizontalIcon />}
        </span>
      )}
    </div>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
