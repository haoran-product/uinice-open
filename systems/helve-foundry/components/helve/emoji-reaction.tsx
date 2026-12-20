"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Helve Foundry
 * 30px rounded-full specimen pills (.ha-pill) pairing emoji glyphs with IBM Plex Mono tabular counts:
 * off = 1px --ha-hair outline on archival paper; pressed = cadmium wash (--ha-wash) framed in 1px carbon ink.
 * EmojiReactionAdd is a dashed circular 30px foundry trigger.
 */

const reactionPillClass =
  "ha-pill ha-focus ha-press inline-flex h-[30px] cursor-pointer items-center gap-[6px] rounded-full border px-[11px] font-ha-mono text-[12px] tracking-normal normal-case whitespace-nowrap outline-none select-none transition-[background-color,border-color,color] duration-(--ha-quick) ease-ha disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"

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
        reactionPillClass,
        "border-(--ha-hair) bg-card text-(--ha-dim) hover:border-(--ha-ink-line) hover:bg-(--ha-tray) hover:text-foreground data-pressed:border-(--ha-ink-line) data-pressed:bg-(--ha-wash) data-pressed:text-(--ha-wash-ink) data-[size=sm]:h-[26px] data-[size=sm]:gap-[4px] data-[size=sm]:px-[9px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[15px]")}>{emoji}</span>
      {shown !== undefined && <span aria-hidden className="ha-num font-ha-mono text-[11px] font-semibold">{shown}</span>}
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
        reactionPillClass,
        "w-[30px] justify-center border-dashed border-(--ha-ink-line)/60 bg-transparent px-0 text-(--ha-dim) hover:border-solid hover:border-foreground hover:bg-foreground hover:text-background aria-expanded:border-solid aria-expanded:border-foreground aria-expanded:bg-foreground aria-expanded:text-background [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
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
