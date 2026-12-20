"use client"

/**
 * Assistant template · Terracotta Linen (Alder Editorial)
 * AI citation verification & longform copyediting workspace: a flush 256px warm-linen manuscript outline sidebar
 * beside a 16px-radius `.tl-page-sheet` editorial thread, 52px header bar, unboxed editorial replies paired with
 * 12px parchment user notes, 0.5px-hairline citation audit cards, and a floating 16px `.tl-composer`.
 *
 * Uses: Sidebar, ChatList, Button, Badge, ChatMessage, ToolCall, ChainOfThought, ChatAttachment, PromptSuggestions, PromptInput.
 * Copy to `app/editor/page.tsx`. Below md the manuscript rail becomes a drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import { BookMarked, Check, Copy, FilePenLine, Paperclip, Plus, RotateCcw, Share } from "lucide-react"

import { Badge } from "@/components/terracotta/badge"
import { Button } from "@/components/terracotta/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/terracotta/chain-of-thought"
import { ChatAttachment, ChatAttachments } from "@/components/terracotta/chat-attachment"
import { ChatList, ChatListGroup, ChatListItem } from "@/components/terracotta/chat-list"
import { ChatMessage, ChatMessageAction } from "@/components/terracotta/chat-message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/terracotta/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/terracotta/prompt-suggestion"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/terracotta/sidebar"
import { ToolCall } from "@/components/terracotta/tool-call"

/* ---------- editorial demo data ---------- */

type Message =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "assistant"; text: string[]; followUp?: string }
  | { id: string; kind: "tool"; name: string; args: unknown; result?: unknown }

type EditorialThread = { id: string; title: string; when: string; messages: Message[] }

const seed: EditorialThread[] = [
  {
    id: "citations",
    title: "Verify 1924 paper mill citations (AL-422)",
    when: "4m",
    messages: [
      { id: "m1", kind: "user", text: "Verify the four archival citations in section II of Notes on Archival Paper Mills." },
      {
        id: "m2",
        kind: "tool",
        name: "verify_citation",
        args: { folio: "AL-422", section: "II", sources: 4 },
        result: { matched: 3, needsDateFix: 1, archive: "Kyoto Print Ledger Vol. III" },
      },
      {
        id: "m3",
        kind: "assistant",
        text: [
          "Three of four footnotes match the primary ledger verbatim. Footnote 4 cites November 1923, but Kyoto Print Ledger Vol. III (folio 48) records the cotton-rag mill charter on November 14, 1924.",
          "Recommendation: update footnote 4 to 1924 and tighten the opening transition in paragraph 3 so the chronology reads cleanly.",
        ],
        followUp: "Insert the corrected footnote and tighten paragraph 3.",
      },
      { id: "m4", kind: "user", text: "Insert the corrected footnote and tighten paragraph 3." },
      {
        id: "m5",
        kind: "assistant",
        text: [
          "Footnote [4]: Kyoto Print Ledger, Vol. III, folio 48 (charter dated Nov. 14, 1924), Archive Shelf B-12.",
          "Revised lead: By late 1924, three family-run mills outside Kyoto supplied rag paper to both literary quarterlies and municipal cartographers, setting the matte weight standard still referenced in Issue #42.",
        ],
      },
    ],
  },
  { id: "lead-essay", title: "Tighten Issue #42 lead essay opening", when: "3h", messages: [] },
  { id: "footnotes-ch3", title: "Cross-check footnote dates in AL-424", when: "1d", messages: [] },
  { id: "colophon", title: "Draft Winter Dispatch print colophon", when: "Dec 9", messages: [] },
  { id: "retention", title: "Summarise Q4 subscriber survey notes", when: "Dec 6", messages: [] },
]

const suggestions = [
  "Audit footnotes in Issue #42",
  "Tighten this paragraph for print clarity",
  "Draft the Friday dispatch intro note",
]

const replies = [
  [
    "I reviewed the 14 scheduled manuscripts for Issue #42: 11 citation tables are fully verified, and 3 footnotes in AL-423 still need primary page numbers.",
    "Would you like me to list the three missing page references in Chicago style?",
  ],
  [
    "Trimmed the section by 18% while preserving all three primary quotes and keeping average sentence length around 19 words.",
    "One date in the second quotation (1969 vs. 1968) conflicts with the headline—flagged for author sign-off.",
  ],
]

let uid = 0
const nextId = () => `ed${++uid}`

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.warn("Editorial desk: could not copy", error)
    return false
  }
}

/* ---------- page ---------- */

export default function AssistantPage() {
  return (
    <SidebarProvider>
      <EditorialAssistant />
    </SidebarProvider>
  )
}

function EditorialAssistant() {
  const [threads, setThreads] = React.useState(seed)
  const [activeId, setActiveId] = React.useState(seed[0].id)
  const [thinking, setThinking] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const [useArchive, setUseArchive] = React.useState(true)
  const [shared, setShared] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyCount = React.useRef(0)
  const scroller = React.useRef<HTMLDivElement>(null)
  const filePicker = React.useRef<HTMLInputElement>(null)
  const { setOpen } = useSidebar()

  const active = threads.find((t) => t.id === activeId) ?? threads[0]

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
    setThreads((list) =>
      list.map((t) =>
        t.id === id ? { ...t, title: title ?? t.title, when: "Now", messages: [...t.messages, message] } : t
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
    }, 1500)
  }

  const send = (text: string) => {
    append(active.id, { id: nextId(), kind: "user", text }, active.messages.length === 0 ? text : undefined)
    setFiles([])
    fakeReply(active.id)
  }

  const newThread = () => {
    stop()
    const id = nextId()
    setThreads((list) => [{ id, title: "Untitled manuscript check", when: "Now", messages: [] }, ...list])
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
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] bg-(--tl-linen) text-[14px] leading-[1.4] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
      {/* 256px flush warm-linen manuscript outline sidebar */}
      <Sidebar className="md:h-dvh" aria-label="Manuscript threads">
        <SidebarHeader name="Alder Editorial" caption="Copy desk" logo="A" />
        <SidebarContent aria-label="Manuscript threads" className="content-start gap-[12px]">
          <div className="flex items-center gap-[8px] px-[8px] pt-[4px]">
            <h2 className="flex-1 text-[12px] font-medium text-(--tl-ink-3)">Manuscripts</h2>
            <Button variant="secondary" size="xs" onClick={newThread}>
              <Plus />
              New
            </Button>
          </div>
          <ChatList aria-label="Manuscript outline">
            <ChatListGroup label="Issue #42 outline">
              {threads.map((t) => (
                <ChatListItem key={t.id} title={t.title} meta={t.when} active={t.id === active.id} onSelect={() => select(t.id)} />
              ))}
            </ChatListGroup>
          </ChatList>
        </SidebarContent>
        <SidebarFooter name="Clara Lindholm" email="clara@alderpress.co" />
      </Sidebar>

      {/* 16px-radius editorial paper sheet */}
      <main className="min-h-0 min-w-0 p-[12px]">
        <section aria-label={active.title} className="tl-page-sheet grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden">
          <header className="flex min-h-[52px] min-w-0 items-center gap-[10px] border-b-[0.5px] border-(--tl-hair) px-[16px] py-[10px] sm:px-[24px]">
            <SidebarTrigger />
            <h1 className="min-w-0 truncate text-[15px] leading-[1.4] font-semibold text-foreground">{active.title}</h1>
            <Badge className="max-sm:hidden">Citation desk</Badge>
            <span className="flex-1" />
            <Button variant="secondary" size="xs" onClick={share}>
              {shared ? <Check /> : <Share />}
              {shared ? "Copied" : "Share"}
            </Button>
          </header>

          <div ref={scroller} className="min-h-0 overflow-y-auto" aria-live="polite">
            <div className="mx-auto grid max-w-[740px] grid-cols-[minmax(0,1fr)] content-start gap-[20px] px-[16px] py-[24px] sm:px-[24px]">
              {active.messages.length === 0 && !thinking && (
                <div className="grid justify-items-center gap-[16px] py-[64px] text-center">
                  <div className="grid gap-[6px]">
                    <p className="text-[20px] leading-[1.25] font-semibold text-foreground">Editorial citation &amp; proof desk</p>
                    <p className="max-w-[380px] text-[14px] leading-[1.4] text-(--tl-ink-2)">
                      Verify archival footnotes, cross-check publication dates, and tighten longform prose before press lock.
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
                    <ChainOfThoughtStep status="done" label="Read manuscript excerpt" />
                    <ChainOfThoughtStep status="current" label="Cross-check archive ledger" description="Issue #42 index" />
                    <ChainOfThoughtStep status="pending" label="Format citation note" />
                  </ChainOfThoughtContent>
                </ChainOfThought>
              )}
            </div>
          </div>

          <div className="grid gap-[8px] px-[16px] pb-[16px] sm:px-[24px] sm:pb-[20px]">
            <PromptInput onSubmit={send} loading={thinking} onStop={stop} className="mx-auto max-w-[740px]">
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
              <PromptInputTextarea placeholder="Ask to verify a citation, check dates, or tighten a passage…" />
              <PromptInputToolbar>
                <input
                  ref={filePicker}
                  type="file"
                  multiple
                  hidden
                  aria-label="Attach manuscript"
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
                <PromptInputTool aria-pressed={useArchive} onClick={() => setUseArchive((on) => !on)}>
                  <BookMarked />
                  Archive index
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
          <p key={i}>{p}</p>
        ))}
      </ChatMessage>
      {message.followUp && (
        <div className="flex flex-wrap gap-[8px]">
          <Button variant="secondary" size="xs" disabled={busy} onClick={() => onFollowUp(message.followUp ?? "")}>
            <FilePenLine />
            Apply edit note
          </Button>
        </div>
      )}
    </div>
  )
}
