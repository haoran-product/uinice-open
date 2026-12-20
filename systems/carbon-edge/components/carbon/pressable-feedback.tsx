"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Carbon Edge
 * Crisp IBM Carbon tactile feedback wrapper: productive-motion (`110ms`) subtle mechanical detent (`scale` defaults to `0.99`)
 * and a fast neutral ink flash (`--ce-layer-active`) expanding from the press point (or center for Enter/Space).
 * Respects `prefers-reduced-motion` (zero scale, zero wash). Pass `render` to wrap any element without extra DOM nodes.
 *   <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 *   <PressableFeedback render={<Button variant="secondary" />}>Export</PressableFeedback>
 */

type Ripple = { id: number; x: number; y: number; size: number }

function RippleInk({ ripple, onDone }: { ripple: Ripple; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(ripple.id)
    const a = el.animate(
      [
        { transform: "scale(0)", opacity: 0.45 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 360, easing: "cubic-bezier(0.2, 0, 0.38, 0.9)" }
    )
    a.onfinish = () => onDone(ripple.id)
    return () => a.cancel()
  }, [ripple.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-none bg-(--ce-layer-active)"
      style={{ left: ripple.x - ripple.size / 2, top: ripple.y - ripple.size / 2, width: ripple.size, height: ripple.size }}
    />
  )
}

function PressableFeedback({
  className,
  render,
  ripple = true,
  scale = 0.99,
  disabled = false,
  children,
  style,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Neutral Carbon ink wash from the press point. */
  ripple?: boolean
  /** Scale while pressed (1 = none). */
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [ripples, setRipples] = React.useState<Ripple[]>([])
  const nextId = React.useRef(0)
  const done = React.useCallback((id: number) => setRipples((list) => list.filter((r) => r.id !== id)), [])

  function spawn(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    const size = 2 * Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))
    setRipples((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const release = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "ce-focus ce-motion relative isolate overflow-hidden rounded-none transition-[scale,background-color] duration-(--ce-quick) ease-ce select-none motion-reduce:transition-none data-pressing:scale-(--press-scale) data-pressing:bg-(--ce-layer-active)/30 motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          spawn(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: release,
        onPointerLeave: release,
        onPointerCancel: release,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          spawn(e.currentTarget)
        },
        onKeyUp: release,
        onBlur: release,
        children: (
          <>
            {children}
            {ripples.map((r) => (
              <RippleInk key={r.id} ripple={r} onDone={done} />
            ))}
          </>
        ),
      },
      props
    ),
    state: { slot: "pressable-feedback", pressing },
    stateAttributesMapping: { pressing: (v) => (v ? { "data-pressing": "" } : null) },
  })
}

export { PressableFeedback }
