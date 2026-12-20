"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Sage Botanica
 * Botanical reaction chips (`h-[30px] rounded-[12px]`, sm `h-[24px] rounded-[10px]`): flat misty card with
 * 1px `--sb-vein` border when off, shifting to `--sb-leaf` wash with `--sb-brand` border and Outfit tabular count when active.
 * `EmojiReactionAdd` is a 30×30 (`rounded-[10px]`) mini-squircle trigger.
 *   <EmojiReactions><EmojiReactionButton emoji="🌿" label="Botanical" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>
 */

const pill =
  "sb-press inline-flex h-[30px] cursor-pointer items-center gap-[6px] rounded-[12px] px-[10px] text-[13px] whitespace-nowrap outline-none select-none transition-[background-color,border-color,color,transform] duration-[180ms] ease-(--sb-ease) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"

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
  /** Accessible name, e.g. "Thumbs up". */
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
        "border border-(--sb-vein) bg-card text-(--sb-mist) hover:border-(--sb-stem) hover:bg-(--sb-dew) hover:text-foreground data-pressed:border-primary data-pressed:bg-(--sb-leaf) data-pressed:text-(--sb-leaf-ink) data-[size=sm]:h-[24px] data-[size=sm]:gap-[4px] data-[size=sm]:rounded-[10px] data-[size=sm]:px-[8px] data-[size=sm]:text-[12px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[15px]")}>
        {emoji}
      </span>
      {shown !== undefined && (
        <span aria-hidden className="font-sb-display tabular-nums text-[12px] font-semibold leading-none">
          {shown}
        </span>
      )}
    </TogglePrimitive>
  )
}

function EmojiReactionAdd({
  className,
  label = "Add reaction",
  ...props
}: React.ComponentProps<"button"> & { label?: string }) {
  return (
    <button
      type="button"
      data-slot="emoji-reaction-add"
      aria-label={label}
      className={cn(
        pill,
        "sb-squircle-mini size-[30px] justify-center rounded-[10px] border border-(--sb-vein) bg-card px-0 text-(--sb-mist) hover:border-(--sb-stem) hover:bg-(--sb-leaf) hover:text-(--sb-brand-text) aria-expanded:border-primary aria-expanded:bg-(--sb-leaf) aria-expanded:text-(--sb-brand-text) [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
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
      className={cn("flex flex-wrap items-center gap-[6px]", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
