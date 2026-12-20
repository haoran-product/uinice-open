"use client"

/**
 * EmojiReaction · Linen Echo
 * 28px 8px-radius bordered review reaction chips with Fragment Mono counters and near-black
 * pressed outline contrast.
 */

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { SmilePlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function EmojiReactionButton({
  className,
  emoji,
  label,
  count,
  size = "default",
  ...props
}: Omit<TogglePrimitive.Props, "children"> & {
  emoji: React.ReactNode
  label?: string
  count?: number
  size?: "sm" | "default"
}) {
  return (
    <TogglePrimitive
      data-slot="emoji-reaction-button"
      aria-label={label ?? (typeof emoji === "string" ? `React ${emoji}` : "React")}
      className={cn(
        "le-react-chip le-focus le-press",
        size === "sm" ? "h-[24px] px-[7px] text-[12px]" : "h-[28px] px-[9px] text-[13px]",
        className
      )}
      {...props}
    >
      <span aria-hidden="true">{emoji}</span>
      {count !== undefined && (
        <span className="le-figure font-le-mono text-[11.5px] text-(--le-muted)">{count}</span>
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
      className={cn("le-react-add le-focus le-press", className)}
      {...props}
    >
      <SmilePlusIcon className="size-[14px]" />
    </button>
  )
}

function EmojiReactions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="emoji-reactions"
      className={cn("flex flex-wrap items-center gap-[6px]", className)}
      {...props}
    />
  )
}

export { EmojiReactionButton, EmojiReactions, EmojiReactionAdd }
