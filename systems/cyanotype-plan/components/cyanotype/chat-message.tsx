import * as React from "react"

import { Button } from "@/components/cyanotype/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Cyanotype Plan
 * Blueprint flow-node transcript cards: user = full-perimeter primary-bordered .hb-selected drafting block
 * aligned right; assistant = 8px .hb-board response sheet aligned left with corner calibration ticks.
 * Action bar sits inside a compact recessed .hb-tray below the bubble.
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
      className={cn("group/message flex w-full flex-col gap-[8px]", from === "user" ? "items-end" : "items-start", className)}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "max-w-[88%] min-w-0 font-hb-sans text-[14px] leading-[22px] break-words [&>*+*]:mt-[10px]",
          from === "user"
            ? "hb-selected rounded-(--hb-r-node) rounded-ee-(--hb-r-check) border px-[16px] py-[12px]"
            : "hb-board rounded-es-(--hb-r-check) px-[18px] py-[14px]"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("hb-tray gap-[2px] p-[2px]", className)} {...props} />
}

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
      className={cn("text-(--hb-ink-dim) hover:bg-card hover:text-primary", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
