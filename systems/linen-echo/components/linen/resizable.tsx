"use client"

/**
 * Resizable · Linen Echo
 * Split-pane studio workbench container pairing 12px hairline-framed panes with a quiet 10px
 * drag seam and compact rounded grip capsule matching the editor-plus-inspector layout.
 */

import * as React from "react"
import { GripHorizontalIcon, GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Direction = "horizontal" | "vertical"

type SplitCtxValue = {
  direction: Direction
  sizes: number[]
  resize: (handleIndex: number, deltaPct: number) => void
  containerRef: React.RefObject<HTMLDivElement | null>
}

const SplitCtx = React.createContext<SplitCtxValue | null>(null)

function useSplitGroup() {
  const ctx = React.useContext(SplitCtx)
  if (!ctx) throw new Error("ResizablePanel and ResizableHandle must be used inside ResizablePanelGroup")
  return ctx
}

type PanelProps = React.ComponentProps<"div"> & {
  defaultSize?: number
  minSize?: number
  maxSize?: number
  __index?: number
}

function ResizablePanelGroup({
  className,
  direction,
  orientation,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  direction?: Direction
  orientation?: Direction
}) {
  const dir: Direction = direction ?? orientation ?? "horizontal"
  const containerRef = React.useRef<HTMLDivElement>(null)

  const initialSizes = React.useMemo(() => {
    const out: number[] = []
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && child.type === ResizablePanel) {
        const p = child.props as PanelProps
        out.push(p.defaultSize ?? 50)
      }
    })
    return out.length ? out : [50, 50]
  }, [children])

  const [sizes, setSizes] = React.useState<number[]>(initialSizes)

  const resize = React.useCallback((handleIndex: number, deltaPct: number) => {
    setSizes((prev) => {
      const next = [...prev]
      const a = next[handleIndex]
      const b = next[handleIndex + 1]
      if (a === undefined || b === undefined) return prev
      const clamped = Math.max(15 - a, Math.min(b - 15, deltaPct))
      next[handleIndex] = Number((a + clamped).toFixed(2))
      next[handleIndex + 1] = Number((b - clamped).toFixed(2))
      return next
    })
  }, [])

  let panelIdx = 0
  let handleIdx = 0
  const mapped = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child
    if (child.type === ResizablePanel) {
      return React.cloneElement(child as React.ReactElement<PanelProps>, {
        __index: panelIdx++,
      })
    }
    if (child.type === ResizableHandle) {
      return React.cloneElement(child as React.ReactElement<{ __handleIndex?: number }>, {
        __handleIndex: handleIdx++,
      })
    }
    return child
  })

  return (
    <SplitCtx.Provider value={{ direction: dir, sizes, resize, containerRef }}>
      <div
        ref={containerRef}
        data-slot="resizable-panel-group"
        data-direction={dir}
        className={cn(
          "le-split-group",
          dir === "horizontal" ? "flex-row" : "flex-col",
          className
        )}
        {...props}
      >
        {mapped}
      </div>
    </SplitCtx.Provider>
  )
}

function ResizablePanel({
  className,
  style,
  defaultSize: _defaultSize,
  minSize: _minSize,
  maxSize: _maxSize,
  __index = 0,
  ...props
}: PanelProps) {
  const { sizes } = useSplitGroup()
  const pct = sizes[__index] ?? 50
  return (
    <div
      data-slot="resizable-panel"
      style={{ flex: `${pct} 1 0px`, ...style }}
      className={cn("le-split-pane", className)}
      {...props}
    />
  )
}

function ResizableHandle({
  className,
  withHandle = true,
  __handleIndex = 0,
  ...props
}: React.ComponentProps<"div"> & { withHandle?: boolean; __handleIndex?: number }) {
  const { direction, resize, containerRef } = useSplitGroup()

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault()
    const el = containerRef.current
    if (!el) return
    let lastPos = direction === "horizontal" ? e.clientX : e.clientY
    const totalPx = Math.max(1, direction === "horizontal" ? el.clientWidth : el.clientHeight)

    const onMove = (ev: PointerEvent) => {
      const cur = direction === "horizontal" ? ev.clientX : ev.clientY
      const deltaPct = ((cur - lastPos) / totalPx) * 100
      lastPos = cur
      resize(__handleIndex, deltaPct)
    }
    const onUp = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation={direction === "horizontal" ? "vertical" : "horizontal"}
      aria-label="Resize panels"
      data-slot="resizable-handle"
      data-direction={direction}
      onPointerDown={onPointerDown}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") resize(__handleIndex, -4)
        if (e.key === "ArrowRight" || e.key === "ArrowDown") resize(__handleIndex, 4)
      }}
      className={cn(
        "le-focus group/handle relative flex shrink-0 touch-none items-center justify-center select-none",
        direction === "horizontal" ? "w-[10px] cursor-col-resize" : "h-[10px] cursor-row-resize",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden="true"
          className={cn(
            "le-split-grip group-hover/handle:border-(--le-edge-strong) group-hover/handle:text-foreground",
            direction === "horizontal" ? "h-[28px] w-[14px]" : "h-[14px] w-[28px]"
          )}
        >
          {direction === "horizontal" ? (
            <GripVerticalIcon className="size-[10px]" />
          ) : (
            <GripHorizontalIcon className="size-[10px]" />
          )}
        </span>
      )}
    </div>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
