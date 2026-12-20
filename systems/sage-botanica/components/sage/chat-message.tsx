import * as React from "react"

import { Button } from "@/components/sage/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Sage Botanica
 * Botanical chat bubbles: user messages sit right-aligned in tonal sage wash (14px corners, 4px tucked bottom-right);
 * assistant messages sit left-aligned in misty card with a 1px vein border and a 24px leaf-cut bottom-left corner.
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
      className={cn("group/message flex w-full flex-col gap-[6px]", from === "user" ? "items-end" : "items-start", className)}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "max-w-[88%] min-w-0 rounded-[14px] px-[16px] py-[12px] text-[14px] leading-[22px] break-words [&>*+*]:mt-[10px]",
          from === "user"
            ? "rounded-br-[4px] bg-(--sb-leaf) text-(--sb-leaf-ink)"
            : "rounded-bl-[24px] border border-(--sb-vein) bg-card text-card-foreground"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("flex items-center gap-[4px]", className)} {...props} />
}

/** 30px 10px-radius mini squircle icon action under a message. */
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
      className={cn("text-(--sb-mist) hover:bg-(--sb-leaf) hover:text-(--sb-brand-text)", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
