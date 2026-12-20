"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/sage/button"
import { cn } from "@/lib/utils"

/**
 * ChatConversation · Sage Botanica
 * Auto-sticking botanical transcript viewport (`gap-[16px]`, `px-[19px] py-[22px]`) with a subtle top dew fade,
 * sage-scoop scrollbar tint, and a 38×38 (`rounded-[12px]`) squircle "jump to latest" tile carrying canopy elevation.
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

function useConversationState() {
  const ctx = React.useContext(ChatConversationContext)
  if (!ctx) throw new Error("Wrap chat parts inside <ChatConversation>.")
  return ctx
}

function useChatConversation() {
  const ctx = useConversationState()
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
        className={cn("relative isolate flex min-h-0 flex-col overflow-hidden border-b border-(--sb-vein)", className)}
        {...props}
      />
    </ChatConversationContext.Provider>
  )
}

function ChatConversationContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { scrollRef, contentRef, setAtBottom, stick, pinning, threshold } = useConversationState()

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

    const events: [keyof HTMLElementEventMap, EventListener][] = [
      ["scroll", onScroll],
      ["wheel", release],
      ["touchmove", release],
      ["keydown", onKey as EventListener],
    ]
    for (const [name, fn] of events) el.addEventListener(name, fn, { passive: name !== "keydown" })
    return () => {
      ro.disconnect()
      for (const [name, fn] of events) el.removeEventListener(name, fn)
    }
  }, [scrollRef, contentRef, setAtBottom, stick, pinning, threshold])

  return (
    <div
      ref={scrollRef}
      data-slot="chat-conversation-viewport"
      role="log"
      aria-label={props["aria-label"] ?? "Conversation"}
      tabIndex={0}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none [scrollbar-width:thin] [scrollbar-color:var(--sb-scoop)_transparent] [mask-image:linear-gradient(to_bottom,transparent,black_18px)] focus-visible:outline-[1.5px] focus-visible:-outline-offset-[2px] focus-visible:outline-ring"
    >
      <div
        ref={contentRef}
        data-slot="chat-conversation-content"
        className={cn("flex flex-col gap-[16px] px-[19px] pt-[22px] pb-[28px]", className)}
        {...props}
      >
        {children}
      </div>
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
  const labelled = children != null

  return (
    <Button
      data-slot="chat-conversation-scroll-button"
      data-visible={!atBottom || undefined}
      variant="secondary"
      size={labelled ? "xs" : "icon-sm"}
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
        "sb-canopy absolute bottom-[16px] left-1/2 z-10 -translate-x-1/2 border border-(--sb-vein) bg-card text-(--sb-brand-text) shadow-sb-canopy transition-[opacity,translate] duration-[180ms] ease-(--sb-ease) motion-reduce:transition-none",
        atBottom ? "pointer-events-none translate-y-[8px] opacity-0" : "translate-y-0 opacity-100",
        labelled && "rounded-[12px] px-[12px]",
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
