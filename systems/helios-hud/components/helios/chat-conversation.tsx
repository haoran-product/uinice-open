"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { Button } from "@/components/helios/button"
import { cn } from "@/lib/utils"

/**
 * ChatConversation · Helios HUD
 * Tactical comms terminal viewport inside a 1.5px bracketed bezel (.hh-brackets, .hh-rail-top) with a 24px
 * `// COMMS FEED` status bar, hairline-ruled transmissions, and live pin readout (`[LOCKED]` / `[DETACHED]`).
 * Pins to the latest entry while streaming; scrolling up reveals a sharp single-chamfered (.hh-raised) jump key.
 * Usage: <ChatConversation className="flex-1"><ChatConversationContent>…</ChatConversationContent><ChatConversationScrollButton /></ChatConversation>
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
  children,
  ...props
}: React.ComponentProps<"div"> & {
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
        className={cn(
          "hh-brackets hh-rail-top relative flex min-h-0 flex-col overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
          className
        )}
        {...props}
      >
        <div
          aria-hidden
          className="flex h-(--hh-ctl-xs) shrink-0 items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase"
        >
          <span className="inline-flex items-center gap-(--hh-gap-led) text-muted-foreground">
            <span className="hh-dot" style={{ ["--hh-dot-c" as string]: atBottom ? "var(--success)" : "var(--primary)" }} />
            <span>// COMMS FEED</span>
          </span>
          <span className="text-(--hh-brand-text) tabular-nums">
            {atBottom ? "[LIVE // LOCKED]" : "[LOG // DETACHED]"}
          </span>
        </div>
        {children}
      </div>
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
      className="hh-scan min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:-outline-offset-2 focus-visible:outline-primary [scrollbar-width:thin]"
    >
      <div
        ref={contentRef}
        data-slot="chat-conversation-content"
        className={cn("flex flex-col divide-y divide-border p-(--hh-pad-chip) sm:p-(--hh-pad-tile)", className)}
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
        "hh-raised absolute bottom-(--hh-pad-chip) left-1/2 z-10 -translate-x-1/2 rounded-none font-hh-mono text-hh-micro tracking-[0.08em] uppercase shadow-hh-md transition-[opacity,translate] duration-(--hh-quick) ease-hh motion-reduce:transition-none",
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
