"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/riso/button"
import { cn } from "@/lib/utils"

/**
 * ChatConversation · Riso Press
 * The transcript column: turns run down a paper strip with 18px gutters and 18px between turns, closed by a 3px
 * ink foot rule. It sticks to the newest turn while text streams in; scroll up and an ink "latest" tab (square,
 * 30px, drum-2 plate 2px off register) is pinned to the bottom right. Give it a height (flex-1 min-h-0, h-[480px]).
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
  if (!ctx) throw new Error("Set this part inside a <ChatConversation> strip.")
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
        className={cn("relative grid min-h-0 grid-rows-[minmax(0,1fr)] overflow-hidden border-b-[3px] border-(--dr-rule)", className)}
        {...props}
      />
    </ChatConversationContext.Provider>
  )
}

function ChatConversationContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const ctx = React.useContext(ChatConversationContext)
  if (!ctx) throw new Error("Set <ChatConversationContent> inside a <ChatConversation> strip.")
  const { scrollRef, contentRef, setAtBottom, stick, pinning, threshold } = ctx

  React.useEffect(() => {
    const el = scrollRef.current
    const content = contentRef.current
    if (!el || !content) return
    const distance = () => el.scrollHeight - el.scrollTop - el.clientHeight

    // start at the newest message
    el.scrollTop = el.scrollHeight

    const onScroll = () => {
      const near = distance() <= threshold
      if (near) pinning.current = false
      if (pinning.current) return // a smooth jump is still travelling down
      stick.current = near
      setAtBottom(near)
    }
    // the reader takes over: stop any smooth jump in flight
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
      className="min-h-0 overflow-y-auto overscroll-y-contain [scrollbar-color:var(--dr-rule)_transparent] outline-none focus-visible:shadow-[inset_0_-2px_0_0_var(--primary)]"
    >
      <div ref={contentRef} data-slot="chat-conversation-content" className={cn("grid content-start gap-[18px] px-[18px] pt-[14px] pb-[32px]", className)} {...props}>
        {children}
      </div>
    </div>
  )
}

/** Shows while the reader is scrolled up. Icon-only by default; children make it a labelled ink tab ("New turns"). */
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
        "absolute right-[18px] bottom-[14px] z-10 h-[30px] min-w-[30px] rounded-none font-dr-mono text-[11px] font-bold tracking-[0.18em] transition-[opacity,bottom] duration-(--dr-quick) motion-reduce:transition-none",
        atBottom ? "pointer-events-none bottom-[6px] opacity-0" : "opacity-100",
        labelled && "px-[12px]",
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
