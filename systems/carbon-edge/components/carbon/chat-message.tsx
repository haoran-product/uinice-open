import * as React from "react"

import { Button } from "@/components/carbon/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Carbon Edge
 * Sharp 0px Carbon conversation blocks (zero corner tucking, zero bubble radius):
 * `from="user"` aligns right on `--ce-brand-tint` with a 3px right IBM Blue rail (`border-r-[3px] border-r-(--ce-brand)`);
 * `from="assistant"` aligns left on `.ce-tile` (`--ce-layer-01`) with a 1px `--ce-rule` hairline frame.
 * Body uses 14px/20px IBM Plex Sans (`tracking-[0.16px]`) inside `p-4`; `actions` renders a crisp row of 0px icon actions below.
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
      className={cn("group/message flex w-full flex-col gap-1.5", from === "user" ? "items-end" : "items-start", className)}
      {...props}
    >
      <div
        data-slot="chat-message-content"
        className={cn(
          "max-w-[88%] min-w-0 rounded-none p-4 font-ce-sans text-[14px] leading-[20px] font-normal tracking-[0.16px] break-words [&>*+*]:mt-2",
          from === "user"
            ? "border border-(--ce-brand-tint-border) border-r-[3px] border-r-(--ce-brand) bg-(--ce-brand-tint) text-foreground"
            : "ce-tile border border-(--ce-rule) bg-(--ce-layer-01) text-card-foreground"
        )}
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("flex items-center gap-0.5", className)} {...props} />
}

/** Sharp 0px icon-only action under a message. `label` becomes the accessible name and the hover title. */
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
      className={cn("rounded-none text-muted-foreground hover:text-foreground", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
