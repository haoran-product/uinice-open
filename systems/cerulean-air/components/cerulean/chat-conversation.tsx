"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/cerulean/button"
import { cn } from "@/lib/utils"

/**
 * ChatConversation · Cerulean Air
 * Open sky-mist AI Review reading stream (max-w-[780px], 18px vertical card rhythm) with soft top/bottom
 * sky-mist edge fades, auto-stick scroll tracking, and a frosted .ca-dock ocean-ink jump-to-latest pill.
 */
type StreamState = {
  viewport: React.RefObject<HTMLDivElement | null>
  inner: React.RefObject<HTMLDivElement | null>
  atBottom: boolean
  setAtBottom: (v: boolean) => void
  stick: React.RefObject<boolean>
  pinning: React.RefObject<boolean>
  threshold: number
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const StreamContext = React.createContext<StreamState | null>(null)

function useChatConversation() {
  const ctx = React.useContext(StreamContext)
  if (!ctx) throw new Error("useChatConversation requires a parent <ChatConversation>.")
  return { atBottom: ctx.atBottom, scrollToBottom: ctx.scrollToBottom }
}

function ChatConversation({
  className,
  threshold = 48,
  ...props
}: React.ComponentProps<"div"> & {
  threshold?: number
}) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const inner = React.useRef<HTMLDivElement>(null)
  const stick = React.useRef(true)
  const pinning = React.useRef(false)
  const [atBottom, setAtBottom] = React.useState(true)

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = viewport.current
    if (!el) return
    stick.current = true
    pinning.current = behavior === "smooth"
    setAtBottom(true)
    el.scrollTo({ top: el.scrollHeight, behavior })
  }, [])

  const ctx = React.useMemo(
    () => ({ viewport, inner, atBottom, setAtBottom, stick, pinning, threshold, scrollToBottom }),
    [atBottom, threshold, scrollToBottom]
  )

  return (
    <StreamContext.Provider value={ctx}>
      <div
        data-slot="chat-conversation"
        data-at-bottom={atBottom || undefined}
        className={cn(
          "relative flex min-h-0 flex-col overflow-hidden rounded-[24px] bg-background/75",
          className
        )}
        {...props}
      />
    </StreamContext.Provider>
  )
}

function ChatConversationContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const ctx = React.useContext(StreamContext)
  if (!ctx) throw new Error("ChatConversationContent requires a parent <ChatConversation>.")
  const { viewport, inner, setAtBottom, stick, pinning, threshold } = ctx

  React.useEffect(() => {
    const el = viewport.current
    const content = inner.current
    if (!el || !content) return
    const gap = () => el.scrollHeight - el.scrollTop - el.clientHeight

    el.scrollTop = el.scrollHeight

    const handleScroll = () => {
      const near = gap() <= threshold
      if (near) pinning.current = false
      if (pinning.current) return
      stick.current = near
      setAtBottom(near)
    }
    const unlock = () => {
      pinning.current = false
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "Home") unlock()
    }

    const observer = new ResizeObserver(() => {
      if (stick.current) el.scrollTop = el.scrollHeight
      else setAtBottom(gap() <= threshold)
    })
    observer.observe(content)
    observer.observe(el)

    el.addEventListener("scroll", handleScroll, { passive: true })
    el.addEventListener("wheel", unlock, { passive: true })
    el.addEventListener("touchmove", unlock, { passive: true })
    el.addEventListener("keydown", handleKey)
    return () => {
      observer.disconnect()
      el.removeEventListener("scroll", handleScroll)
      el.removeEventListener("wheel", unlock)
      el.removeEventListener("touchmove", unlock)
      el.removeEventListener("keydown", handleKey)
    }
  }, [viewport, inner, setAtBottom, stick, pinning, threshold])

  return (
    <div
      ref={viewport}
      data-slot="chat-conversation-viewport"
      role="log"
      aria-label={props["aria-label"] ?? "AI Review stream"}
      tabIndex={0}
      className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring [scrollbar-width:thin]"
    >
      <div
        aria-hidden
        className="pointer-events-none sticky top-0 z-10 h-[16px] w-full bg-gradient-to-b from-background/90 to-transparent"
      />
      <div
        ref={inner}
        data-slot="chat-conversation-content"
        className={cn("mx-auto flex w-full max-w-[780px] flex-col gap-[18px] px-[22px] pb-[24px]", className)}
        {...props}
      >
        {children}
      </div>
      <div
        aria-hidden
        className="pointer-events-none sticky bottom-0 z-10 h-[18px] w-full bg-gradient-to-t from-background/90 to-transparent"
      />
    </div>
  )
}

function ChatConversationScrollButton({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { atBottom, scrollToBottom } = useChatConversation()
  const hasLabel = children != null

  return (
    <Button
      data-slot="chat-conversation-scroll-button"
      data-visible={!atBottom || undefined}
      variant="ink"
      size={hasLabel ? "sm" : "icon-sm"}
      aria-label={hasLabel ? undefined : "Scroll to latest message"}
      title={hasLabel ? undefined : "Scroll to latest message"}
      aria-hidden={atBottom || undefined}
      tabIndex={atBottom ? -1 : undefined}
      inert={atBottom || undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) scrollToBottom("smooth")
      }}
      className={cn(
        "ca-dock ca-ink absolute bottom-[18px] left-1/2 z-20 -translate-x-1/2 gap-[6px] rounded-full shadow-ca-dock transition-[opacity,translate,scale] duration-200 ease-ca motion-reduce:transition-none",
        atBottom ? "pointer-events-none translate-y-[10px] opacity-0" : "translate-y-0 opacity-100",
        className
      )}
      {...props}
    >
      <ArrowDownIcon className="size-[15px]" strokeWidth={1.35} aria-hidden />
      {children}
    </Button>
  )
}

export { ChatConversation, ChatConversationContent, ChatConversationScrollButton, useChatConversation }
