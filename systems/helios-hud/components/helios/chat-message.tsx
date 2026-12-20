import * as React from "react"

import { Button } from "@/components/helios/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Helios HUD
 * One transmission in a comms log, not a bubble: a 44px gutter with the speaker code, then the body, full width.
 * from="user" → code OPR, gold square beacon and a soft gold wash; from="assistant" → code AGT, cyan beacon, crisp card surface.
 * The speaker code is Azeret Mono 9.5px caps with a 7px square beacon; the body is 13px Archivo on a 21px line.
 * Rows are separated by a 1px dashed hair rule. Actions sit under the body in a row of 20px outline icon keys.
 * Usage: <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>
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
  const user = from === "user"
  return (
    <div
      data-slot="chat-message"
      data-from={from}
      className={cn(
        "group/message grid w-full grid-cols-[44px_minmax(0,1fr)] gap-x-(--hh-gap-chip) gap-y-[6px] border-b-(length:--hh-hair) border-dashed border-border px-(--hh-pad-chip) py-[10px]",
        user ? "bg-soft/50 [--msg-c:var(--primary)]" : "[--msg-c:var(--hh-cyan)]",
        className
      )}
      {...props}
    >
      <span
        data-slot="chat-message-speaker"
        className="flex h-[21px] items-center gap-(--hh-gap-led) font-hh-mono text-hh-meta font-semibold tracking-[0.06em] uppercase text-(--msg-c)"
      >
        <i aria-hidden className="hh-dot" />
        {user ? "OPR" : "AGT"}
      </span>
      <div
        data-slot="chat-message-content"
        className="col-start-2 min-w-0 font-hh-sans text-hh-body leading-[21px] break-words text-foreground [&>*+*]:mt-[10px]"
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions className="col-start-2">{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("flex items-center gap-(--hh-gap-led)", className)} {...props} />
}

function ChatMessageAction({
  label,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "aria-label"> & { label: string }) {
  return (
    <Button
      data-slot="chat-message-action"
      variant="outline"
      size="icon-xs"
      aria-label={label}
      title={label}
      className={cn("text-muted-foreground hover:text-(--hh-brand-text)", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
