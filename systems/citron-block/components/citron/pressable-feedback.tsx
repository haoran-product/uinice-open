"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Citron Block
 * Neo-brutal physical press wrapper: translates the element 3px down-right into its shadow while pressed
 * (plus optional citron flash wave) and resets cleanly under prefers-reduced-motion.
 */

type Ripple = { id: number; x: number; y: number; size: number }

function RippleInk({ ripple, onDone }: { ripple: Ripple; onDone: (id: number) => void }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof el.animate !== "function") return onDone(ripple.id)
    const a = el.animate(
      [
        { transform: "scale(0)", opacity: 0.85 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 420, easing: "cubic-bezier(0, 0, 0.2, 1)" }
    )
    a.onfinish = () => onDone(ripple.id)
    return () => a.cancel()
  }, [ripple.id, onDone])
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-(--cb-radius) bg-primary/30"
      style={{ left: ripple.x - ripple.size / 2, top: ripple.y - ripple.size / 2, width: ripple.size, height: ripple.size }}
    />
  )
}

function PressableFeedback({
  className,
  render,
  ripple = true,
  scale = 1,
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
          "relative isolate overflow-hidden transition-[translate,scale,box-shadow] duration-(--cb-quick) ease-cb select-none motion-reduce:transition-none data-pressing:translate-x-[3px] data-pressing:translate-y-[3px] data-pressing:scale-(--press-scale) data-pressing:shadow-none motion-reduce:data-pressing:translate-none motion-reduce:data-pressing:scale-100",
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
