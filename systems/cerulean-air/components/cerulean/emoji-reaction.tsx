"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Cerulean Air
 * 30px sunken sky-mist capsule reaction pill (sm 26px) matching Cerulean Air's metadata chips; pressed pills shift to sky-tint (--ca-tint / --ca-tint-ink) with a 1px cerulean outline.
 */

const pill =
  "ca-press inline-flex h-[30px] cursor-pointer items-center gap-[6px] rounded-full px-[11px] text-[13px] leading-none whitespace-nowrap outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40"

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
        "border border-transparent bg-(--ca-sunken) text-foreground hover:border-(--ca-line-strong) data-pressed:border-primary/40 data-pressed:bg-(--ca-tint) data-pressed:text-(--ca-tint-ink) data-[size=sm]:h-[26px] data-[size=sm]:gap-[5px] data-[size=sm]:px-[9px] data-[size=sm]:text-[12px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[15px]")}>{emoji}</span>
      {shown !== undefined && <span aria-hidden className="text-[12px] font-normal tabular-nums">{shown}</span>}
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
        "w-[30px] justify-center border border-border bg-card px-0 text-muted-foreground hover:border-(--ca-line-strong) hover:text-foreground aria-expanded:bg-(--ca-sunken) aria-expanded:text-foreground [&_svg]:size-[15px] [&_svg]:stroke-[1.35]",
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
