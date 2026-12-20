"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Helios HUD
 * Mechanical HUD actuator wrapper: sharp 0px tactical press detent (75ms --hh-quick),
 * full 1.5px gold perimeter frame lock while held, dashed tactical focus frame, and an angular gold-rimmed telemetry pulse
 * expanding from the pointer (or center on Enter/Space). Disabled cleanly under prefers-reduced-motion.
 * Usage: <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 */

type PulseWave = { id: number; x: number; y: number; size: number }

function TelemetryPulse({ wave, onDone }: { wave: PulseWave; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(wave.id)
    const a = el.animate(
      [
        { transform: "scale(0.15)", opacity: 0.7 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 360, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    )
    a.onfinish = () => onDone(wave.id)
    return () => a.cancel()
  }, [wave.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-none border-(length:--hh-frame) border-primary/50 bg-primary/12"
      style={{ left: wave.x - wave.size / 2, top: wave.y - wave.size / 2, width: wave.size, height: wave.size }}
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
  ripple?: boolean
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [waves, setWaves] = React.useState<PulseWave[]>([])
  const nextId = React.useRef(0)
  const done = React.useCallback((id: number) => setWaves((list) => list.filter((w) => w.id !== id)), [])

  function trigger(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 1.4
    setWaves((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const release = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "hh-press relative isolate overflow-hidden rounded-none outline-none select-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-pressing:scale-(--press-scale) data-pressing:shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)] motion-reduce:transition-none motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          disabled && "pointer-events-none opacity-45",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          trigger(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: release,
        onPointerLeave: release,
        onPointerCancel: release,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          trigger(e.currentTarget)
        },
        onKeyUp: release,
        onBlur: release,
        children: (
          <>
            {children}
            {waves.map((w) => (
              <TelemetryPulse key={w.id} wave={w} onDone={done} />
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
