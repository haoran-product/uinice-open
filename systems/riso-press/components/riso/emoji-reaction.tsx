"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Riso Press
 * 1.5px line pill tags (.dr-tag, 30px default / 23px sm) pairing an emoji with a tabular mono tally;
 * active reactions flood solid drum-1 carmine with a 2px blue plate offset.
 * <EmojiReactions><EmojiReactionButton emoji="👍" label="Thumbs up" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>
 */

const tagBase =
  "dr-tag dr-press h-(--dr-ctl-h-sm) cursor-pointer px-[10px] text-[10px] outline-none select-none transition-colors duration-(--dr-quick) ease-dr focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none"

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
  const active = controlled ? pressed : inner
  const tally = count === undefined ? undefined : controlled ? count : count + (active ? 1 : 0) - (defaultPressed ? 1 : 0)

  return (
    <TogglePrimitive
      data-slot="emoji-reaction"
      data-size={size}
      pressed={active}
      onPressedChange={(next) => {
        if (!controlled) setInner(next)
        onPressedChange?.(next)
      }}
      aria-label={tally === undefined ? label : `${label}, ${tally}`}
      className={cn(
        tagBase,
        "text-foreground hover:bg-surface-2 data-pressed:border-(--dr-rule) data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-[size=sm]:h-(--dr-ctl-h-xs) data-[size=sm]:gap-[4px] data-[size=sm]:px-[8px]",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[12px]" : "text-[14px]")}>{emoji}</span>
      {tally !== undefined && <span aria-hidden className="dr-num text-[10px] font-bold">{tally}</span>}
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
        tagBase,
        "size-(--dr-ctl-h-sm) justify-center border-dashed px-0 text-muted-foreground hover:border-solid hover:border-primary hover:text-foreground aria-expanded:bg-foreground aria-expanded:text-background [&_svg]:size-[14px]",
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
