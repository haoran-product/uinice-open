"use client"

/**
 * Assistant Template · Linen Echo
 * AI Museum Guide Curatorial Planner: 256px #FAFAFA session sidebar, pure-white editorial canvas,
 * Schibsted Grotesk 28px/36px greeting, 40px rounded-square quick-start tiles, collapsible
 * ChainOfThought and ToolCall blocks, archive citation chips, and a 52px 26px-radius floating
 * PromptInput capsule with a 36px circular send orb.
 */

import * as React from "react"
import {
  BookOpenIcon,
  CompassIcon,
  GlobeIcon,
  HeadphonesIcon,
  LandmarkIcon,
  MicIcon,
  MoonIcon,
  PaperclipIcon,
  PlusIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SunIcon,
  UsersIcon,
} from "lucide-react"

import { Badge } from "@/components/linen/badge"
import { Button } from "@/components/linen/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/linen/chain-of-thought"
import {
  ChatConversation,
  ChatConversationContent,
  ChatConversationScrollButton,
} from "@/components/linen/chat-conversation"
import {
  ChatList,
  ChatListGroup,
  ChatListItem,
  ChatListSearch,
} from "@/components/linen/chat-list"
import { ChatMessage } from "@/components/linen/chat-message"
import { ChatSource, ChatSources } from "@/components/linen/chat-source"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/linen/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/linen/prompt-suggestion"
import { ToolCall } from "@/components/linen/tool-call"

type Msg = {
  id: string
  role: "user" | "assistant"
  author: string
  time: string
  text: string
  withTrace?: boolean
}

const SESSIONS = [
  { id: "s1", title: "Porcelain Pavilion · 45-min Route", meta: "14 stops · 14:20" },
  { id: "s2", title: "Family Discovery Loop · East Wing", meta: "8 stops · 11:05" },
  { id: "s3", title: "Acoustic Pacing Audit · Cloister", meta: "6 stops · Yesterday" },
  { id: "s4", title: "Japanese & French Wall Labels", meta: "22 stops · Dec 04" },
]

const STARTER_TILES = [
  { label: "Route Plan", icon: CompassIcon, prompt: "Draft a 40-minute Highlights route across Galleries 01 to 07." },
  { label: "Script Pass", icon: BookOpenIcon, prompt: "Rewrite Stop 104 for first-time museum visitors in 160 words." },
  { label: "Family Track", icon: UsersIcon, prompt: "Create a tactile observation prompt for children aged 7 to 11." },
  { label: "Narrator Cast", icon: MicIcon, prompt: "Suggest two contrasting narrator tones for the Bronze Cloister." },
  { label: "Bilingual QA", icon: GlobeIcon, prompt: "Check duration parity between English and Japanese tracks." },
  { label: "Pacing Check", icon: SlidersHorizontalIcon, prompt: "Flag stops exceeding 3 minutes of standing listening time." },
]

const INITIAL_MESSAGES: Msg[] = [
  {
    id: "m1",
    role: "user",
    author: "Linnea Bergstrom",
    time: "14:16",
    text: "Plan a calm 35-minute evening audio route linking the East Courtyard, Porcelain Pavilion, and Tapestry Hall. Keep each stop under 2 minutes 45 seconds so visitors stay moving comfortably.",
  },
  {
    id: "m2",
    role: "assistant",
    author: "Curatorial Planner",
    time: "14:16",
    withTrace: true,
    text: "Here is a five-stop evening sequence paced at 132 words per minute (total audio 12m 40s, walking & viewing allowance 22m):\n\n1. Stop 108 · Basalt Fountain Basin (02:10) — opens with water-surface reflections to establish a slower walking cadence.\n2. Stop 104 · Celadon Lobed Bowl (02:42) — focuses on kiln-shelf clay and skylight movement.\n3. Stop 112 · Glazed Tea Caddy (02:18) — short tactile transition between vitrines.\n4. Stop 203 · Winter Harbor Etching (02:35) — shifts narrator register closer for the quiet print cabinet.\n5. Stop 311 · Botanical Linen Hanging (02:55) — closes with woven acoustic warmth in Tapestry Hall.",
  },
]

export default function AssistantTemplatePage() {
  const [activeSession, setActiveSession] = React.useState(SESSIONS[0].id)
  const [messages, setMessages] = React.useState<Msg[]>(INITIAL_MESSAGES)
  const [draft, setDraft] = React.useState("")
  const [dark, setDark] = React.useState(false)

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  function handleSend(text: string) {
    const now = new Date()
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      role: "user",
      author: "Linnea Bergstrom",
      time: stamp,
      text,
    }
    const replyMsg: Msg = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      author: "Curatorial Planner",
      time: stamp,
      text: `Drafted an updated curatorial cue for "${text}". Target speaking pace is set to 130 wpm with a 1.5-second looking pause before the closing gallery transition, keeping total listening time within your 2m 45s cap.`,
    }
    setMessages((prev) => [...prev, userMsg, replyMsg])
  }

  return (
    <div className="flex min-h-screen w-full bg-background font-le-sans text-foreground">
      {/* Left 256px #FAFAFA session sidebar */}
      <aside className="le-rail sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col md:flex">
        <div className="flex h-[52px] items-center justify-between px-[14px]">
          <div className="flex items-center gap-[8px]">
            <span className="inline-flex size-[26px] items-center justify-center rounded-[7px] bg-primary text-primary-foreground">
              <LandmarkIcon className="size-[14px]" />
            </span>
            <span className="font-le-display text-[15px] font-medium tracking-[-0.06px]">
              Curatorial Planner
            </span>
          </div>
          <Button
            variant="outline"
            size="icon-xs"
            aria-label="New planning session"
            onClick={() => setMessages(INITIAL_MESSAGES.slice(0, 1))}
          >
            <PlusIcon />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-[12px] py-[8px]">
          <ChatList>
            <ChatListSearch placeholder="Filter routes..." />
            <ChatListGroup label="Recent Routes">
              {SESSIONS.map((s) => (
                <ChatListItem
                  key={s.id}
                  title={s.title}
                  meta={s.meta}
                  icon={<HeadphonesIcon className="size-[14px]" />}
                  active={activeSession === s.id}
                  onSelect={() => setActiveSession(s.id)}
                />
              ))}
            </ChatListGroup>
          </ChatList>
        </div>

        <div className="border-t border-(--le-hair) p-[12px]">
          <div className="flex items-center justify-between text-[12px] text-(--le-muted)">
            <span>Catalog Index</span>
            <span className="le-figure font-le-mono text-foreground">148 objects</span>
          </div>
        </div>
      </aside>

      {/* Main editorial assistant column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="le-topbar sticky top-0 z-20 flex items-center justify-between gap-[12px] px-[20px]">
          <div className="flex min-w-0 items-center gap-[8px]">
            <span className="truncate font-le-display text-[17px] leading-[22px] font-medium tracking-[-0.06px]">
              Autumn Exhibition Planner
            </span>
            <Badge variant="secondary">Drafting</Badge>
          </div>
          <div className="flex items-center gap-[6px]">
            <Button variant="outline" size="sm">
              <SparklesIcon className="size-[13px]" />
              <span>Export Route</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Toggle color theme"
              onClick={toggleTheme}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </Button>
          </div>
        </header>

        <ChatConversation>
          <ChatConversationContent className="mx-auto w-full max-w-[780px] gap-[20px] px-[18px] py-[28px] sm:px-[24px]">
            {/* Editorial greeting + 40px quick-action tile row */}
            <section className="flex flex-col items-center gap-[16px] pb-[8px] text-center">
              <h1 className="le-display-hero text-foreground">
                How shall we pace tonight&apos;s gallery route?
              </h1>
              <div className="grid w-full max-w-[620px] grid-cols-3 gap-[10px] sm:grid-cols-6">
                {STARTER_TILES.map((tile) => {
                  const Icon = tile.icon
                  return (
                    <button
                      key={tile.label}
                      type="button"
                      onClick={() => setDraft(tile.prompt)}
                      className="group flex cursor-pointer flex-col items-center gap-[8px] rounded-[12px] py-[4px]"
                    >
                      <span className="le-tile-40 group-hover:text-foreground">
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="text-[12px] leading-[16px] font-medium text-(--le-muted) group-hover:text-foreground">
                        {tile.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Conversation stream */}
            {messages.map((m) => (
              <div key={m.id} className="flex flex-col gap-[10px]">
                {m.withTrace && (
                  <div className="flex flex-col gap-[8px]">
                    <ChainOfThought defaultOpen={false}>
                      <ChainOfThoughtHeader>Checked 3 gallery wings &amp; walking times</ChainOfThoughtHeader>
                      <ChainOfThoughtContent>
                        <ChainOfThoughtStep
                          status="done"
                          label="Loaded Porcelain Pavilion &amp; East Courtyard floorplan"
                          description="Verified step-free circulation path (240 meters total)"
                        />
                        <ChainOfThoughtStep
                          status="done"
                          label="Calibrated stop lengths to 132 wpm docent cadence"
                          description="All 5 stops fit under the 02:45 standing fatigue ceiling"
                        />
                      </ChainOfThoughtContent>
                    </ChainOfThought>
                    <ToolCall
                      name="museum_route_check"
                      status="done"
                      duration="184ms"
                      args={{ wings: ["East Courtyard", "Porcelain Pavilion", "Tapestry Hall"], maxStopSec: 165 }}
                      result={{ stops: 5, audioDuration: "12m 40s", walkMinutes: 22 }}
                    />
                  </div>
                )}

                <ChatMessage role={m.role} author={m.author} time={m.time}>
                  <div className="whitespace-pre-line">{m.text}</div>
                </ChatMessage>

                {m.withTrace && (
                  <ChatSources label="Archival cards">
                    <ChatSource
                      index={1}
                      href="https://marrowmuseum.org/archive/104"
                      title="Celadon Lobed Bowl · Accession 1938.44"
                      snippet="Northern stoneware fired around 1140; iron-bearing unglazed foot ring."
                    />
                    <ChatSource
                      index={2}
                      href="https://marrowmuseum.org/archive/311"
                      title="Botanical Linen Hanging · Conservation Dossier"
                      snippet="Flax warp with natural madder wool weft; acoustic dampening study."
                    />
                  </ChatSources>
                )}
              </div>
            ))}

            {/* Quick follow-up chips */}
            <PromptSuggestions onSelect={(v) => setDraft(v)}>
              <PromptSuggestion>Add a 90-second architectural intro</PromptSuggestion>
              <PromptSuggestion>Translate Stop 104 to French</PromptSuggestion>
              <PromptSuggestion>Suggest quiet interlude cues</PromptSuggestion>
            </PromptSuggestions>
          </ChatConversationContent>

          <ChatConversationScrollButton />

          {/* Bottom 52px 26px-radius floating capsule prompt composer */}
          <div className="border-t border-(--le-hair) bg-background px-[18px] py-[14px] sm:px-[24px]">
            <div className="mx-auto w-full max-w-[780px]">
              <PromptInput
                value={draft}
                onValueChange={setDraft}
                onSubmit={handleSend}
              >
                <PromptInputTextarea placeholder="Ask the curatorial planner to draft a stop, adjust pacing, or pair narrators..." />
                <PromptInputToolbar>
                  <div className="flex items-center gap-[4px]">
                    <PromptInputTool aria-label="Attach curatorial notes">
                      <PaperclipIcon />
                    </PromptInputTool>
                    <PromptInputTool aria-label="Dictate stop cue">
                      <MicIcon />
                    </PromptInputTool>
                    <Badge variant="secondary" className="ml-[4px]">
                      Catalog v2
                    </Badge>
                  </div>
                  <PromptInputSubmit />
                </PromptInputToolbar>
              </PromptInput>
            </div>
          </div>
        </ChatConversation>
      </div>
    </div>
  )
}
