"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Citron Block
 * Measured from the kit's Bubble reaction capsule: 26px tall (22px sm), rounded-full, 2px solid black border,
 * 2px hard shadow, bold tabular count. Pressed toggles flip to solid citron with black ink and collapsed shadow.
 */

const reactionPill =
  "inline-flex h-[26px] cursor-pointer items-center gap-[5px] rounded-full border-2 border-border px-[8px] py-[2px] text-[13px] whitespace-nowrap shadow-cb-tight outline-none select-none transition-[translate,background-color,box-shadow] duration-(--cb-quick) ease-cb hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none motion-reduce:hover:translate-none"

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
        reactionPill,
        "bg-card text-foreground hover:bg-citron-tint data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:shadow-none data-[size=sm]:h-[22px] data-[size=sm]:gap-[4px] data-[size=sm]:px-[6px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[15px]")}>{emoji}</span>
      {shown !== undefined && <span aria-hidden className="cb-figure font-cb-mono text-[11px] font-bold">{shown}</span>}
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
        reactionPill,
        "w-[28px] justify-center bg-paper-alt px-0 text-foreground hover:bg-citron-tint aria-expanded:bg-primary aria-expanded:text-primary-foreground [&_svg]:size-[14px] [&_svg]:stroke-[2.25]",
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
