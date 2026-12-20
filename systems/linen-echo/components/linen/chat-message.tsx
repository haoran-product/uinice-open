"use client"

/**
 * ChatMessage · Linen Echo
 * Asymmetric studio dialogue layout: user turns sit in subtle #FAFAFA 16px hairline-bordered
 * capsules while assistant turns render on clean optical-ring cards (.le-ring-card) with 75ms actions.
 */

import * as React from "react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

function ChatMessage({
  className,
  role,
  from,
  author,
  time,
  actions,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  role?: "user" | "assistant" | "system"
  from?: "user" | "assistant" | "system"
  author?: React.ReactNode
  time?: React.ReactNode
  actions?: React.ReactNode
}) {
  const sender = from ?? role ?? "assistant"
  const isUser = sender === "user"
  const isSystem = sender === "system"

  if (isSystem) {
    return (
      <article
        data-slot="chat-message"
        data-role="system"
        className={cn(
          "mx-auto max-w-[540px] rounded-full border border-(--le-hair) bg-(--le-rail) px-[14px] py-[5px] text-center font-le-sans text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted)",
          className
        )}
        {...props}
      >
        {children}
      </article>
    )
  }

  return (
    <article
      data-slot="chat-message"
      data-role={sender}
      className={cn(
        "group/msg flex w-full flex-col gap-[6px] font-le-sans",
        isUser ? "items-end" : "items-start",
        className
      )}
      {...props}
    >
      {(author || time) && (
        <div className="flex items-center gap-[8px] px-[4px]">
          {author && (
            <span className="text-[12px] leading-[16px] font-medium tracking-[0.03px] text-foreground">
              {author}
            </span>
          )}
          {time && (
            <span className="le-figure font-le-mono text-[11px] leading-[16px] text-(--le-faint)">
              {time}
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "max-w-[82%] text-[14px] leading-[22px]",
          isUser
            ? "rounded-[18px] border border-(--le-edge) bg-(--le-rail) px-[16px] py-[11px] text-foreground"
            : "le-ring-card rounded-[16px] px-[16px] py-[12px] text-foreground"
        )}
      >
        {children}
      </div>
      {actions && (
        <div className="flex items-center gap-[4px] px-[2px] opacity-85 transition-opacity duration-[75ms] group-hover/msg:opacity-100">
          {actions}
        </div>
      )}
    </article>
  )
}

function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-message-actions"
      className={cn("inline-flex items-center gap-[2px]", className)}
      {...props}
    />
  )
}

function ChatMessageAction({
  className,
  variant = "ghost",
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="chat-message-action"
      variant={variant}
      size={size}
      className={cn("rounded-[6px] text-(--le-muted) hover:text-foreground", className)}
      {...props}
    />
  )
}

export { ChatMessage, ChatMessageActions, ChatMessageAction }
