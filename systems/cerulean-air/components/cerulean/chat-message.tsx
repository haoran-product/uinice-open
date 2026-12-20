import * as React from "react"

import { Button } from "@/components/cerulean/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Cerulean Air
 * calibrated to Cerulean Air AI Review: user prompts sit right-aligned in a 20px sky-tint capsule (--ca-tint / --ca-tint-ink);
 * assistant replies sit left-aligned on borderless 24px pure white cards (px 22px, py 18px), or pass `tone="atmos"` for Cerulean Air's atmospheric cerulean-to-teal Answer banner (.ca-atmos-banner).
 */
function ChatMessage({
  className,
  from,
  tone = "default",
  actions,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from: "user" | "assistant"
  /** Assistant message tone: "default" borderless white 24px card, or "atmos" cerulean-to-teal AI Answer gradient banner. */
  tone?: "default" | "atmos"
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="chat-message"
      data-from={from}
      data-tone={tone}
      className={cn("group/message flex w-full flex-col gap-[6px]", from === "user" ? "items-end" : "items-start", className)}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "max-w-[90%] min-w-0 text-[14px] leading-[1.5] break-words [&>*+*]:mt-[10px]",
          from === "user"
            ? "rounded-[20px] rounded-br-[6px] bg-(--ca-tint) px-[18px] py-[12px] text-foreground"
            : tone === "atmos"
              ? "ca-atmos-banner w-full"
              : "rounded-[24px] rounded-bl-[8px] bg-card px-[22px] py-[18px] text-card-foreground"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("flex items-center gap-[4px] px-[4px]", className)} {...props} />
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
      size="icon-sm"
      aria-label={label}
      title={label}
      className={cn("text-(--ca-muted-2) hover:text-foreground", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
