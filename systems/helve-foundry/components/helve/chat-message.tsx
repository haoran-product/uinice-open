import * as React from "react"

import { Button } from "@/components/helve/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Helve Foundry
 * Flat 2px Swiss transcript plates capped at 88% width (zero bubble tails, zero left bars):
 * user turns sit on cadmium wash (--ha-wash) framed in 1px carbon ink with a 2px cadmium crown rule;
 * assistant turns sit on archival white paper crowned by a 1px hairline rule.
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
          "max-w-[88%] min-w-0 rounded-(--ha-ctl-r) border-t px-[18px] py-[14px] font-ha-sans text-[15px] leading-[1.52] break-words shadow-none [&>*+*]:mt-[10px]",
          from === "user"
            ? "border border-(--ha-ink-line) border-t-primary bg-(--ha-wash) text-(--ha-wash-ink)"
            : "ha-callout-plate border border-(--ha-hair) border-t-foreground bg-card text-card-foreground"
        )}
      >
        <div
          aria-hidden
          className={cn(
            "mb-[8px] flex items-center justify-between gap-[12px] border-b pb-[6px] font-ha-mono text-[10px]",
            from === "user" ? "border-(--ha-ink-line)/25 text-(--ha-wash-ink)/75" : "border-(--ha-hair) text-(--ha-dim)"
          )}
        >
          <span className="ha-index">{from === "user" ? "YOU" : "ASSISTANT"}</span>
        </div>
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
      className={cn("inline-flex items-center gap-[4px] border border-(--ha-hair) bg-(--ha-tray)/65 p-[2px]", className)}
      {...props}
    />
  )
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
      className={cn("rounded-(--ha-ctl-r) text-(--ha-dim) hover:bg-foreground hover:text-background", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
