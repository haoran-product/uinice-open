"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Terracotta Linen
 * 28px-tall 6px squircle reaction chips: 0.5px 30%-ink hairline off, shifting to soft terracotta
 * wash with a 0.5px terracotta border and JetBrains Mono tabular count when pressed.
 */

const chipBase =
  "tl-press tl-focus inline-flex h-(--tl-h-sm) cursor-pointer items-center gap-(--tl-gap-xs) rounded-[6px] border-(length:--tl-hair-w) px-(--tl-px-sm) text-(length:--tl-text-sm) leading-none whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"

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
        chipBase,
        "border-(--tl-hair-mid) bg-card text-(--tl-ink-2) hover:border-(--tl-hair-strong) hover:bg-(--tl-stone) data-pressed:border-primary/60 data-pressed:bg-(--tl-wash) data-pressed:text-(--tl-wash-ink) data-[size=sm]:h-(--tl-h-xs) data-[size=sm]:gap-[4px] data-[size=sm]:px-[6px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-(length:--tl-text-sm)" : "text-[15px]")}>
        {emoji}
      </span>
      {shown !== undefined && (
        <span aria-hidden className="font-tl-mono text-(length:--tl-text-2xs) leading-none font-medium tabular-nums">
          {shown}
        </span>
      )}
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
        chipBase,
        "w-[28px] justify-center border-transparent bg-transparent px-0 text-(--tl-ink-3) hover:border-(--tl-hair-mid) hover:bg-(--tl-stone) hover:text-foreground aria-expanded:border-(--tl-hair-mid) aria-expanded:bg-(--tl-stone) aria-expanded:text-foreground [&_svg]:size-[16px] [&_svg]:stroke-[1.5]",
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
      className={cn("flex flex-wrap items-center gap-(--tl-gap-xs)", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
