"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Cerulean Air
 * Tactile 0.985 press scale on an Cerulean Air surface (plain, 24px card, or full-pill) with a soft cerulean wash ripple
 * expanding from the pointer (or center on keyboard activation) and a 1.5px offset cerulean focus ring.
 */

type Wave = { id: number; x: number; y: number; size: number }

function SkyWave({ wave, onDone }: { wave: Wave; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(wave.id)
    const anim = el.animate(
      [
        { transform: "scale(0)", opacity: 0.92 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    )
    anim.onfinish = () => onDone(wave.id)
    return () => anim.cancel()
  }, [wave.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-full bg-[radial-gradient(circle,var(--ca-cerulean)_0%,transparent_72%)] opacity-22"
      style={{ left: wave.x - wave.size / 2, top: wave.y - wave.size / 2, width: wave.size, height: wave.size }}
    />
  )
}

function PressableFeedback({
  className,
  render,
  surface = "plain",
  ripple = true,
  scale = 0.985,
  disabled = false,
  children,
  style,
  ...props
}: useRender.ComponentProps<"div"> & {
  surface?: "plain" | "card" | "pill"
  ripple?: boolean
  scale?: number
  disabled?: boolean
}) {
  const [pressing, setPressing] = React.useState(false)
  const [waves, setWaves] = React.useState<Wave[]>([])
  const nextId = React.useRef(0)
  const done = React.useCallback((id: number) => setWaves((list) => list.filter((w) => w.id !== id)), [])

  function trigger(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    const size = 2 * Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))
    setWaves((list) => [...list.slice(-3), { id: nextId.current++, x, y, size }])
  }

  const clear = () => setPressing(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "relative isolate overflow-hidden outline-none transition-[background-color,box-shadow,scale,opacity] duration-200 ease-ca select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring motion-reduce:transition-none data-pressing:scale-(--ca-press-scale) motion-reduce:data-pressing:scale-100",
          surface === "card"
            ? "ca-card hover:shadow-ca-soft"
            : surface === "pill"
              ? "rounded-full hover:bg-(--ca-sunken)"
              : "rounded-[24px] hover:bg-(--ca-sunken)/45",
          !disabled && "cursor-pointer",
          disabled && "pointer-events-none opacity-45",
          className
        ),
        style: { ...style, ["--ca-press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressing(true)
          trigger(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: clear,
        onPointerLeave: clear,
        onPointerCancel: clear,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressing(true)
          trigger(e.currentTarget)
        },
        onKeyUp: clear,
        onBlur: clear,
        children: (
          <>
            {children}
            {waves.map((w) => (
              <SkyWave key={w.id} wave={w} onDone={done} />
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
