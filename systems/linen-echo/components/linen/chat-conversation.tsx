"use client"

/**
 * ChatConversation · Linen Echo
 * Scrollable pure-white editorial conversation stream with automatic bottom pinning and a
 * floating 32px bordered capsule scroll-to-latest button.
 */

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

type ConvCtxValue = {
  viewportRef: React.RefObject<HTMLDivElement | null>
  atBottom: boolean
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const ConvCtx = React.createContext<ConvCtxValue | null>(null)

function useChatConversation() {
  const ctx = React.useContext(ConvCtx)
  if (!ctx) throw new Error("ChatConversation subcomponents must be used inside <ChatConversation>")
  return ctx
}

function ChatConversation({ className, children, ...props }: React.ComponentProps<"div">) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [atBottom, setAtBottom] = React.useState(true)

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = viewportRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior })
  }, [])

  React.useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const onScroll = () => {
      const gap = el.scrollHeight - el.scrollTop - el.clientHeight
      setAtBottom(gap < 48)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <ConvCtx.Provider value={{ viewportRef, atBottom, scrollToBottom }}>
      <div
        data-slot="chat-conversation"
        className={cn("relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background font-le-sans", className)}
        {...props}
      >
        {children}
      </div>
    </ConvCtx.Provider>
  )
}

function ChatConversationContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { viewportRef } = useChatConversation()
  return (
    <div
      ref={viewportRef}
      data-slot="chat-conversation-content"
      className={cn(
        "flex flex-1 flex-col gap-[16px] overflow-y-auto px-[20px] py-[20px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function ChatConversationScrollButton({
  className,
  label = "Latest message",
  ...props
}: React.ComponentProps<typeof Button> & { label?: string }) {
  const { atBottom, scrollToBottom } = useChatConversation()
  if (atBottom) return null

  return (
    <Button
      data-slot="chat-conversation-scroll-button"
      type="button"
      variant="soft"
      size="sm"
      onClick={() => scrollToBottom("smooth")}
      className={cn(
        "absolute bottom-[14px] left-1/2 z-20 -translate-x-1/2 rounded-full px-[12px] shadow-(--le-shadow-float)",
        className
      )}
      {...props}
    >
      <ArrowDownIcon className="size-[13px]" />
      <span>{label}</span>
    </Button>
  )
}

export {
  ChatConversation,
  ChatConversationContent,
  ChatConversationScrollButton,
  useChatConversation,
}
