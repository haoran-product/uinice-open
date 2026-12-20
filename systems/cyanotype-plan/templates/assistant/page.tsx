"use client"

/**
 * Assistant template · Cyanotype Plan
 * Code compliance & drawing diff assistant workbench: 28px Prussian grid (.hb-grid), flat 244px
 * review thread rail, full-height flat 6px .hb-board thread sheet with .hb-chrome title block,
 * .hb-node CAD diff tool traces, dashed ChainOfThought code citations, and flat PromptInput composer.
 *
 * Uses: Sidebar, ChatList, Button, Badge, ChatMessage, ToolCall, ChainOfThought,
 * ChatAttachment, PromptSuggestions, PromptInput.
 */

import * as React from "react"
import { Check, Copy, Paperclip, Plus, RotateCcw, Share } from "lucide-react"

import { Badge } from "@/components/cyanotype/badge"
import { Button } from "@/components/cyanotype/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/cyanotype/chain-of-thought"
import { ChatAttachment, ChatAttachments } from "@/components/cyanotype/chat-attachment"
import { ChatList, ChatListGroup, ChatListItem } from "@/components/cyanotype/chat-list"
import { ChatMessage, ChatMessageAction } from "@/components/cyanotype/chat-message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/cyanotype/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/cyanotype/prompt-suggestion"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/cyanotype/sidebar"
import { ToolCall } from "@/components/cyanotype/tool-call"

/* ---------- architectural review threads ---------- */

type Message =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "assistant"; text: string[]; followUp?: string }
  | { id: string; kind: "tool"; name: string; args: unknown; result?: unknown }

type Conversation = { id: string; title: string; when: string; messages: Message[] }

const seed: Conversation[] = [
  {
    id: "a204-diff",
    title: "Audit Sheet A-204 Rev 04 slab deflection",
    when: "4 min ago",
    messages: [
      { id: "m1", kind: "user", text: "Compare Sheet A-204 Rev 03 vs Rev 04 around elevation +18.40m and flag any IBC 1011 or ±1.5mm tolerance drift." },
      {
        id: "m2",
        kind: "tool",
        name: "diff_drawing_rev",
        args: { sheet: "A-204", from: "Rev 03", to: "Rev 04", datum: "+18.40m", tolerance: "±1.5mm" },
        result: { deltaMm: 1.2, stairRiserMm: 176, clashes: 0, status: "compliant" },
      },
      {
        id: "m3",
        kind: "assistant",
        text: [
          "Sheet A-204 Rev 04 shifts the Level 06 transfer slab soffit by +1.2mm at gridline B4—within the ±1.5mm structural tolerance band.",
          "North core stair riser recalculates to 176mm across 18 flights, remaining below the IBC 1011.5.2 maximum of 178mm. Zero MEP plenum clashes detected.",
        ],
        followUp: "Draft RFI-084 confirming soffit clearance for the facade contractor.",
      },
      { id: "m4", kind: "user", text: "Draft RFI-084 confirming soffit clearance. Keep it concise." },
      {
        id: "m5",
        kind: "assistant",
        text: [
          "RFI-084 · Sheet A-204 (Rev 04) · Elevation +18.40m",
          "Confirmed slab soffit offset at Grid B4 is +1.2mm (within ±1.5mm studio spec). Curtain wall mullion head channel on F-052 requires no shim modification prior to CD-04 issue.",
        ],
      },
    ],
  },
  { id: "stair-ibc", title: "Verify IBC 1011.5 riser tolerance", when: "Today", messages: [] },
  { id: "mullion", title: "Facade mullion wind load check F-052", when: "Yesterday", messages: [] },
  { id: "rebar", title: "Cross-check S-118 shear wall bar count", when: "Yesterday", messages: [] },
  { id: "mep-plenum", title: "Chilled beam clearance at Grid C2", when: "Oct 27", messages: [] },
]

const suggestions = [
  "Diff Sheet S-112 against Rev 02",
  "Check IBC 1011.5 stair clearance",
  "Draft RFI-085 for F-052 mullion hold",
]

const replies = [
  [
    "Verified S-112 Rev 03 against Rev 02: girder camber updated to 14mm at mid-span, leaving 286mm clear plenum depth below Level 06 slab (+18.40m).",
    "All dimensions fall within ±1.0mm structural tolerance. Ready to attach to CD-04 transmittal.",
  ],
  [
    "Audited 136 controlled ISO A1 sheets: 131 pass automated tolerance checks (±1.5mm), 3 await PE stamp, and 2 remain on RFI Hold (F-052, E-401).",
    "Want me to generate a redline summary PDF for the weekly structural coordination meeting?",
  ],
]

let uid = 0
const nextId = () => `n${++uid}`

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/* ---------- page ---------- */

export default function AssistantPage() {
  const [conversations, setConversations] = React.useState(seed)
  const [activeId, setActiveId] = React.useState(seed[0].id)
  const [draft, setDraft] = React.useState("")
  const [copiedId, setCopiedId] = React.useState<string | null>(null)
  const [replyIndex, setReplyIndex] = React.useState(0)

  const current = conversations.find((c) => c.id === activeId) ?? conversations[0]

  function send(text: string) {
    const clean = text.trim()
    if (!clean) return
    const nextReply = replies[replyIndex % replies.length]
    setReplyIndex((i) => i + 1)
    setConversations((list) =>
      list.map((c) =>
        c.id === current.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: nextId(), kind: "user", text: clean },
                { id: nextId(), kind: "assistant", text: nextReply },
              ],
            }
          : c
      )
    )
    setDraft("")
  }

  function startNew() {
    const id = nextId()
    setConversations((list) => [
      { id, title: "New code compliance check", when: "Just now", messages: [] },
      ...list,
    ])
    setActiveId(id)
  }

  return (
    <SidebarProvider>
      <div className="hb-grid grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[14px] bg-background p-[10px] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)] md:p-[14px]">
        <AssistantSidebar
          conversations={conversations}
          activeId={current.id}
          onSelect={setActiveId}
          onNew={startNew}
        />

        <main className="min-w-0">
          <div className="hb-board hb-grid flex min-h-[calc(100dvh-28px)] flex-col overflow-hidden bg-background/95">
            <div className="hb-chrome">
              <span>Compliance AI · Code & Drawing Diff</span>
              <span>IBC 2024 · Sheet A-204 · Rev 04</span>
            </div>

            <header className="hb-rule flex flex-wrap items-center justify-between gap-[12px] bg-card px-[18px] py-[14px] sm:px-[24px]">
              <div className="flex items-center gap-[10px]">
                <SidebarTrigger />
                <div>
                  <h1 className="hb-display text-[17px] leading-[1.2]">{current.title}</h1>
                  <p className="hb-coord mt-[2px] text-muted-foreground">
                    Kōzō CD-04 · Structural & IBC compliance index loaded
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-[8px]">
                <Badge variant="ink">±1.5mm spec</Badge>
                <Button variant="outline" size="sm" onClick={() => copyText(current.title)}>
                  <Share />
                  Share thread
                </Button>
                <Button variant="secondary" size="sm" onClick={startNew}>
                  <Plus />
                  New check
                </Button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto px-[18px] py-[22px] sm:px-[28px]">
              <div className="mx-auto flex max-w-[780px] flex-col gap-[18px]">
                {current.messages.length === 0 ? (
                  <div className="hb-zone grid justify-items-center gap-[14px] px-[24px] py-[44px] text-center">
                    <Badge variant="outline">Ready · 136 ISO A1 sheets indexed</Badge>
                    <h2 className="hb-display text-[22px]">Inspect drawing diffs & building codes</h2>
                    <p className="max-w-[460px] text-[14px] text-muted-foreground">
                      Compare revisions, verify slab and mullion tolerances, or draft RFIs directly from Sheet A-204 and IBC 2024 chapters.
                    </p>
                    <PromptSuggestions>
                      {suggestions.map((s) => (
                        <PromptSuggestion key={s} onClick={() => send(s)}>
                          {s}
                        </PromptSuggestion>
                      ))}
                    </PromptSuggestions>
                  </div>
                ) : (
                  <>
                    <ChatAttachments>
                      <ChatAttachment name="A-204-Rev04.dwg" size="4.8 MB · ISO A1" />
                      <ChatAttachment name="IBC-2024-Ch10.pdf" size="1.4 MB · Code" />
                    </ChatAttachments>

                    <ChainOfThought defaultOpen>
                      <ChainOfThoughtHeader>Compliance verification · 3 checks passed</ChainOfThoughtHeader>
                      <ChainOfThoughtContent>
                        <ChainOfThoughtStep status="done" label="Loaded Sheet A-204 Rev 03 and Rev 04 vector layers" />
                        <ChainOfThoughtStep status="done" label="Measured Grid B4 soffit shift (+1.2mm ≤ ±1.5mm limit)" />
                        <ChainOfThoughtStep status="done" label="Validated stair flight riser 176mm against IBC 1011.5.2" />
                      </ChainOfThoughtContent>
                    </ChainOfThought>

                    {current.messages.map((m) => {
                      if (m.kind === "tool") {
                        return (
                          <ToolCall
                            key={m.id}
                            name={m.name}
                            status="done"
                            args={m.args}
                            result={m.result}
                          />
                        )
                      }
                      if (m.kind === "user") {
                        return (
                          <ChatMessage key={m.id} from="user">
                            {m.text}
                          </ChatMessage>
                        )
                      }
                      const joined = m.text.join("\n\n")
                      return (
                        <ChatMessage
                          key={m.id}
                          from="assistant"
                          actions={
                            <>
                              <ChatMessageAction
                                label={copiedId === m.id ? "Copied" : "Copy"}
                                onClick={async () => {
                                  if (await copyText(joined)) {
                                    setCopiedId(m.id)
                                    setTimeout(() => setCopiedId(null), 1600)
                                  }
                                }}
                              >
                                {copiedId === m.id ? <Check /> : <Copy />}
                              </ChatMessageAction>
                              <ChatMessageAction label="Re-verify" onClick={() => send("Re-verify tolerance bounds")}>
                                <RotateCcw />
                              </ChatMessageAction>
                            </>
                          }
                        >
                          <div className="grid gap-[8px]">
                            {m.text.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                          </div>
                        </ChatMessage>
                      )
                    })}
                  </>
                )}
              </div>
            </div>

            <div className="border-t border-(--hb-hair) bg-card px-[18px] py-[14px] sm:px-[28px]">
              <div className="mx-auto max-w-[780px]">
                <PromptInput
                  value={draft}
                  onValueChange={setDraft}
                  onSubmit={(val) => send(val)}
                >
                  <PromptInputTextarea
                    placeholder="Ask about sheet tolerances, revision diffs, or IBC clauses…"
                  />
                  <PromptInputToolbar>
                    <PromptInputTool aria-label="Attach DWG sheet">
                      <Paperclip />
                    </PromptInputTool>
                    <PromptInputSubmit disabled={!draft.trim()} />
                  </PromptInputToolbar>
                </PromptInput>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}

function AssistantSidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
}: {
  conversations: Conversation[]
  activeId: string
  onSelect: (id: string) => void
  onNew: () => void
}) {
  const { setOpen } = useSidebar()
  return (
    <Sidebar className="md:sticky md:top-[14px] md:h-[calc(100dvh-28px)]">
      <SidebarHeader name="Kōzō Studio" caption="Compliance AI" logo="K" />
      <SidebarContent aria-label="Review threads">
        <div className="px-[10px] pb-[8px]">
          <Button variant="default" size="sm" className="w-full" onClick={onNew}>
            <Plus />
            New compliance check
          </Button>
        </div>
        <ChatList>
          <ChatListGroup label="Recent audits">
            {conversations.map((c) => (
              <ChatListItem
                key={c.id}
                title={c.title}
                meta={c.when}
                active={c.id === activeId}
                onClick={() => {
                  onSelect(c.id)
                  setOpen(false)
                }}
              />
            ))}
          </ChatListGroup>
        </ChatList>
      </SidebarContent>
      <SidebarFooter name="Hannah Lindholm" email="hannah@kozo-struct.io" />
    </Sidebar>
  )
}
