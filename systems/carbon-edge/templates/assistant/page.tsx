"use client"

/**
 * Assistant template · Carbon Edge
 * Meridian Reconciliation Copilot: flush 256px investigation history rail (.ce-shell-nav) beside an edge-to-edge
 * audit thread. Traces settlement batch IDs (e.g. STL-20261214-SG09) for FX and correspondent fee variances,
 * inspects structured ledger ToolCall outputs on Carbon Gray 100, and drafts dual-control adjustment entries.
 *
 * Uses: Sidebar, ChatList, Button, Badge, ChatMessage, ToolCall, ChainOfThought, ChatAttachment, PromptSuggestions, PromptInput.
 * Copy to `app/copilot/page.tsx`. Below md the history list becomes a 0px drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import { Check, Copy, FileSpreadsheet, Landmark, Paperclip, Plus, RotateCcw, Share } from "lucide-react"

import { Badge } from "@/components/carbon/badge"
import { Button } from "@/components/carbon/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/carbon/chain-of-thought"
import { ChatAttachment, ChatAttachments } from "@/components/carbon/chat-attachment"
import { ChatList, ChatListGroup, ChatListItem } from "@/components/carbon/chat-list"
import { ChatMessage, ChatMessageAction } from "@/components/carbon/chat-message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/carbon/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/carbon/prompt-suggestion"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/carbon/sidebar"
import { ToolCall } from "@/components/carbon/tool-call"

/* ---------- reconciliation data ---------- */

type Message =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "assistant"; text: string[]; followUp?: string }
  | { id: string; kind: "tool"; name: string; args: unknown; result?: unknown }

type Investigation = { id: string; title: string; when: string; messages: Message[] }

const seed: Investigation[] = [
  {
    id: "sg09-variance",
    title: "STL-20261214-SG09 variance trace",
    when: "3 min ago",
    messages: [
      {
        id: "m1",
        kind: "user",
        text: "Trace the SGD/USD variance on batch STL-20261214-SG09 and draft an adjustment entry.",
      },
      {
        id: "m2",
        kind: "tool",
        name: "inspect_settlement_batch",
        args: { batch_id: "STL-20261214-SG09", rail: "FAST", currency: "SGD" },
        result: {
          ledger_net: "SGD 4,820,400.00",
          rail_settled: "SGD 4,819,918.20",
          variance: "-SGD 481.80",
          fx_fix: "1.3412",
          cause: "correspondent_fee_leg_14",
        },
      },
      {
        id: "m3",
        kind: "assistant",
        text: [
          "Batch STL-20261214-SG09 cleared 17 of 18 legs cleanly at the 1.3412 SGD/USD fix. Leg 14 (Straits Trade Holdings) returned -SGD 481.80 short due to an unscheduled intermediary correspondent fee.",
          "Recommended action: post adjustment entry ADJ-8841 to clearing fee expense and release the remaining nostro hold under dual-control approval.",
        ],
        followUp: "Generate adjustment entry ADJ-8841 for dual-control sign-off.",
      },
      { id: "m4", kind: "user", text: "Generate adjustment entry ADJ-8841 for dual-control sign-off." },
      {
        id: "m5",
        kind: "assistant",
        text: [
          "Adjustment Entry ADJ-8841 · Ref: STL-20261214-SG09 · Status: Pending second approver",
          "DR 5140-CORR-FEES   SGD 481.80  |  CR 1020-NOSTRO-MAS-01   SGD 481.80  |  Value date: 2026-12-14 T+0",
        ],
      },
    ],
  },
  { id: "eu07-fee", title: "SEPA Instant fee delta · EU07", when: "42 min ago", messages: [] },
  { id: "jp03-cutoff", title: "BOJ-NET 17:00 JST cutoff queue", when: "Yesterday", messages: [] },
  { id: "nostro-drift", title: "USD Fedwire nostro drift check", when: "Dec 13", messages: [] },
  { id: "dual-audit", title: "Weekly dual-control exception digest", when: "Dec 12", messages: [] },
]

const suggestions = [
  "Compare FX fix vs rail settlement on EU07",
  "List open nostro breaks over USD 500",
  "Draft adjustment entry for STL-20261214-US13",
]

const replies = [
  [
    "Verified 1,428 settled batches across the current T+0 window. Aggregate net cleared volume is USD 48.62M with 3 open exceptions under SGD 500 equivalent.",
    "Want me to export the reconciled nostro break register as ISO 20022 camt.053?",
  ],
  [
    "Checked SEPA Instant batch STL-20261214-EU07: EUR 6,310,250.00 matches counterparty instruction within 0.0 bps. Only second-approver Ed25519 signature is pending.",
    "No fee variance detected on EUR rails in the last 24 hours.",
  ],
]

let uid = 0
const nextId = () => `n${++uid}`

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.warn("Copilot: could not copy", error)
    return false
  }
}

/* ---------- page ---------- */

export default function CopilotPage() {
  return (
    <SidebarProvider>
      <ReconciliationCopilot />
    </SidebarProvider>
  )
}

function ReconciliationCopilot() {
  const [threads, setThreads] = React.useState(seed)
  const [activeId, setActiveId] = React.useState(seed[0].id)
  const [thinking, setThinking] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const [useLedger, setUseLedger] = React.useState(true)
  const [shared, setShared] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyCount = React.useRef(0)
  const scroller = React.useRef<HTMLDivElement>(null)
  const filePicker = React.useRef<HTMLInputElement>(null)
  const { setOpen } = useSidebar()

  const active = threads.find((c) => c.id === activeId) ?? threads[0]

  React.useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  React.useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight })
  }, [active.messages.length, thinking])

  const append = (id: string, message: Message, title?: string) =>
    setThreads((list) =>
      list.map((c) =>
        c.id === id ? { ...c, title: title ?? c.title, when: "Just now", messages: [...c.messages, message] } : c
      )
    )

  const stop = () => {
    if (timer.current) clearTimeout(timer.current)
    setThinking(false)
  }

  const runReply = (id: string) => {
    setThinking(true)
    timer.current = setTimeout(() => {
      const reply = replies[replyCount.current++ % replies.length]
      append(id, { id: nextId(), kind: "assistant", text: reply })
      setThinking(false)
    }, 1500)
  }

  const send = (text: string) => {
    append(active.id, { id: nextId(), kind: "user", text }, active.messages.length === 0 ? text : undefined)
    setFiles([])
    runReply(active.id)
  }

  const newTrace = () => {
    stop()
    const id = nextId()
    setThreads((list) => [{ id, title: "New reconciliation trace", when: "Just now", messages: [] }, ...list])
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
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
      {/* trace list */}
      <Sidebar className="md:h-dvh" aria-label="Reconciliation traces">
        <SidebarHeader name="Meridian Clearing" caption="Reconciliation desk" logo="MC" />
        <SidebarContent aria-label="Reconciliation traces" className="content-start gap-2">
          <div className="flex items-center gap-2 border-b border-(--ce-rule) px-4 py-2">
            <h2 className="ce-label flex-1 font-semibold text-muted-foreground">Traces</h2>
            <Button variant="secondary" size="xs" onClick={newTrace}>
              <Plus />
              New
            </Button>
          </div>
          <ChatList aria-label="Trace history">
            <ChatListGroup label="Recent batches">
              {threads.map((c) => (
                <ChatListItem key={c.id} title={c.title} meta={c.when} active={c.id === active.id} onSelect={() => select(c.id)} />
              ))}
            </ChatListGroup>
          </ChatList>
        </SidebarContent>
        <SidebarFooter name="Claire Tan" email="c.tan@meridianclear.io" />
      </Sidebar>

      {/* active trace */}
      <main className="min-h-0 min-w-0 bg-background">
        <section aria-label={active.title} className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] bg-background">
          <header className="flex min-h-(--ce-ctl-lg) min-w-0 items-center gap-3 border-b border-(--ce-rule) bg-(--ce-layer-01) px-4 py-2 sm:px-6">
            <SidebarTrigger />
            <h1 className="min-w-0 truncate font-ce-mono text-[15px] leading-[22px] font-semibold tracking-normal">
              {active.title}
            </h1>
            <Badge variant="ink" className="max-sm:hidden">
              Reconciliation Copilot
            </Badge>
            <span className="flex-1" />
            <Button variant="secondary" size="sm" onClick={share}>
              {shared ? <Check /> : <Share />}
              {shared ? "Copied" : "Share"}
            </Button>
          </header>

          <div ref={scroller} className="min-h-0 overflow-y-auto" aria-live="polite">
            <div className="mx-auto grid max-w-[780px] grid-cols-[minmax(0,1fr)] content-start gap-4 px-4 py-6 sm:px-8">
              {active.messages.length === 0 && !thinking && (
                <div className="grid justify-items-center gap-4 py-16 text-center">
                  <div className="grid gap-1">
                    <p className="text-[20px] leading-[28px] font-normal tracking-normal text-foreground">
                      Meridian Reconciliation Copilot
                    </p>
                    <p className="max-w-[400px] text-[14px] leading-[20px] text-muted-foreground">
                      Query settlement batch IDs, isolate FX or correspondent fee breaks, and draft adjustment entries.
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
                  onRegenerate={() => runReply(active.id)}
                />
              ))}
              {thinking && (
                <ChainOfThought defaultOpen className="max-w-[440px]">
                  <ChainOfThoughtHeader streaming />
                  <ChainOfThoughtContent>
                    <ChainOfThoughtStep status="done" label="Parse batch reference" />
                    <ChainOfThoughtStep status="current" label="Compare camt.053 & nostro ledger" description="T+0 window" />
                    <ChainOfThoughtStep status="pending" label="Format adjustment entry" />
                  </ChainOfThoughtContent>
                </ChainOfThought>
              )}
            </div>
          </div>

          <div className="border-t border-(--ce-rule) bg-background px-4 py-4 sm:px-8">
            <PromptInput onSubmit={send} loading={thinking} onStop={stop} className="mx-auto max-w-[780px]">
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
              <PromptInputTextarea placeholder="Enter a batch ID (e.g. STL-20261214-SG09) or reconciliation query…" />
              <PromptInputToolbar>
                <input
                  ref={filePicker}
                  type="file"
                  multiple
                  hidden
                  aria-label="Attach camt.053 or ledger CSV"
                  onChange={(e) => {
                    const picked = Array.from(e.target.files ?? [])
                    setFiles((list) => [...list, ...picked])
                    e.target.value = ""
                  }}
                />
                <PromptInputTool onClick={() => filePicker.current?.click()}>
                  <Paperclip />
                  Attach camt.053
                </PromptInputTool>
                <PromptInputTool aria-pressed={useLedger} onClick={() => setUseLedger((on) => !on)}>
                  <Landmark />
                  Nostro ledger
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
        className="max-w-[500px]"
      />
    )
  return (
    <div className="grid gap-2">
      <ChatMessage
        from="assistant"
        actions={
          <>
            <ChatMessageAction label="Copy" onClick={() => copyText(message.text.join("\n\n"))}>
              <Copy />
            </ChatMessageAction>
            <ChatMessageAction label="Regenerate" disabled={busy} onClick={onRegenerate}>
              <RotateCcw />
            </ChatMessageAction>
          </>
        }
      >
        {message.text.map((p, i) => (
          <p key={i} className={i === 1 && p.startsWith("DR ") ? "ce-meta ce-num" : undefined}>
            {p}
          </p>
        ))}
      </ChatMessage>
      {message.followUp && (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" disabled={busy} onClick={() => onFollowUp(message.followUp ?? "")}>
            <FileSpreadsheet />
            Draft adjustment entry
          </Button>
        </div>
      )}
    </div>
  )
}
