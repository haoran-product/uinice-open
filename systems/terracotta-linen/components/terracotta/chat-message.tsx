import * as React from "react"

import { Button } from "@/components/terracotta/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Terracotta Linen
 * Measured warm-linen conversation cadence: user turns sit in a flat 12px-radius warm-parchment block
 * (`px-(--tl-px-lg) py-[12px]`, zero border/shadow), while assistant replies flow unboxed directly on the paper surface
 * with a quiet 28px icon action rail underneath.
 *   <ChatMessage from="user">Why did refunds go up?</ChatMessage>
 *   <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>
 */
function ChatMessage({
  className,
  from,
  actions,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from: "user" | "assistant"
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="chat-message"
      data-from={from}
      className={cn(
        "group/message flex w-full flex-col gap-(--tl-gap-xs)",
        from === "user" ? "items-end" : "items-start",
        className
      )}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "tl-folio-prose min-w-0 font-tl-sans text-[15px] leading-[1.55] break-words [&>*+*]:mt-[10px]",
          from === "user"
            ? "tl-folio-well max-w-[82%] rounded-(--tl-r-menu) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-parchment) px-(--tl-px-lg) py-[12px] text-foreground"
            : "w-full max-w-full px-0 py-[2px] text-foreground"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("flex h-(--tl-h-sm) items-center gap-[4px]", className)} {...props} />
}

/** 28px ghost icon action under a message with 1.5px stroke icons. */
function ChatMessageAction({
  label,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "aria-label"> & { label: string }) {
  return (
    <Button
      data-slot="chat-message-action"
      variant="ghost"
      size="icon-xs"
      aria-label={label}
      title={label}
      className={cn("text-(--tl-ink-3) hover:text-foreground [&_svg]:stroke-[1.5]", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
