"use client"

/**
 * Assistant template · Helve Foundry
 * Typography & OpenType QA Reviewer: flush 244px hairline sidebar for OpenType inspection threads beside a 48px
 * hairline header, structured kerning / GPOS / GSUB / tnum / liga audit tool outputs, ChainOfThought proof steps,
 * and a flat .ha-composer bar. Sending a prompt runs a simulated OpenType table inspection with real typographic
 * metrics and actionable patch suggestions.
 *
 * Uses: Sidebar, ChatList, Button, Badge, ChatMessage, ToolCall, ChainOfThought, ChatAttachment, PromptSuggestions, PromptInput.
 * Copy to `app/assistant/page.tsx`.
 */

import * as React from "react"
import { Check, Copy, FileCode2, Paperclip, Plus, RotateCcw, Share, SlidersHorizontal } from "lucide-react"

import { Badge } from "@/components/helve/badge"
import { Button } from "@/components/helve/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/helve/chain-of-thought"
import { ChatAttachment, ChatAttachments } from "@/components/helve/chat-attachment"
import { ChatList, ChatListGroup, ChatListItem } from "@/components/helve/chat-list"
import { ChatMessage, ChatMessageAction } from "@/components/helve/chat-message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/helve/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/helve/prompt-suggestion"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/helve/sidebar"
import { ToolCall } from "@/components/helve/tool-call"

/* ---------- OpenType QA sessions ---------- */

type Message =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "assistant"; text: string[]; followUp?: string }
  | { id: string; kind: "tool"; name: string; args: unknown; result?: unknown }

type Session = { id: string; title: string; when: string; messages: Message[] }

const seed: Session[] = [
  {
    id: "kerning",
    title: "Kerning & tnum audit · Helve Grotesk v3.4",
    when: "3 min ago",
    messages: [
      {
        id: "m1",
        kind: "user",
        text: "Audit the GPOS kerning pairs (AV, To, We, 74) and tabular figure widths (tnum) in Helve Grotesk v3.4 Bold before WOFF2 release.",
      },
      {
        id: "m2",
        kind: "tool",
        name: "inspect_opentype_tables",
        args: { master: "HelveGrotesk-Bold.ufo", tables: ["GPOS", "GSUB", "hmtx"], features: ["kern", "tnum", "liga"] },
        result: { pairsChecked: 1840, outliers: 3, tnumAdvanceWidth: "600u (0u drift)", ligaCollisions: 0 },
      },
      {
        id: "m3",
        kind: "assistant",
        text: [
          "Tabular figures (`tnum`) pass cleanly across 0–9 and currency glyphs (CHF, €, $) at a locked 600 UPM advance width with zero subpixel drift in financial tables.",
          "Three GPOS kerning outliers remain in Bold (wght 700): `AV` is loose at −14u (recommend −28u), `To` sits at −8u (recommend −18u), and numeral pair `74` benefits from −12u in proportional mode (`pnum`).",
        ],
        followUp: "Generate the GPOS kerning feature patch for Bold.",
      },
      { id: "m4", kind: "user", text: "Generate the GPOS kerning feature patch for Bold." },
      {
        id: "m5",
        kind: "assistant",
        text: [
          "feature kern { pos A V -28; pos T o -18; pos seven four -12; } kern;",
          "Standard ligatures (`fi`, `fl`, `ffi`) show zero diacritic collisions in German/French sets (`fï` decomposes safely via `ccmp`). Ready to compile WOFF2.",
        ],
      },
    ],
  },
  { id: "liga", title: "Verify fi / fl & German ß in Sihl Serif", when: "Yesterday", messages: [] },
  { id: "baseline", title: "Compare Latin & CJK vertical metrics", when: "Yesterday", messages: [] },
  { id: "optical", title: "Check opsz 8pt ink-trap contrast", when: "Oct 26", messages: [] },
  { id: "subset", title: "Estimate Latin-Extended WOFF2 payload", when: "Oct 24", messages: [] },
]

const suggestions = [
  "Check tabular numeral alignment across weights 400–700",
  "Audit standard ligatures (liga) against accented vowels",
  "Compare vertical metrics for Latin + CJK mixed UI",
]

const replies = [
  [
    "Inspected `hmtx` and `OS/2` across weights 400–700: `sTypoAscender` is locked at 920u and `sTypoDescender` at −210u, keeping 14px–16px table baselines identical across Safari and Chrome.",
    "Recommend enabling `font-feature-settings: \"tnum\" 1, \"cv01\" 1` on financial columns to keep single-story alternates and tabular alignment crisp.",
  ],
  [
    "Ran `GSUB` collision sweep across 412 Latin-Extended pairs: `fi` and `fl` trigger cleanly on base glyphs while decomposing automatically before acute/diaeresis marks.",
    "Subset payload stays at 34.2 kB WOFF2 with `tnum`, `liga`, and `ss01` preserved.",
  ],
]

let uid = 0
const nextId = () => `qa-${++uid}`

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.warn("Type QA: could not copy", error)
    return false
  }
}

/* ---------- page ---------- */

export default function AssistantPage() {
  return (
    <SidebarProvider>
      <TypeQAAssistant />
    </SidebarProvider>
  )
}

function TypeQAAssistant() {
  const [sessions, setSessions] = React.useState(seed)
  const [activeId, setActiveId] = React.useState(seed[0].id)
  const [thinking, setThinking] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const [checkTables, setCheckTables] = React.useState(true)
  const [shared, setShared] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyCount = React.useRef(0)
  const scroller = React.useRef<HTMLDivElement>(null)
  const filePicker = React.useRef<HTMLInputElement>(null)
  const { setOpen } = useSidebar()

  const active = sessions.find((c) => c.id === activeId) ?? sessions[0]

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
    setSessions((list) =>
      list.map((c) =>
        c.id === id ? { ...c, title: title ?? c.title, when: "Just now", messages: [...c.messages, message] } : c
      )
    )

  const stop = () => {
    if (timer.current) clearTimeout(timer.current)
    setThinking(false)
  }

  const runAudit = (id: string) => {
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
    runAudit(active.id)
  }

  const newSession = () => {
    stop()
    const id = nextId()
    setSessions((list) => [{ id, title: "New OpenType audit", when: "Just now", messages: [] }, ...list])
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
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] text-foreground md:grid-cols-[var(--ha-rail-w)_minmax(0,1fr)]">
      {/* audit sessions */}
      <Sidebar className="md:h-dvh" aria-label="OpenType QA sessions">
        <SidebarHeader name="Helve Foundry" caption="OpenType QA" logo="HF" />
        <SidebarContent aria-label="Audit history" className="content-start gap-[8px]">
          <div className="flex items-center gap-[8px] border-b border-(--ha-hair) px-[8px] pb-[10px]">
            <h2 className="ha-meta flex-1 text-muted-foreground">Audit threads</h2>
            <Button variant="secondary" size="xs" onClick={newSession}>
              <Plus />
              New
            </Button>
          </div>
          <ChatList aria-label="QA history">
            <ChatListGroup label="Recent inspections">
              {sessions.map((c) => (
                <ChatListItem key={c.id} title={c.title} meta={c.when} active={c.id === active.id} onSelect={() => select(c.id)} />
              ))}
            </ChatListGroup>
          </ChatList>
        </SidebarContent>
        <SidebarFooter name="Lukas Meier" email="lukas@helvetype.ch" />
      </Sidebar>

      {/* reviewer workspace */}
      <main className="min-h-0 min-w-0 overflow-x-hidden bg-background">
        <section
          aria-label={active.title}
          className="grid h-full min-h-0 min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] bg-background"
        >
          <header className="flex min-h-(--ha-win-h) min-w-0 items-center gap-[12px] border-b border-(--ha-hair) bg-card px-[16px] py-[10px] sm:px-[24px]">
            <SidebarTrigger />
            <span className="ha-index-focal max-sm:hidden">QA</span>
            <h1 className="min-w-0 truncate font-ha-display text-[16px] leading-[1.2] font-bold tracking-[-0.02em]">
              {active.title}
            </h1>
            <Badge variant="outline" className="max-sm:hidden">
              GPOS · GSUB
            </Badge>
            <span className="flex-1" />
            <Button variant="outline" size="xs" onClick={share}>
              {shared ? <Check /> : <Share />}
              {shared ? "Copied" : "Share report"}
            </Button>
          </header>

          <div ref={scroller} className="min-h-0 overflow-y-auto" aria-live="polite">
            <div className="mx-auto grid max-w-[780px] grid-cols-[minmax(0,1fr)] content-start gap-[16px] px-[16px] py-[24px] sm:px-[28px]">
              {active.messages.length === 0 && !thinking && (
                <div className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-[16px] rounded-(--ha-card-r) border border-(--ha-hair) bg-card px-[24px] py-[44px] text-center">
                  <span className="ha-index-focal">OT</span>
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
                    <p className="font-ha-display text-[20px] font-bold tracking-[-0.02em]">OpenType & Kerning Inspector</p>
                    <p className="max-w-[400px] text-[14px] leading-[1.5] text-muted-foreground">
                      Verify GPOS kerning pairs, tabular figure widths, standard ligatures, and multi-script baseline alignment.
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
                  onRegenerate={() => runAudit(active.id)}
                />
              ))}
              {thinking && (
                <ChainOfThought defaultOpen className="max-w-[440px]">
                  <ChainOfThoughtHeader streaming />
                  <ChainOfThoughtContent>
                    <ChainOfThoughtStep status="done" label="Parse UFO master tables" />
                    <ChainOfThoughtStep status="current" label="Inspect GPOS kerning & tnum" description="1,840 pairs" />
                    <ChainOfThoughtStep status="pending" label="Emit feature patch" />
                  </ChainOfThoughtContent>
                </ChainOfThought>
              )}
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[8px] border-t border-(--ha-hair) bg-card px-[12px] py-[12px] sm:px-[28px] sm:py-[16px]">
            <PromptInput onSubmit={send} loading={thinking} onStop={stop} className="mx-auto w-full max-w-[780px] min-w-0">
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
              <PromptInputTextarea placeholder="Ask about kerning pairs, tnum alignment, liga collisions, or vertical metrics…" />
              <PromptInputToolbar>
                <input
                  ref={filePicker}
                  type="file"
                  multiple
                  hidden
                  aria-label="Attach font masters"
                  onChange={(e) => {
                    const picked = Array.from(e.target.files ?? [])
                    setFiles((list) => [...list, ...picked])
                    e.target.value = ""
                  }}
                />
                <PromptInputTool className="px-[6px] sm:px-[10px]" onClick={() => filePicker.current?.click()}>
                  <Paperclip />
                  Attach UFO / OTF
                </PromptInputTool>
                <PromptInputTool className="px-[6px] sm:px-[10px]" aria-pressed={checkTables} onClick={() => setCheckTables((on) => !on)}>
                  <SlidersHorizontal />
                  GPOS / GSUB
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
        className="w-full max-w-[480px] min-w-0"
      />
    )
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[10px]">
      <ChatMessage
        from="assistant"
        actions={
          <>
            <ChatMessageAction label="Copy" onClick={() => copyText(message.text.join("\n\n"))}>
              <Copy />
            </ChatMessageAction>
            <ChatMessageAction label="Re-run audit" disabled={busy} onClick={onRegenerate}>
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
            <FileCode2 />
            Emit GPOS patch
          </Button>
        </div>
      )}
    </div>
  )
}
