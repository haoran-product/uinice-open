"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Sage Botanica
 * Botanical tactile wrapper: scales smoothly (`0.98` on `--sb-ease`) while an expanding translucent sage-scoop
 * dew ring (`--sb-scoop` wash + `--sb-brand` rim, echoing `.sb-botanical-canvas` watermarks) blooms from the tap point.
 *   <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 *   <PressableFeedback render={<Button variant="secondary" />}>Export</PressableFeedback>
 */

type DewRing = { id: number; x: number; y: number; size: number }

function DewRipple({ ring, onDone }: { ring: DewRing; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(ring.id)
    const anim = el.animate(
      [
        { transform: "scale(0.08)", opacity: 0.9 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    )
    anim.onfinish = () => onDone(ring.id)
    return () => anim.cancel()
  }, [ring.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-full border-[1.5px] border-(--sb-brand)/30 bg-(--sb-scoop)/38"
      style={{ left: ring.x - ring.size / 2, top: ring.y - ring.size / 2, width: ring.size, height: ring.size }}
    />
  )
}

function PressableFeedback({
  className,
  render,
  ripple = true,
  scale = 0.98,
  disabled = false,
  children,
  style,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Translucent botanical dew ring expanding from the press point. */
  ripple?: boolean
  /** Scale while pressed (1 = none). */
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [rings, setRings] = React.useState<DewRing[]>([])
  const nextId = React.useRef(0)
  const done = React.useCallback((id: number) => setRings((list) => list.filter((r) => r.id !== id)), [])

  function bloom(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = el.getBoundingClientRect()
    const x = clientX === undefined ? box.width / 2 : clientX - box.left
    const y = clientY === undefined ? box.height / 2 : clientY - box.top
    const size = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
    setRings((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const release = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "sb-press relative isolate overflow-hidden rounded-[14px] transition-[scale,opacity] duration-[180ms] ease-(--sb-ease) select-none motion-reduce:transition-none data-pressing:scale-(--sb-press-scale) motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          disabled && "opacity-45",
          className
        ),
        style: { ...style, ["--sb-press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          bloom(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: release,
        onPointerLeave: release,
        onPointerCancel: release,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          bloom(e.currentTarget)
        },
        onKeyUp: release,
        onBlur: release,
        children: (
          <>
            {children}
            {rings.map((r) => (
              <DewRipple key={r.id} ring={r} onDone={done} />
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
