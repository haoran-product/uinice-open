"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Helios HUD
 * Sharp 0px 26px (--hh-ctl-sm, sm 20px) 1.5px framed reaction chips with a 1px-ruled tabular Azeret Mono counter.
 * Active reaction locks to a full gold perimeter frame + bold weight + soft wash; EmojiReactionAdd is a square console key.
 * Usage: <EmojiReactions><EmojiReactionButton emoji="👍" label="Ack" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>
 */

const chip =
  "hh-press inline-flex h-(--hh-ctl-sm) cursor-pointer items-center rounded-none border-(length:--hh-frame) border-border bg-card font-hh-mono text-hh-label whitespace-nowrap outline-none select-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"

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
        chip,
        "gap-(--hh-gap-led) px-(--hh-gap-led) text-muted-foreground hover:border-input hover:bg-surface-2 hover:text-foreground data-pressed:border-primary data-pressed:bg-soft data-pressed:font-bold data-pressed:text-soft-foreground data-pressed:shadow-[inset_0_0_0_1px_var(--primary)] data-[size=sm]:h-(--hh-ctl-xs) data-[size=sm]:px-1.5",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-hh-body" : "text-[14px]")}>
        {emoji}
      </span>
      {shown !== undefined && (
        <span
          aria-hidden
          className="border-l-(length:--hh-hair) border-border/80 pl-(--hh-gap-led) font-hh-mono text-hh-meta font-bold tabular-nums"
        >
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
        chip,
        "w-(--hh-ctl-sm) justify-center px-0 text-muted-foreground hover:border-primary hover:bg-soft hover:text-(--hh-brand-text) aria-expanded:border-primary aria-expanded:bg-soft aria-expanded:text-(--hh-brand-text) [&_svg]:size-3.5",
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
      className={cn("flex flex-wrap items-center gap-(--hh-gap-led)", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
