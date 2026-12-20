"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Terracotta Linen
 * Quiet paper-press settle (0.985 scale + optional warm-linen ink wave) for editorial cards and controls,
 * respecting prefers-reduced-motion. Built on Base UI useRender with `.tl-focus` double-ring keyboard outline.
 */

type InkWave = { id: number; x: number; y: number; size: number }

function LinenInkWave({ wave, onDone }: { wave: InkWave; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(wave.id)
    const anim = el.animate(
      [
        { transform: "scale(0)", opacity: 0.72 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 380, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    )
    anim.onfinish = () => onDone(wave.id)
    return () => anim.cancel()
  }, [wave.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="tl-press-wave pointer-events-none absolute rounded-(--tl-r-card) bg-(--tl-wash)/80 ring-[0.5px] ring-inset ring-(--tl-wash-line)"
      style={{ left: wave.x - wave.size / 2, top: wave.y - wave.size / 2, width: wave.size, height: wave.size }}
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
  /** Subtle warm linen press wash from the pointer origin. */
  ripple?: boolean
  /** Scale while held (1 disables scaling). */
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [waves, setWaves] = React.useState<InkWave[]>([])
  const nextId = React.useRef(0)
  const clearWave = React.useCallback((id: number) => setWaves((list) => list.filter((w) => w.id !== id)), [])

  function triggerWave(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = el.getBoundingClientRect()
    const x = clientX === undefined ? box.width / 2 : clientX - box.left
    const y = clientY === undefined ? box.height / 2 : clientY - box.top
    const size = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
    setWaves((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const endPress = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "tl-focus tl-press group/press relative isolate overflow-hidden rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair) bg-card transition-[scale,border-color,background-color] duration-(--tl-quick) ease-(--tl-ease) select-none hover:border-(--tl-hair-mid) hover:bg-(--tl-linen)/55 data-pressing:scale-(--press-scale) data-pressing:border-(--tl-wash-line) data-pressing:bg-(--tl-linen) motion-reduce:transition-none motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          triggerWave(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: endPress,
        onPointerLeave: endPress,
        onPointerCancel: endPress,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          triggerWave(e.currentTarget)
        },
        onKeyUp: endPress,
        onBlur: endPress,
        children: (
          <>
            {children}
            {waves.map((w) => (
              <LinenInkWave key={w.id} wave={w} onDone={clearWave} />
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
