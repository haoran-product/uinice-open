"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Cyanotype Plan
 * Blueprint tactile drafting detent: subtle 0.5px vertical press step with crisp blueprint cyan pulse ring
 * radiating from pointer coordinates (or center for keyboard activation). Honors prefers-reduced-motion.
 *   <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 *   <PressableFeedback render={<Button variant="secondary" />}>Export</PressableFeedback>
 */

type PulseRing = { id: number; x: number; y: number; size: number }

function BlueprintPulse({ pulse, onDone }: { pulse: PulseRing; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(pulse.id)
    const a = el.animate(
      [
        { transform: "scale(0.08)", opacity: 0.9 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 380, easing: "cubic-bezier(0, 0, 0.2, 1)" }
    )
    a.onfinish = () => onDone(pulse.id)
    return () => a.cancel()
  }, [pulse.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-full border border-dashed border-(--hb-dash) bg-(--hb-select)/45"
      style={{ left: pulse.x - pulse.size / 2, top: pulse.y - pulse.size / 2, width: pulse.size, height: pulse.size }}
    />
  )
}

function PressableFeedback({
  className,
  render,
  ripple = true,
  scale = 0.985,
  disabled = false,
  children,
  style,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Expanding cyanotype drafting ring from the press point. */
  ripple?: boolean
  /** Scale while pressed (1 = none). */
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [pulses, setPulses] = React.useState<PulseRing[]>([])
  const nextId = React.useRef(0)
  const done = React.useCallback((id: number) => setPulses((list) => list.filter((r) => r.id !== id)), [])

  function emitPulse(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    const size = 2 * Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))
    setPulses((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const release = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "hb-press relative isolate overflow-hidden rounded-(--hb-r-ctl) transition-[scale,translate,border-color,background-color] duration-(--hb-quick) ease-(--hb-ease) select-none motion-reduce:transition-none data-pressing:translate-y-[0.5px] data-pressing:scale-(--press-scale) data-pressing:border-primary data-pressing:bg-(--hb-select)/35 motion-reduce:data-pressing:translate-y-0 motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          emitPulse(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: release,
        onPointerLeave: release,
        onPointerCancel: release,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          emitPulse(e.currentTarget)
        },
        onKeyUp: release,
        onBlur: release,
        children: (
          <>
            {children}
            {pulses.map((r) => (
              <BlueprintPulse key={r.id} pulse={r} onDone={done} />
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
