"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * Pressable Feedback · Riso Press
 * Mechanical stamp depression for any interactive element: shifts into its registration plane while pressed
 * and prints an expanding drum-2 ink impression when `ripple` is enabled (suppressed under prefers-reduced-motion).
 * <PressableFeedback render={<Card />} onClick={open}>…</PressableFeedback>
 */

type Impression = { id: number; x: number; y: number; span: number }

function InkStampPulse({ mark, onEnd }: { mark: Impression; onEnd: (id: number) => void }) {
  const spanRef = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const node = spanRef.current
    if (!node || typeof node.animate !== "function") return onEnd(mark.id)
    const anim = node.animate(
      [
        { transform: "scale(0)", opacity: 0.7 },
        { transform: "scale(1)", opacity: 0 },
      ],
      { duration: 360, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    )
    anim.onfinish = () => onEnd(mark.id)
    return () => anim.cancel()
  }, [mark.id, onEnd])
  return (
    <span
      ref={spanRef}
      aria-hidden
      data-slot="pressable-ripple"
      className="pointer-events-none absolute rounded-full bg-(--dr-ink-blue)/15"
      style={{ left: mark.x - mark.span / 2, top: mark.y - mark.span / 2, width: mark.span, height: mark.span }}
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
  /** Ink pulse expanding from the press point. */
  ripple?: boolean
  /** Scale while held (1 disables scaling). */
  scale?: number
  disabled?: boolean
}) {
  const [pressed, setPressed] = React.useState(false)
  const [marks, setMarks] = React.useState<Impression[]>([])
  const seqRef = React.useRef(0)
  const clearMark = React.useCallback((id: number) => setMarks((prev) => prev.filter((m) => m.id !== id)), [])

  function stampAt(el: HTMLElement, clientX?: number, clientY?: number) {
    if (!ripple || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = el.getBoundingClientRect()
    const x = clientX === undefined ? box.width / 2 : clientX - box.left
    const y = clientY === undefined ? box.height / 2 : clientY - box.top
    const span = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
    setMarks((prev) => [...prev.slice(-3), { id: seqRef.current++, x, y, span }])
  }

  const lift = () => setPressed(false)

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "relative isolate overflow-hidden transition-[translate,scale] duration-(--dr-quick) ease-dr select-none motion-reduce:transition-none data-pressing:translate-[1px] data-pressing:scale-(--press-scale) motion-reduce:data-pressing:translate-0 motion-reduce:data-pressing:scale-100",
          !disabled && "cursor-pointer",
          className
        ),
        style: { ...style, ["--press-scale" as string]: String(scale) },
        "aria-disabled": disabled || undefined,
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          if (disabled || e.button !== 0) return
          setPressed(true)
          stampAt(e.currentTarget, e.clientX, e.clientY)
        },
        onPointerUp: lift,
        onPointerLeave: lift,
        onPointerCancel: lift,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (disabled || e.repeat || (e.key !== "Enter" && e.key !== " ")) return
          setPressed(true)
          stampAt(e.currentTarget)
        },
        onKeyUp: lift,
        onBlur: lift,
        children: (
          <>
            {children}
            {marks.map((m) => (
              <InkStampPulse key={m.id} mark={m} onEnd={clearMark} />
            ))}
          </>
        ),
      },
      props
    ),
    state: { slot: "pressable-feedback", pressing: pressed },
    stateAttributesMapping: { pressing: (v) => (v ? { "data-pressing": "" } : null) },
  })
}

export { PressableFeedback }
