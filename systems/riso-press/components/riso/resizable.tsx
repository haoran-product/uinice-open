"use client"

import * as React from "react"
import { GripHorizontalIcon, GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Resizable · Riso Press
 * Broadsheet column split: 1px 40% ink rule between panes that flashes drum-1 carmine on focus or drag,
 * with an optional square-cut 2px ink grip slug (`withHandle`). Supports pointer drag and arrow/Home/End keys.
 * <ResizablePanelGroup direction="horizontal"><ResizablePanel defaultSize={35}>Index</ResizablePanel><ResizableHandle withHandle /><ResizablePanel>Proof</ResizablePanel></ResizablePanelGroup>
 */

type Direction = "horizontal" | "vertical"
type PanelBounds = { min: number; max: number }

type SplitContext = {
  direction: Direction
  ratios: number[]
  bounds: PanelBounds[]
  nudge: (gutter: number, delta: number, snapshot?: number[]) => void
  snapEdge: (gutter: number, side: "min" | "max") => void
  rootRef: React.RefObject<HTMLDivElement | null>
}

const SplitGroupContext = React.createContext<SplitContext | null>(null)
const SlotContext = React.createContext(0)

function useSplitGroup() {
  const ctx = React.useContext(SplitGroupContext)
  if (!ctx) throw new Error("ResizablePanel / ResizableHandle must sit inside ResizablePanelGroup")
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
  /** Alias of `direction`. */
  orientation?: Direction
  /** Called with panel percentages after each resize. */
  onLayout?: (sizes: number[]) => void
}) {
  const axis = direction ?? orientation ?? "horizontal"
  const rootRef = React.useRef<HTMLDivElement>(null)
  const nodes = React.Children.toArray(children).filter(React.isValidElement)
  const panes = nodes.filter((c) => c.type === ResizablePanel) as React.ReactElement<PanelProps>[]
  const bounds = panes.map((p) => ({ min: p.props.minSize ?? 0, max: p.props.maxSize ?? 100 }))

  const [ratios, setRatios] = React.useState(() => {
    const fixed = panes.map((p) => p.props.defaultSize)
    const remaining = 100 - fixed.reduce<number>((acc, v) => acc + (v ?? 0), 0)
    const autoCount = fixed.filter((v) => v === undefined).length
    return fixed.map((v) => v ?? Math.max(0, remaining / Math.max(1, autoCount)))
  })

  const applyLayout = React.useCallback(
    (next: number[]) => {
      setRatios(next)
      onLayout?.(next)
    },
    [onLayout]
  )

  const nudge = (gutter: number, delta: number, snapshot = ratios) => {
    const left = gutter - 1
    const right = gutter
    if (left < 0 || right >= snapshot.length) return
    const combined = snapshot[left] + snapshot[right]
    const minLeft = Math.max(bounds[left].min, combined - bounds[right].max)
    const maxLeft = Math.min(bounds[left].max, combined - bounds[right].min)
    const clamped = Math.min(maxLeft, Math.max(minLeft, snapshot[left] + delta))
    const next = [...snapshot]
    next[left] = clamped
    next[right] = combined - clamped
    applyLayout(next)
  }

  const snapEdge = (gutter: number, side: "min" | "max") => nudge(gutter, side === "min" ? -Infinity : Infinity)

  let paneIdx = 0
  return (
    <SplitGroupContext.Provider value={{ direction: axis, ratios, bounds, nudge, snapEdge, rootRef }}>
      <div
        ref={rootRef}
        data-slot="resizable-panel-group"
        data-direction={axis}
        className={cn("flex size-full overflow-hidden rounded-none border-t-[3px] border-(--dr-rule) data-[direction=vertical]:flex-col", className)}
        {...props}
      >
        {nodes.map((child, i) => {
          const slot = child.type === ResizablePanel ? paneIdx++ : paneIdx
          return (
            <SlotContext.Provider key={child.key ?? i} value={slot}>
              {child}
            </SlotContext.Provider>
          )
        })}
      </div>
    </SplitGroupContext.Provider>
  )
}

function ResizablePanel({ className, style, ...rest }: PanelProps) {
  const { defaultSize, minSize, maxSize, ...props } = rest
  void defaultSize
  void minSize
  void maxSize
  const { ratios } = useSplitGroup()
  const idx = React.useContext(SlotContext)
  return (
    <div
      data-slot="resizable-panel"
      className={cn("min-h-0 min-w-0 overflow-auto", className)}
      style={{ flex: `${ratios[idx] ?? 0} 1 0px`, ...style }}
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
  const { direction, ratios, bounds, nudge, snapEdge, rootRef } = useSplitGroup()
  const gutter = React.useContext(SlotContext)
  const [active, setActive] = React.useState(false)
  const session = React.useRef<{ origin: number; start: number[]; span: number } | null>(null)
  const isRow = direction === "horizontal"
  const prevIdx = gutter - 1

  function beginDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    const rect = rootRef.current?.getBoundingClientRect()
    if (!rect) return
    e.currentTarget.setPointerCapture(e.pointerId)
    session.current = { origin: isRow ? e.clientX : e.clientY, start: ratios, span: isRow ? rect.width : rect.height }
    setActive(true)
  }

  function moveDrag(e: React.PointerEvent<HTMLDivElement>) {
    const s = session.current
    if (!s || s.span === 0) return
    const delta = (((isRow ? e.clientX : e.clientY) - s.origin) / s.span) * 100
    nudge(gutter, delta, s.start)
  }

  function finishDrag() {
    session.current = null
    setActive(false)
  }

  function handleKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const inc = e.shiftKey ? 10 : step
    const decKey = isRow ? "ArrowLeft" : "ArrowUp"
    const incKey = isRow ? "ArrowRight" : "ArrowDown"
    if (e.key === decKey) nudge(gutter, -inc)
    else if (e.key === incKey) nudge(gutter, inc)
    else if (e.key === "Home") snapEdge(gutter, "min")
    else if (e.key === "End") snapEdge(gutter, "max")
    else return
    e.preventDefault()
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation={isRow ? "vertical" : "horizontal"}
      aria-valuenow={Math.round(ratios[prevIdx] ?? 0)}
      aria-valuemin={bounds[prevIdx]?.min ?? 0}
      aria-valuemax={bounds[prevIdx]?.max ?? 100}
      aria-label="Resize"
      data-slot="resizable-handle"
      data-direction={direction}
      data-dragging={active || undefined}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={handleKey}
      className={cn(
        "group/handle relative flex shrink-0 touch-none items-center justify-center bg-foreground/40 outline-none transition-colors select-none hover:bg-(--dr-rule) focus-visible:bg-primary data-dragging:bg-primary",
        "data-[direction=horizontal]:w-px data-[direction=horizontal]:cursor-col-resize data-[direction=vertical]:h-px data-[direction=vertical]:cursor-row-resize",
        "after:absolute data-[direction=horizontal]:after:inset-y-0 data-[direction=horizontal]:after:-inset-x-[6px] data-[direction=vertical]:after:inset-x-0 data-[direction=vertical]:after:-inset-y-[6px]",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden
          className="z-10 grid place-items-center rounded-none border-2 border-(--dr-rule) bg-card text-foreground transition-colors group-hover/handle:border-primary group-data-dragging/handle:bg-primary group-data-dragging/handle:text-primary-foreground data-[direction=horizontal]:h-[23px] data-[direction=horizontal]:w-[14px] data-[direction=vertical]:h-[14px] data-[direction=vertical]:w-[23px] [&_svg]:size-[10px]"
          data-direction={direction}
        >
          {isRow ? <GripVerticalIcon /> : <GripHorizontalIcon />}
        </span>
      )}
    </div>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
