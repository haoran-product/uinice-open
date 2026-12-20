"use client"

/**
 * Assistant template · Citron Block
 * Neo-brutal AI chat workspace in the two-panel Citron Block shell: a 240px bordered conversation
 * Sidebar and a `.cb-slab` thread panel on cream paper, 12px apart. User messages fill solid citron
 * yellow with 4px black shadow; assistant replies sit in crisp white bordered blocks alongside
 * collapsible ToolCalls, square-node ChainOfThought reasoning, 56px ChatAttachments, and a bordered
 * PromptInput composer.
 *
 * Uses: Sidebar, ChatList, Button, Badge, ChatMessage, ToolCall, ChainOfThought, ChatAttachment, PromptSuggestions, PromptInput.
 * Copy to `app/assistant/page.tsx`. Below md the conversation list becomes a drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import { BarChart3, Check, Copy, Mail, Paperclip, Plus, RotateCcw, Share } from "lucide-react"

import { Badge } from "@/components/citron/badge"
import { Button } from "@/components/citron/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/citron/chain-of-thought"
import { ChatAttachment, ChatAttachments } from "@/components/citron/chat-attachment"
import { ChatList, ChatListGroup, ChatListItem } from "@/components/citron/chat-list"
import { ChatMessage, ChatMessageAction } from "@/components/citron/chat-message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/citron/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/citron/prompt-suggestion"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/citron/sidebar"
import { ToolCall } from "@/components/citron/tool-call"

/* ---------- demo data ---------- */

type Message =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "assistant"; text: string[]; followUp?: string }
  | { id: string; kind: "tool"; name: string; args: unknown; result?: unknown }

type Conversation = { id: string; title: string; when: string; messages: Message[] }

const seed: Conversation[] = [
  {
    id: "refunds",
    title: "Why did refunds go up last week?",
    when: "2 min ago",
    messages: [
      { id: "m1", kind: "user", text: "Why did refunds go up last week?" },
      {
        id: "m2",
        kind: "tool",
        name: "query_orders",
        args: { status: "refunded", from: "2026-10-20", to: "2026-10-26" },
        result: { count: 42, monthly: 31 },
      },
      {
        id: "m3",
        kind: "assistant",
        text: [
          "42 refunds last week, 11 more than the week before. 31 of them are monthly plans, all refunded within 7 days of purchase, so they match the full-refund rule.",
          "Suggestion: send a short welcome email within 10 minutes of a monthly payment, so people use what they bought.",
        ],
        followUp: "Draft the welcome email. Keep it short.",
      },
      { id: "m4", kind: "user", text: "Draft the email. Keep it short." },
      {
        id: "m5",
        kind: "assistant",
        text: [
          "Subject: Your order is ready",
          "Hi there, thanks for shopping at Marlo Market. Your order is ready in your account: it takes two minutes to set up. Reply to this email if anything gets in the way.",
        ],
      },
    ],
  },
  { id: "renewal", title: "Write a renewal reminder email", when: "Yesterday", messages: [] },
  { id: "export", title: "Summarise the orders table", when: "Yesterday", messages: [] },
  { id: "channels", title: "Compare web and mobile orders", when: "Oct 27", messages: [] },
  { id: "pricing", title: "Impact of moving lifetime to $129", when: "Oct 27", messages: [] },
]

const suggestions = [
  "Summarise this week's orders",
  "Which plan refunds the most?",
  "Draft a renewal reminder",
]

const replies = [
  [
    "Here is the short version: revenue is up 12% on September, driven by lifetime plans (41% of orders).",
    "Refunds are the one number moving the wrong way. Want me to break them down by plan?",
  ],
  [
    "Done. I looked at the last 30 days of orders: 1,284 paid, 23 refunded, average order $99.90.",
    "Nothing unusual stands out, except a spike of pending payments on Oct 26 from one card issuer.",
  ],
]

let uid = 0
const nextId = () => `n${++uid}`

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.warn("Assistant: could not copy", error)
    return false
  }
}

/* ---------- page ---------- */

export default function AssistantPage() {
  return (
    <SidebarProvider>
      <Assistant />
    </SidebarProvider>
  )
}

function Assistant() {
  const [conversations, setConversations] = React.useState(seed)
  const [activeId, setActiveId] = React.useState(seed[0].id)
  const [thinking, setThinking] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const [useOrders, setUseOrders] = React.useState(true)
  const [shared, setShared] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyCount = React.useRef(0)
  const scroller = React.useRef<HTMLDivElement>(null)
  const filePicker = React.useRef<HTMLInputElement>(null)
  const { setOpen } = useSidebar()

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0]

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    []
  )

  React.useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight })
  }, [active.messages.length, thinking])

  const append = (id: string, message: Message, title?: string) =>
    setConversations((list) =>
      list.map((c) =>
        c.id === id
          ? { ...c, title: title ?? c.title, when: "Just now", messages: [...c.messages, message] }
          : c
      )
    )

  const stop = () => {
    if (timer.current) clearTimeout(timer.current)
    setThinking(false)
  }

  const fakeReply = (id: string) => {
    setThinking(true)
    timer.current = setTimeout(() => {
      const reply = replies[replyCount.current++ % replies.length]
      append(id, { id: nextId(), kind: "assistant", text: reply })
      setThinking(false)
    }, 1800)
  }

  const send = (text: string) => {
    append(
      active.id,
      { id: nextId(), kind: "user", text },
      active.messages.length === 0 ? text : undefined
    )
    setFiles([])
    fakeReply(active.id)
  }

  const newChat = () => {
    stop()
    const id = nextId()
    setConversations((list) => [{ id, title: "New chat", when: "Just now", messages: [] }, ...list])
    setActiveId(id)
    setOpen(false)
  }

  const select = (id: string) => {
    stop()
    setActiveId(id)
    setOpen(false)
  }

  const share = async () => {
    if (await copyText(window.location.href)) {
      setShared(true)
      setTimeout(() => setShared(false), 1400)
    }
  }

  return (
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] gap-[12px] bg-background text-[14px] text-ink md:grid-cols-[var(--cb-sidebar-w)_minmax(0,1fr)] md:p-[12px]">
      {/* conversation list */}
      <Sidebar className="md:h-[calc(100dvh-24px)]" aria-label="Conversations">
        <SidebarHeader name="Marlo Market" caption="Pro workspace" logo="M" />
        <SidebarContent aria-label="Conversations" className="content-start gap-[8px]">
          <div className="flex items-center gap-[8px] px-[8px] pt-[4px] pb-[4px]">
            <h2 className="cb-kicker flex-1 text-ink-dim">Chats</h2>
            <Button variant="secondary" size="xs" onClick={newChat}>
              <Plus />
              New
            </Button>
          </div>
          <ChatList aria-label="Chat history">
            <ChatListGroup label="Recent">
              {conversations.map((c) => (
                <ChatListItem
                  key={c.id}
                  title={c.title}
                  meta={c.when}
                  active={c.id === active.id}
                  onSelect={() => select(c.id)}
                />
              ))}
            </ChatListGroup>
          </ChatList>
        </SidebarContent>
        <SidebarFooter name="Lena Fischer" email="lena@marlo.shop" />
      </Sidebar>

      {/* conversation */}
      <main className="min-h-0 min-w-0 p-[12px] md:p-0">
        <section
          aria-label={active.title}
          className="cb-block grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-paper"
        >
          <header className="flex min-w-0 items-center gap-[10px] border-b-2 border-border bg-paper-alt px-[16px] py-[12px] sm:px-[24px]">
            <SidebarTrigger />
            <h1 className="min-w-0 truncate text-[16px] leading-[22px] font-bold tracking-[-0.02em] text-ink">
              {active.title}
            </h1>
            <Badge className="max-sm:hidden">Shop assistant</Badge>
            <span className="flex-1" />
            <Button variant="secondary" size="xs" onClick={share}>
              {shared ? <Check /> : <Share />}
              {shared ? "Copied" : "Share"}
            </Button>
          </header>

          <div ref={scroller} className="min-h-0 overflow-y-auto" aria-live="polite">
            <div className="mx-auto grid max-w-[760px] grid-cols-[minmax(0,1fr)] content-start gap-[16px] px-[16px] py-[24px] sm:px-[28px]">
              {active.messages.length === 0 && !thinking && (
                <div className="grid justify-items-center gap-[16px] py-[56px] text-center">
                  <div className="grid gap-[6px]">
                    <p className="cb-kicker text-ink-dim">Ready to query</p>
                    <p className="text-[20px] leading-[26px] font-extrabold tracking-[-0.02em] text-ink">
                      Ask about your shop
                    </p>
                    <p className="max-w-[360px] text-[14px] text-ink-dim">
                      Orders, refunds and customers. The assistant can query your data and draft emails.
                    </p>
                  </div>
                  <PromptSuggestions onSelect={send} className="justify-center">
                    {suggestions.map((text) => (
                      <PromptSuggestion key={text}>{text}</PromptSuggestion>
                    ))}
                  </PromptSuggestions>
                </div>
              )}
              {active.messages.map((m) => (
                <MessageView
                  key={m.id}
                  message={m}
                  busy={thinking}
                  onFollowUp={send}
                  onRegenerate={() => fakeReply(active.id)}
                />
              ))}
              {thinking && (
                <ChainOfThought defaultOpen className="max-w-[440px]">
                  <ChainOfThoughtHeader streaming />
                  <ChainOfThoughtContent>
                    <ChainOfThoughtStep status="done" label="Read the question" />
                    <ChainOfThoughtStep
                      status="current"
                      label="Query orders"
                      description="last 30 days"
                    />
                    <ChainOfThoughtStep status="pending" label="Write the answer" />
                  </ChainOfThoughtContent>
                </ChainOfThought>
              )}
            </div>
          </div>

          <div className="grid gap-[8px] border-t-2 border-border bg-paper-alt px-[16px] py-[14px] sm:px-[28px]">
            <PromptInput
              onSubmit={send}
              loading={thinking}
              onStop={stop}
              className="mx-auto max-w-[760px]"
            >
              {files.length > 0 && (
                <ChatAttachments>
                  {files.map((file, i) => (
                    <ChatAttachment
                      key={`${file.name}-${i}`}
                      name={file.name}
                      size={file.size}
                      type={file.type}
                      onRemove={() => setFiles((list) => list.filter((_, at) => at !== i))}
                    />
                  ))}
                </ChatAttachments>
              )}
              <PromptInputTextarea placeholder="Ask about orders, refunds, customers…" />
              <PromptInputToolbar>
                <input
                  ref={filePicker}
                  type="file"
                  multiple
                  hidden
                  aria-label="Attach files"
                  onChange={(e) => {
                    const picked = Array.from(e.target.files ?? [])
                    setFiles((list) => [...list, ...picked])
                    e.target.value = ""
                  }}
                />
                <PromptInputTool onClick={() => filePicker.current?.click()}>
                  <Paperclip />
                  Attach
                </PromptInputTool>
                <PromptInputTool
                  aria-pressed={useOrders}
                  onClick={() => setUseOrders((on) => !on)}
                >
                  <BarChart3 />
                  Orders data
                </PromptInputTool>
                <PromptInputSubmit />
              </PromptInputToolbar>
            </PromptInput>
          </div>
        </section>
      </main>
    </div>
  )
}

function MessageView({
  message,
  busy,
  onFollowUp,
  onRegenerate,
}: {
  message: Message
  busy: boolean
  onFollowUp: (text: string) => void
  onRegenerate: () => void
}) {
  if (message.kind === "user") return <ChatMessage from="user">{message.text}</ChatMessage>
  if (message.kind === "tool")
    return (
      <ToolCall
        name={message.name}
        status="done"
        args={message.args}
        result={message.result}
        defaultOpen
        className="max-w-[440px]"
      />
    )
  return (
    <div className="grid gap-[8px]">
      <ChatMessage
        from="assistant"
        actions={
          <>
            <ChatMessageAction
              label="Copy"
              onClick={() => copyText(message.text.join("\n\n"))}
            >
              <Copy />
            </ChatMessageAction>
            <ChatMessageAction label="Regenerate" disabled={busy} onClick={onRegenerate}>
              <RotateCcw />
            </ChatMessageAction>
          </>
        }
      >
        {message.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </ChatMessage>
      {message.followUp && (
        <div className="flex flex-wrap gap-[8px]">
          <Button
            variant="secondary"
            size="xs"
            disabled={busy}
            onClick={() => onFollowUp(message.followUp ?? "")}
          >
            <Mail />
            Draft the email
          </Button>
        </div>
      )}
    </div>
  )
}
