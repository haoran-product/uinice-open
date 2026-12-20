"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Cyanotype Plan
 * Blueprint toggle reaction chip: 26px tall (.hb-h-pill, 23px when sm), 30px pill radius, 1px blueprint rule,
 * tabular mono counter; pressed state locks full-perimeter border-primary with .hb-selected cyan wash.
 *   <EmojiReactions><EmojiReactionButton emoji="👍" label="Thumbs up" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>
 */

const pill =
  "inline-flex h-(--hb-h-pill) cursor-pointer items-center gap-[6px] rounded-(--hb-r-pill) px-[10px] font-hb-mono text-[12px] whitespace-nowrap outline-none select-none transition-[background-color,border-color,scale] duration-140 ease-(--hb-ease) active:scale-95 focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none motion-reduce:active:scale-100"

function EmojiReactionButton({
  className,
  emoji,
  label,
  count,
  pressed,
  defaultPressed = false,
  onPressedChange,
  size = "default",
  ...props
}: Omit<TogglePrimitive.Props, "children" | "pressed" | "defaultPressed" | "onPressedChange"> & {
  emoji: string
  label: string
  count?: number
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  size?: "sm" | "default"
}) {
  const [inner, setInner] = React.useState(defaultPressed)
  const controlled = pressed !== undefined
  const on = controlled ? pressed : inner
  const shown = count === undefined ? undefined : controlled ? count : count + (on ? 1 : 0) - (defaultPressed ? 1 : 0)

  return (
    <TogglePrimitive
      data-slot="emoji-reaction"
      data-size={size}
      pressed={on}
      onPressedChange={(next) => {
        if (!controlled) setInner(next)
        onPressedChange?.(next)
      }}
      aria-label={shown === undefined ? label : `${label}, ${shown}`}
      className={cn(
        pill,
        "border border-(--hb-rule) bg-card text-muted-foreground hover:border-primary hover:bg-(--hb-well) data-pressed:border-primary data-pressed:bg-(--hb-select) data-pressed:text-(--hb-select-ink) data-[size=sm]:h-(--hb-h-xs) data-[size=sm]:gap-[4px] data-[size=sm]:px-[8px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[15px]")}>{emoji}</span>
      {shown !== undefined && <span aria-hidden className="tabular-nums font-semibold">{shown}</span>}
    </TogglePrimitive>
  )
}

function EmojiReactionAdd({ className, label = "Add reaction", ...props }: React.ComponentProps<"button"> & { label?: string }) {
  return (
    <button
      type="button"
      data-slot="emoji-reaction-add"
      aria-label={label}
      className={cn(
        pill,
        "w-(--hb-h-pill) justify-center border border-dashed border-(--hb-dash) bg-transparent px-0 text-(--hb-ink-dim) hover:border-solid hover:border-primary hover:bg-(--hb-select) hover:text-(--hb-select-ink) aria-expanded:border-solid aria-expanded:border-primary aria-expanded:bg-(--hb-select) [&_svg]:size-[14px] [&_svg]:stroke-[1.5]",
        className
      )}
      {...props}
    >
      <SmilePlusIcon />
    </button>
  )
}

function EmojiReactions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-label="Reactions"
      data-slot="emoji-reactions"
      className={cn("flex flex-wrap items-center gap-[8px]", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
