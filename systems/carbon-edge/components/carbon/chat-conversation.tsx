"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/carbon/button"
import { cn } from "@/lib/utils"

/**
 * ChatConversation · Carbon Edge
 * Scrolling message log with `.ce-focus` keyboard focus outline and auto-stick to the latest message while streaming.
 * Scrolling up reveals a sharp 0px Carbon Gray 80 (`variant="secondary"`) floating jump button (`shadow-ce-float`, zero pill rounding).
 * Give ChatConversation a height (`flex-1 min-h-0` inside a column, or `h-[480px]`).
 *   <ChatConversation className="flex-1">
 *     <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
 *     <ChatConversationScrollButton />
 *   </ChatConversation>
 */
type ChatConversationContextValue = {
  scrollRef: React.RefObject<HTMLDivElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
  atBottom: boolean
  setAtBottom: (v: boolean) => void
  stick: React.RefObject<boolean>
  pinning: React.RefObject<boolean>
  threshold: number
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const ChatConversationContext = React.createContext<ChatConversationContextValue | null>(null)

function useChatConversation() {
  const ctx = React.useContext(ChatConversationContext)
  if (!ctx) throw new Error("ChatConversation parts must be used inside <ChatConversation>.")
  return { atBottom: ctx.atBottom, scrollToBottom: ctx.scrollToBottom }
}

function ChatConversation({
  className,
  threshold = 48,
  ...props
}: React.ComponentProps<"div"> & {
  /** Distance from the bottom (px) that still counts as "at the bottom". */
  threshold?: number
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const stick = React.useRef(true)
  const pinning = React.useRef(false)
  const [atBottom, setAtBottom] = React.useState(true)

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = scrollRef.current
    if (!el) return
    stick.current = true
    pinning.current = behavior === "smooth"
    setAtBottom(true)
    el.scrollTo({ top: el.scrollHeight, behavior })
  }, [])

  const ctx = React.useMemo(
    () => ({ scrollRef, contentRef, atBottom, setAtBottom, stick, pinning, threshold, scrollToBottom }),
    [atBottom, threshold, scrollToBottom]
  )

  return (
    <ChatConversationContext.Provider value={ctx}>
      <div
        data-slot="chat-conversation"
        data-at-bottom={atBottom || undefined}
        className={cn("relative flex min-h-0 flex-col overflow-hidden", className)}
        {...props}
      />
    </ChatConversationContext.Provider>
  )
}

function ChatConversationContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const ctx = React.useContext(ChatConversationContext)
  if (!ctx) throw new Error("ChatConversationContent must be used inside <ChatConversation>.")
  const { scrollRef, contentRef, setAtBottom, stick, pinning, threshold } = ctx

  React.useEffect(() => {
    const el = scrollRef.current
    const content = contentRef.current
    if (!el || !content) return
    const distance = () => el.scrollHeight - el.scrollTop - el.clientHeight

    el.scrollTop = el.scrollHeight

    const onScroll = () => {
      const near = distance() <= threshold
      if (near) pinning.current = false
      if (pinning.current) return
      stick.current = near
      setAtBottom(near)
    }
    const release = () => {
      pinning.current = false
    }
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "PageUp", "Home"].includes(e.key)) release()
    }

    const ro = new ResizeObserver(() => {
      if (stick.current) el.scrollTop = el.scrollHeight
      else setAtBottom(distance() <= threshold)
    })
    ro.observe(content)
    ro.observe(el)

    el.addEventListener("scroll", onScroll, { passive: true })
    el.addEventListener("wheel", release, { passive: true })
    el.addEventListener("touchmove", release, { passive: true })
    el.addEventListener("keydown", onKey)
    return () => {
      ro.disconnect()
      el.removeEventListener("scroll", onScroll)
      el.removeEventListener("wheel", release)
      el.removeEventListener("touchmove", release)
      el.removeEventListener("keydown", onKey)
    }
  }, [scrollRef, contentRef, setAtBottom, stick, pinning, threshold])

  return (
    <div
      ref={scrollRef}
      data-slot="chat-conversation-viewport"
      role="log"
      aria-label={props["aria-label"] ?? "Conversation"}
      tabIndex={0}
      className="ce-focus min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-none bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground [scrollbar-width:thin]"
    >
      <div ref={contentRef} data-slot="chat-conversation-content" className={cn("flex flex-col gap-4 px-4 py-5", className)} {...props}>
        {children}
      </div>
    </div>
  )
}

/** Shows while the reader is scrolled up. Sharp 0px Carbon Gray 80 jump button; children add a compact label. */
function ChatConversationScrollButton({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { atBottom, scrollToBottom } = useChatConversation()
  const labelled = children != null

  return (
    <Button
      data-slot="chat-conversation-scroll-button"
      data-visible={!atBottom || undefined}
      variant="secondary"
      size={labelled ? "sm" : "icon-sm"}
      aria-label={labelled ? undefined : "Jump to latest"}
      title={labelled ? undefined : "Jump to latest"}
      aria-hidden={atBottom || undefined}
      tabIndex={atBottom ? -1 : undefined}
      inert={atBottom || undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) scrollToBottom("smooth")
      }}
      className={cn(
        "absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-none border border-(--ce-rule-inverse) text-[12px] leading-[16px] font-semibold tracking-[0.32px] shadow-ce-float transition-[opacity,translate] duration-150 ease-ce motion-reduce:transition-none",
        atBottom ? "pointer-events-none translate-y-2 opacity-0" : "translate-y-0 opacity-100",
        className
      )}
      {...props}
    >
      <ArrowDownIcon aria-hidden />
      {children}
    </Button>
  )
}

export { ChatConversation, ChatConversationContent, ChatConversationScrollButton, useChatConversation }
