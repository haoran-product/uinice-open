"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Emoji Reaction · Carbon Edge
 * Pill Tag reaction chips (`.ce-tag` geometry, `24px`/`28px` height) with tabular count (`ce-meta`) and `aria-pressed` toggle state.
 * Unpressed = flat `--ce-layer-01` tag with 1px `--ce-rule` border; pressed = Carbon Blue tag fill (`--ce-brand-tag-bg` / `--ce-brand-tag-fg`)
 * with 1px IBM Blue border and semibold count. EmojiReactionAdd is a matching crisp add-reaction trigger with `.ce-focus`.
 *   <EmojiReactions><EmojiReactionButton emoji="👍" label="Thumbs up" count={4} defaultPressed /><EmojiReactionAdd /></EmojiReactions>
 */

const pill =
  "ce-tag ce-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[12px] leading-[16px] whitespace-nowrap select-none transition-colors duration-(--ce-quick) ease-ce disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"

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
        "border border-(--ce-rule) bg-(--ce-layer-01) text-foreground hover:border-(--ce-rule-strong) hover:bg-(--ce-layer-hover) data-pressed:border-(--ce-brand) data-pressed:bg-(--ce-brand-tag-bg) data-pressed:text-(--ce-brand-tag-fg) data-[size=sm]:h-6 data-[size=sm]:gap-1 data-[size=sm]:px-2",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("leading-none", size === "sm" ? "text-[13px]" : "text-[14px]")}>{emoji}</span>
      {shown !== undefined && <span aria-hidden className="ce-meta font-semibold">{shown}</span>}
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
        "w-7 justify-center border border-(--ce-rule) bg-transparent px-0 text-muted-foreground hover:bg-(--ce-layer-hover) hover:text-foreground aria-expanded:bg-(--ce-layer-selected) aria-expanded:text-foreground [&_svg]:size-3.5",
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
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
