"use client"

import * as React from "react"
import {
  Activity,
  ChevronDown,
  Cpu,
  Moon,
  Radio,
  Shield,
  Sun,
  Terminal,
  Zap,
} from "lucide-react"

import { Badge } from "@/components/helios/badge"
import { Button } from "@/components/helios/button"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/helios/chain-of-thought"
import {
  ChatList,
  ChatListEmpty,
  ChatListGroup,
  ChatListItem,
  ChatListSearch,
} from "@/components/helios/chat-list"
import { ChatSource, ChatSources } from "@/components/helios/chat-source"
import { CodeBlock } from "@/components/helios/code-block"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/helios/dropdown-menu"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTool,
  PromptInputToolbar,
} from "@/components/helios/prompt-input"
import { PromptSuggestion, PromptSuggestions } from "@/components/helios/prompt-suggestion"
import { ToolCall } from "@/components/helios/tool-call"

const CHANNELS = [
  { id: "c1", code: "CH-01", title: "NODE-04 // CRC32 FAULT", meta: "LIVE" },
  { id: "c2", code: "CH-02", title: "RING-0 BUFFER SPIKE", meta: "12M" },
  { id: "c3", code: "CH-03", title: "SUB-CARRIER DRIFT AUDIT", meta: "1H" },
  { id: "c4", code: "CH-04", title: "FAILOVER QUARANTINE", meta: "3H" },
]

type LogEntry = {
  id: string
  ts: string
  callsign: "OPR" | "AI-7"
  channel: string
  text: string
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: "m1",
    ts: "19:33:48",
    callsign: "OPR",
    channel: "LVL-4",
    text: "Isolate the checksum anomaly on BUS-0 offset 0x4F2A and verify whether RING-0 needs a manual throttle.",
  },
  {
    id: "m2",
    ts: "19:33:51",
    callsign: "AI-7",
    channel: "CORE-V2",
    text: "Packet quarantine completed in 3.8ms. Only 14 frames from 192.168.4.128 carried malformed headers; RING-0 integrity holds at 99.94% with zero downstream corruption.",
  },
  {
    id: "m3",
    ts: "19:34:04",
    callsign: "OPR",
    channel: "LVL-4",
    text: "Confirm sub-carrier harmonic drift across nodes 01 through 07 before locking the quarantine policy.",
  },
  {
    id: "m4",
    ts: "19:34:06",
    callsign: "AI-7",
    channel: "CORE-V2",
    text: "All 7 carrier nodes report 0.02% max phase deviation. Quarantine rule staged in quarantine-rule.toml and ready for atomic commit.",
  },
]

const MODES = ["RING-0", "DIAGNOSTICS", "STRICT MODE"] as const

export default function HeliosAssistantPage() {
  const [activeId, setActiveId] = React.useState("c1")
  const [logs, setLogs] = React.useState<LogEntry[]>(INITIAL_LOGS)
  const [activeModes, setActiveModes] = React.useState<string[]>(["RING-0", "STRICT MODE"])
  const [mobilePanel, setMobilePanel] = React.useState<"log" | "channels" | "intel">("log")
  const [isDark, setIsDark] = React.useState(true)

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  const toggleMode = (mode: string) => {
    setActiveModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    )
  }

  const handleSend = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    const now = new Date()
    const stamp = now.toTimeString().slice(0, 8)
    const activeCh = CHANNELS.find((c) => c.id === activeId)?.code ?? "CH-01"
    setLogs((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, ts: stamp, callsign: "OPR", channel: "LVL-4", text: clean },
      {
        id: `a-${Date.now() + 1}`,
        ts: stamp,
        callsign: "AI-7",
        channel: activeCh,
        text: `Directive acknowledged on ${activeCh} [${activeModes.join(" + ") || "DEFAULT"}]. Telemetry buffer lock confirmed — SNR holding at -88.4 dB.`,
      },
    ])
  }

  const currentChannel = CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0]

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Top Comms Terminal Status Bar */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-ctl uppercase">
        <div className="flex min-w-0 items-center gap-(--hh-gap-led)">
          <span className="hh-icon-chip">
            <Radio className="size-3.5" />
          </span>
          <span className="font-hh-display text-hh-body font-bold tracking-[0.06em]">
            HELIOS <span className="text-(--hh-brand-text)">DISPATCH</span>
          </span>
          <Badge variant="success" dot>
            LINKED
          </Badge>
          <span className="hidden border-(length:--hh-hair) border-border bg-card px-2 py-0.5 text-hh-meta text-cyan md:inline-block">
            AI-7 // HELIOS-CORE-V2
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-(--hh-gap-led)">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="sm">
                  <span>COMMS</span>
                  <ChevronDown className="size-3" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>CHANNEL OPS</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => handleSend("RUN CARRIER CALIBRATION")}>
                  DISPATCH CALIBRATION
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLogs(INITIAL_LOGS)}>
                  RESTORE INITIAL LOG
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setLogs(INITIAL_LOGS.slice(0, 1))}
              >
                CLEAR TRANSCRIPT
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm" onClick={toggleTheme} aria-label="Toggle color mode">
            {isDark ? <Sun className="size-3" /> : <Moon className="size-3" />}
            <span>{isDark ? "LIGHT" : "DARK"}</span>
          </Button>
        </div>
      </header>

      {/* Mobile Pane Switcher (keeps 375px zero-overflow and clean) */}
      <div className="grid grid-cols-3 border-b-(length:--hh-hair) border-border bg-card font-hh-mono text-hh-label uppercase lg:hidden">
        {(
          [
            { id: "channels", label: "01 CHANNELS" },
            { id: "log", label: "02 LOG FEED" },
            { id: "intel", label: "03 INTEL" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobilePanel(tab.id)}
            className={
              mobilePanel === tab.id
                ? "h-(--hh-ctl) cursor-pointer border-b-(length:--hh-rail) border-primary bg-soft font-bold text-(--hh-brand-text)"
                : "h-(--hh-ctl) cursor-pointer border-b-(length:--hh-rail) border-transparent text-muted-foreground"
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3-Column Comms Terminal: Left Narrow Channel Index | Center Hairline Log Feed + Command Line | Right Intel Rail */}
      <div className="grid min-w-0 flex-1 lg:grid-cols-[var(--hh-rail-w)_minmax(0,1fr)_var(--hh-readout-w)]">
        {/* Left: Narrow Channel Index */}
        <aside
          className={
            mobilePanel === "channels"
              ? "flex min-w-0 flex-col border-r-(length:--hh-frame) border-border bg-sidebar p-(--hh-pad-chip)"
              : "hidden min-w-0 flex-col border-r-(length:--hh-frame) border-border bg-sidebar p-(--hh-pad-chip) lg:flex"
          }
        >
          <div className="mb-(--hh-gap-chip) flex items-center justify-between border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-label uppercase text-muted-foreground">
            <span>// CHANNELS</span>
            <span className="text-(--hh-brand-text)">04 ACTIVE</span>
          </div>
          <ChatList>
            <ChatListSearch />
            <ChatListGroup label="ACTIVE TELEMETRY">
              {CHANNELS.map((c) => (
                <ChatListItem
                  key={c.id}
                  title={c.title}
                  meta={c.meta}
                  icon={<Terminal className="size-3.5" />}
                  active={c.id === activeId}
                  onSelect={() => {
                    setActiveId(c.id)
                    setMobilePanel("log")
                  }}
                />
              ))}
            </ChatListGroup>
            <ChatListEmpty />
          </ChatList>
        </aside>

        {/* Center: Hairline-Separated Comms Log + Bottom `>` Command Line */}
        <main
          className={
            mobilePanel === "log"
              ? "hh-hud-grid flex min-w-0 flex-col"
              : "hh-hud-grid hidden min-w-0 flex-col lg:flex"
          }
        >
          {/* Channel Feed Header */}
          <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-card px-(--hh-pad-tile) py-(--hh-gap-chip) font-hh-mono text-hh-label uppercase">
            <span className="font-bold text-(--hh-brand-text)">
              {currentChannel.code} // {currentChannel.title}
            </span>
            <span className="hh-bracket-label text-success">CLEARANCE LVL-4</span>
          </div>

          {/* Hairline-Divided Log Rows (NO Rounded Bubbles) */}
          <div className="flex-1 divide-y divide-border bg-card/90">
            {logs.map((entry) => {
              const isOp = entry.callsign === "OPR"
              return (
                <article
                  key={entry.id}
                  className={
                    isOp
                      ? "grid gap-(--hh-gap-led) bg-soft/35 px-(--hh-pad-tile) py-(--hh-gap-chip) sm:grid-cols-[72px_58px_minmax(0,1fr)] sm:items-baseline sm:gap-(--hh-gap-chip)"
                      : "grid gap-(--hh-gap-led) bg-surface-2/40 px-(--hh-pad-tile) py-(--hh-gap-chip) sm:grid-cols-[72px_58px_minmax(0,1fr)] sm:items-baseline sm:gap-(--hh-gap-chip)"
                  }
                >
                  <time className="font-hh-mono text-hh-meta text-faint tabular-nums">
                    {entry.ts}
                  </time>
                  <div className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                    <span
                      className={
                        isOp
                          ? "hh-dot text-primary"
                          : "hh-dot text-cyan"
                      }
                    />
                    <span className={isOp ? "text-(--hh-brand-text)" : "text-cyan"}>
                      {entry.callsign}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1 font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-muted-foreground">
                      {isOp ? `OPERATOR // ${entry.channel}` : `HELIOS-CORE // ${entry.channel}`}
                    </div>
                    <p className="font-hh-sans text-hh-body leading-[1.55] text-foreground break-words">
                      {entry.text}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Quick Directives + Bottom Command Line */}
          <div className="mt-auto border-t-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar p-(--hh-pad-chip) sm:p-(--hh-pad-tile)">
            <div className="mb-(--hh-gap-chip)">
              <PromptSuggestions variant="chips" onSelect={handleSend}>
                <PromptSuggestion icon={<Zap className="size-3" />} value="RUN CARRIER CALIBRATION">
                  RUN CARRIER CALIBRATION
                </PromptSuggestion>
                <PromptSuggestion icon={<Activity className="size-3" />} value="EXPORT AUDIT TRAIL">
                  EXPORT AUDIT TRAIL
                </PromptSuggestion>
                <PromptSuggestion icon={<Shield className="size-3" />} value="CHECK THERMAL LANES">
                  CHECK THERMAL LANES
                </PromptSuggestion>
              </PromptSuggestions>
            </div>

            <PromptInput onSubmit={handleSend} className="hh-brackets">
              <div className="flex items-stretch">
                <div
                  aria-hidden="true"
                  className="flex w-(--hh-ctl) shrink-0 items-center justify-center border-r-(length:--hh-hair) border-border bg-surface-2 font-hh-mono text-hh-read font-bold text-(--hh-brand-text)"
                >
                  &gt;
                </div>
                <PromptInputTextarea
                  placeholder="ENTER TACTICAL DIRECTIVE OR QUERY TELEMETRY BUS..."
                  className="min-w-0 flex-1"
                />
              </div>
              <PromptInputToolbar className="flex-wrap">
                {MODES.map((mode) => {
                  const on = activeModes.includes(mode)
                  return (
                    <PromptInputTool
                      key={mode}
                      onClick={() => toggleMode(mode)}
                      aria-pressed={on}
                      className={
                        on
                          ? "border-primary bg-soft text-(--hh-brand-text)"
                          : undefined
                      }
                    >
                      {mode === "RING-0" && <Activity className="size-3" />}
                      {mode === "DIAGNOSTICS" && <Cpu className="size-3" />}
                      {mode === "STRICT MODE" && <Shield className="size-3" />}
                      <span>{mode}</span>
                    </PromptInputTool>
                  )
                })}
                <PromptInputSubmit />
              </PromptInputToolbar>
            </PromptInput>
          </div>
        </main>

        {/* Right: Intelligence Rail (Sources, Tool Calls, Inference Trace, Policy Code) */}
        <aside
          aria-label="Intelligence rail"
          className={
            mobilePanel === "intel"
              ? "flex min-w-0 flex-col gap-(--hh-gap-chip) border-l-(length:--hh-frame) border-border bg-sidebar p-(--hh-pad-chip)"
              : "hidden min-w-0 flex-col gap-(--hh-gap-chip) border-l-(length:--hh-frame) border-border bg-sidebar p-(--hh-pad-chip) lg:flex"
          }
        >
          <div className="flex items-center justify-between border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-label uppercase">
            <span className="font-bold text-cyan">// INTEL RAIL</span>
            <span className="text-hh-micro text-muted-foreground">SYNC 3.8MS</span>
          </div>

          <ChatSources label="CITED SOURCES">
            <ChatSource
              index={1}
              href="https://telemetry.helios.internal/ring-0"
              title="RING-0 CRC32 Spec"
              snippet="Atomic packet quarantine protocol for sub-5ms checksum faults."
            />
            <ChatSource
              index={2}
              href="https://audit.helios.internal/bus-0"
              title="BUS-0 Offset 0x4F2A"
              snippet="14 malformed frames isolated from 192.168.4.128."
            />
            <ChatSource
              index={3}
              href="https://harmonics.helios.internal/dsp"
              title="DSP Thermal Ceiling"
              snippet="Lane 03 nominal operating ceiling 74.0C."
            />
          </ChatSources>

          <ToolCall
            name="verify_crc32_stream"
            status="done"
            args={{ bus: "RING-0", offset: "0x4F2A", window: "5m" }}
            result={{ integrity: 99.94, quarantined: 14, status: "NOMINAL" }}
          />

          <ChainOfThought defaultOpen>
            <ChainOfThoughtHeader>INFERENCE TRACE // 3 STEPS</ChainOfThoughtHeader>
            <ChainOfThoughtContent>
              <ChainOfThoughtStep
                status="done"
                label="INSPECT RING-0 PAYLOAD CHECKSUMS"
                description="42,190 frames scanned in 1.9ms"
              />
              <ChainOfThoughtStep
                status="done"
                label="QUARANTINE SOURCE 192.168.4.128"
                description="14 malformed packets isolated"
              />
              <ChainOfThoughtStep
                status="done"
                label="VERIFY CARRIER HARMONICS"
                description="99.94% integrity confirmed"
              />
            </ChainOfThoughtContent>
          </ChainOfThought>

          <CodeBlock
            filename="quarantine-rule.toml"
            language="TOML"
            code={`[bus.ring0.guard]\nquarantine_ip = "192.168.4.128"\ncrc32_strict = true\nmax_burst_mbps = 5200`}
          />
        </aside>
      </div>
    </div>
  )
}
