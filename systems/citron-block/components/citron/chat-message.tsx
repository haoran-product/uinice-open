import * as React from "react"

import { Button } from "@/components/citron/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Citron Block
 * Neo-brutal 5px-radius bordered message blocks with 4px solid black shadow: user bubbles fill
 * citron yellow (`bg-primary text-primary-foreground`) on the right; assistant bubbles sit on
 * crisp white card surfaces on the left, both capped at 88% width with 12×10px measured padding.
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
        "group/message flex w-full flex-col gap-[6px]",
        from === "user" ? "items-end" : "items-start",
        className
      )}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "cb-block max-w-[88%] min-w-0 px-[12px] py-[10px] text-[14px] leading-[22px] font-medium break-words [&>*+*]:mt-[10px]",
          from === "user"
            ? "bg-primary text-primary-foreground"
            : "bg-card text-card-foreground"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-message-actions"
      className={cn("flex items-center gap-[4px]", className)}
      {...props}
    />
  )
}

/** Icon-only action under a message. `label` becomes the accessible name and the hover title. */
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
      className={cn("text-ink-dim hover:text-ink", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
