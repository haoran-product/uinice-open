"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Helve Foundry
 * Mechanical foundry detent (.ha-pressable): 1px vertical press shift + taut 0.985 scale on 120ms timing,
 * paired with a square-cut cadmium wash expanding from the pointer or keyboard center (disabled under reduced motion).
 *   <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 */

type WashBurst = { id: number; x: number; y: number; span: number }

function CadmiumWash({ burst, onDone }: { burst: WashBurst; onDone: (id: number) => void }) {
  const elRef = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const node = elRef.current
    if (!node || typeof node.animate !== "function") return onDone(burst.id)
    const anim = node.animate(
      [
        { transform: "scale(0.12)", opacity: 0.8 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 280, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    )
    anim.onfinish = () => onDone(burst.id)
    return () => anim.cancel()
  }, [burst.id, onDone])
  return (
    <span
      ref={elRef}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-(--ha-ctl-r) border border-(--ha-cadmium-line)/25 bg-(--ha-wash)/80"
      style={{ left: burst.x - burst.span / 2, top: burst.y - burst.span / 2, width: burst.span, height: burst.span }}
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
  ripple?: boolean
  scale?: number
  disabled?: boolean
}) {
  const [held, setHeld] = React.useState(false)
  const [bursts, setBursts] = React.useState<WashBurst[]>([])
  const seq = React.useRef(0)
  const drop = React.useCallback((id: number) => setBursts((prev) => prev.filter((item) => item.id !== id)), [])

  function pulse(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    const span = 2 * Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))
    setBursts((prev) => [...prev.slice(-3), { id: seq.current++, x, y, span }])
  }

  const clear = () => setHeld(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "ha-pressable ha-focus relative isolate overflow-hidden transition-[translate,scale,border-color] duration-(--ha-quick) ease-(--ha-ease) select-none data-pressing:translate-y-px data-pressing:scale-(--press-scale) motion-reduce:transition-none motion-reduce:data-pressing:translate-y-0 motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          disabled && "cursor-not-allowed opacity-45",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setHeld(true)
          pulse(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: clear,
        onPointerLeave: clear,
        onPointerCancel: clear,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setHeld(true)
          pulse(e.currentTarget)
        },
        onKeyUp: clear,
        onBlur: clear,
        children: (
          <>
            {children}
            {bursts.map((b) => (
              <CadmiumWash key={b.id} burst={b} onDone={drop} />
            ))}
          </>
        ),
      },
      props
    ),
    state: { slot: "pressable-feedback", pressing: held },
    stateAttributesMapping: { pressing: (v) => (v ? { "data-pressing": "" } : null) },
  })
}

export { PressableFeedback }
