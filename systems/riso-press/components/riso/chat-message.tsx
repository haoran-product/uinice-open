import * as React from "react"

import { Button } from "@/components/riso/button"
import { cn } from "@/lib/utils"

/**
 * ChatMessage · Riso Press
 * An interview transcript in a zine, not a bubble: each turn opens on a byline (author mono 11px bold, a solid
 * .dr-chip role mark, time mono 10px) over a 1px hairline, then 14px Work Sans body. User turns are set off in a
 * right-aligned soft carmine slip with a 2px ink frame and 3px drum-1 top rule; nothing is rounded, nothing floats.
 *   <ChatMessage from="assistant" author="Field desk" time="09:41" actions={<ChatMessageAction label="Copy">…</ChatMessageAction>}>…</ChatMessage>
 */
function ChatMessage({
  className,
  from,
  actions,
  author,
  time,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from: "user" | "assistant"
  actions?: React.ReactNode
  /** Byline name, printed before the role chip. */
  author?: React.ReactNode
  /** Byline time, printed after the role chip. */
  time?: React.ReactNode
}) {
  const user = from === "user"
  return (
    <div
      data-slot="chat-message"
      data-from={from}
      className={cn(
        "group/message grid w-full min-w-0 content-start gap-[6px] border-t border-foreground/40 pt-[10px]",
        user && "ml-auto max-w-[88%] border-2 border-(--dr-rule) border-t-[3px] border-t-primary bg-(--dr-pink-soft) px-[14px] pt-[10px] pb-[12px]",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-x-[8px] gap-y-[2px]">
        {author != null && (
          <span className="font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase">{author}</span>
        )}
        <span className={cn("dr-chip", user && "bg-primary text-primary-foreground")}>{user ? "You" : "Assistant"}</span>
        {time != null && <span className="dr-folio text-faint">{time}</span>}
      </div>
      <div
        data-slot="chat-message-content"
        className="min-w-0 font-dr-sans text-[14px] leading-[1.5] break-words [&>*+*]:mt-[10px]"
      >
        {children}
      </div>
      {actions != null && <ChatMessageActions>{actions}</ChatMessageActions>}
    </div>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chat-message-actions" className={cn("-ml-[6px] flex items-center", className)} {...props} />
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
      className={cn("size-[30px] rounded-none border-0 hover:bg-transparent hover:text-primary", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
