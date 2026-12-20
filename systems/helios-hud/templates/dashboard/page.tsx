"use client"

import * as React from "react"
import {
  Activity,
  ChevronDown,
  Cpu,
  Crosshair,
  Database,
  Download,
  Lock,
  Moon,
  Radio,
  Shield,
  ShieldAlert,
  Sun,
  Terminal,
} from "lucide-react"

import { Badge } from "@/components/helios/badge"
import { Button } from "@/components/helios/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/helios/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/helios/dropdown-menu"
import { Kpi } from "@/components/helios/kpi"
import { Progress } from "@/components/helios/progress"
import { Segment, SegmentItem } from "@/components/helios/segment"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/helios/data-table"

type RangeKey = "1m" | "5m" | "15m"
type Severity = "ALL" | "INFO" | "WARN" | "CRITICAL"
type ChannelKey = "F1" | "F2" | "F3" | "F4" | "F5"

const CHANNEL_TABS: Array<{ key: ChannelKey; code: string; label: string; count?: string }> = [
  { key: "F1", code: "F1", label: "OVERVIEW", count: "LIVE" },
  { key: "F2", code: "F2", label: "BUFFERS", count: "04" },
  { key: "F3", code: "F3", label: "THREATS", count: "01" },
  { key: "F4", code: "F4", label: "AUDIT" },
  { key: "F5", code: "F5", label: "CORE" },
]

const KPI_READOUTS = [
  {
    id: "bitrate",
    label: "TRANSFER BITRATE // CH-0",
    value: "4.82",
    unit: "GBPS",
    delta: "Δ +18%",
    trend: "up" as const,
    tone: "gold" as const,
    status: "OPTIMAL",
    spark: "0,22 14,18 28,20 42,14 56,15 70,9 84,11 98,5",
  },
  {
    id: "buffer",
    label: "BUFFER INTEGRITY // RING-0",
    value: "99.94",
    unit: "%",
    delta: "Δ -0.02%",
    trend: "neutral" as const,
    tone: "card" as const,
    status: "SYNCHRONIZED",
    spark: "0,20 16,12 32,14 48,8 64,9 80,6 98,7",
  },
  {
    id: "snr",
    label: "SIGNAL NOISE // CARRIER",
    value: "-88.4",
    unit: "DB",
    delta: "Δ -1.8 DB",
    trend: "up" as const,
    tone: "card" as const,
    status: "CARRIER LOCK",
    spark: "0,6 16,8 32,14 48,11 64,16 80,21 98,18",
  },
  {
    id: "threat",
    label: "THREAT INDEX // DEFCON",
    value: "0.14",
    unit: "LVL",
    delta: "LOW RISK",
    trend: "up" as const,
    tone: "card" as const,
    status: "PASSIVE DEFENSE",
    spark: "0,14 16,18 32,8 48,16 64,12 80,20 98,15",
  },
]

const STREAM_DATA: Record<
  RangeKey,
  { time: string; rate: string; delta: string; points: number[] }
> = {
  "1m": {
    time: "19:33:10 UTC",
    rate: "4820 Mbps",
    delta: "Δ -10 Mbps",
    points: [5140, 4980, 4880, 4780, 4820, 4860, 4810, 4950, 5010, 5090, 5130, 5290, 5350, 5210, 5060, 4920, 4890, 4830, 4820, 4850],
  },
  "5m": {
    time: "19:33:10 UTC",
    rate: "4910 Mbps",
    delta: "Δ +64 Mbps",
    points: [4620, 4710, 4790, 4840, 4920, 4880, 4960, 5040, 5120, 5240, 5180, 5110, 5030, 4980, 4950, 5020, 5090, 4990, 4940, 4910],
  },
  "15m": {
    time: "19:30:00 UTC",
    rate: "4760 Mbps",
    delta: "Δ +120 Mbps",
    points: [4380, 4460, 4520, 4610, 4680, 4730, 4810, 4860, 4920, 4890, 4950, 5010, 4980, 4910, 4870, 4840, 4800, 4790, 4770, 4760],
  },
}

const EVENTS = [
  {
    ts: "19:33:49.004",
    level: "WARN" as const,
    tag: "[MEMORY]",
    msg: "Ring buffer pool delta excursion: high allocation transient detected (+160 Mbps).",
    meta: "BUS-0 // RING-0",
  },
  {
    ts: "19:33:52.881",
    level: "CRITICAL" as const,
    tag: "[SEC-NET]",
    msg: "Anomaly in payload packet checksum at offset 0x4F2A. Automatic packet quarantine engaged.",
    meta: "IP: 192.168.4.128",
  },
  {
    ts: "19:34:01.219",
    level: "INFO" as const,
    tag: "[CARRIER]",
    msg: "Sub-carrier phase alignment recalibrated across nodes 01–07. Drift within 0.02% tolerance.",
    meta: "SYNC // NOMINAL",
  },
  {
    ts: "19:34:11.640",
    level: "WARN" as const,
    tag: "[THERMAL]",
    msg: "Telemetry DSP lane 03 rose to 71.4°C under sustained 5.2 Gbps burst window.",
    meta: "FAN // 78%",
  },
  {
    ts: "19:34:19.108",
    level: "INFO" as const,
    tag: "[LEDGER]",
    msg: "Atomic ring snapshot committed to cold archive with zero dropped frames.",
    meta: "CRC32 // OK",
  },
]

const HARMONICS = [
  { label: "SUB-CARRIER SYNC", value: 99, text: "99.82%", color: "[--hh-led-c:var(--hh-cyan)]" },
  { label: "DMA RING BUFFER 0", value: 78, text: "77.50%", color: "[--hh-led-c:var(--primary)]" },
  { label: "CRYPTO ENGINE LOAD", value: 46, text: "46.20%", color: "[--hh-led-c:var(--hh-success)]" },
  { label: "PARITY ERROR GUARD", value: 18, text: "18.10%", color: "[--hh-led-c:var(--destructive)]" },
]

const LEDGER_ROWS = [
  { id: "PKT-9041", bus: "RING-0 // CH-0", source: "10.0.14.22", bitrate: "4,820 Mbps", integrity: "99.98%", state: "NOMINAL" as const },
  { id: "PKT-9042", bus: "RING-0 // CH-1", source: "192.168.4.128", bitrate: "5,340 Mbps", integrity: "91.40%", state: "QUARANTINED" as const },
  { id: "PKT-9043", bus: "RING-1 // CH-2", source: "10.0.14.48", bitrate: "4,610 Mbps", integrity: "99.94%", state: "NOMINAL" as const },
  { id: "PKT-9044", bus: "DSP-03 // LANE", source: "10.0.18.09", bitrate: "5,190 Mbps", integrity: "98.72%", state: "WARN" as const },
  { id: "PKT-9045", bus: "RING-0 // CH-0", source: "10.0.14.07", bitrate: "4,790 Mbps", integrity: "99.99%", state: "NOMINAL" as const },
]

export default function HeliosDashboardPage() {
  const [channel, setChannel] = React.useState<ChannelKey>("F1")
  const [range, setRange] = React.useState<RangeKey>("5m")
  const [severity, setSeverity] = React.useState<Severity>("ALL")
  const [activeIdx, setActiveIdx] = React.useState(14)
  const [selectedRow, setSelectedRow] = React.useState<string>("PKT-9042")
  const [overrideArmed, setOverrideArmed] = React.useState(false)
  const [overrideOpen, setOverrideOpen] = React.useState(false)
  const [exportNote, setExportNote] = React.useState<string | null>(null)
  const [isDark, setIsDark] = React.useState(true)

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  const stream = STREAM_DATA[range]
  const pts = stream.points
  const W = 720
  const H = 210
  const minV = 4000
  const maxV = 5600
  const coords = pts.map((v, i) => {
    const x = (i / (pts.length - 1)) * W
    const y = H - ((v - minV) / (maxV - minV)) * H
    return { x, y, v }
  })
  const lineStr = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ")
  const areaStr = `${lineStr} ${W},${H} 0,${H}`
  const peakY = H - ((5200 - minV) / (maxV - minV)) * H
  const focusPt = coords[Math.min(activeIdx, coords.length - 1)]

  const visibleEvents = severity === "ALL" ? EVENTS : EVENTS.filter((e) => e.level === severity)
  const activeTab = CHANNEL_TABS.find((t) => t.key === channel) ?? CHANNEL_TABS[0]

  return (
    <div className="hh-hud-grid flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* 1. 24px Top Status Marquee Bar */}
      <div className="flex h-[24px] w-full items-center justify-between gap-(--hh-gap-chip) overflow-x-auto border-b-(length:--hh-hair) border-border bg-sidebar px-(--hh-pad-chip) font-hh-mono text-hh-micro tracking-[0.08em] uppercase [scrollbar-width:none]">
        <div className="flex shrink-0 items-center gap-(--hh-gap-chip) whitespace-nowrap">
          <span className="inline-flex items-center gap-(--hh-gap-led) text-success">
            <span className="hh-dot hh-ping" />
            <Lock className="size-2.5" />
            LOCK // AES-256-GCM
          </span>
          <span className="text-faint">//</span>
          <span className="text-muted-foreground">
            BUS: <b className="text-foreground">RING-0</b>
          </span>
          <span className="text-faint">//</span>
          <span className="text-(--hh-brand-text)">LATENCY 4.0MS</span>
          <span className="hidden text-faint sm:inline">//</span>
          <span className="hidden text-muted-foreground sm:inline">
            SYS.TIME <b className="text-foreground">{stream.time}</b>
          </span>
          <span className="hidden text-faint md:inline">//</span>
          <span className="hidden text-cyan md:inline">
            {overrideArmed ? "[OVERRIDE ARMED]" : "[CHANNEL SYNCHRONIZED]"}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-(--hh-gap-led) whitespace-nowrap text-muted-foreground">
          <span>SEC-NODE 01</span>
          <span className="text-faint">|</span>
          <span className="text-(--hh-brand-text)">LVL-4</span>
        </div>
      </div>

      {/* 2. Channel Tab Strip (F1 OVERVIEW …) Replacing Sidebar */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-card px-(--hh-pad-chip) py-(--hh-gap-led)">
        <div className="flex min-w-0 items-center gap-(--hh-gap-chip)">
          <div className="flex shrink-0 items-center gap-(--hh-gap-led) font-hh-display text-hh-body font-bold tracking-[0.08em] uppercase">
            <span className="hh-icon-chip">
              <Activity className="size-3.5" />
            </span>
            <span>
              HELIOS <span className="text-(--hh-brand-text)">HUD</span>
            </span>
          </div>

          <nav
            aria-label="Telemetry channels"
            className="flex min-w-0 items-center overflow-x-auto border-l-(length:--hh-hair) border-border pl-(--hh-gap-led) [scrollbar-width:none]"
          >
            {CHANNEL_TABS.map((tab) => {
              const active = tab.key === channel
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setChannel(tab.key)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "relative inline-flex h-(--hh-ctl) shrink-0 cursor-pointer items-center gap-(--hh-gap-led) border-b-(length:--hh-rail) border-primary bg-soft px-(--hh-pad-chip) font-hh-mono text-hh-ctl font-bold tracking-[0.06em] uppercase text-(--hh-brand-text)"
                      : "inline-flex h-(--hh-ctl) shrink-0 cursor-pointer items-center gap-(--hh-gap-led) border-b-(length:--hh-rail) border-transparent px-(--hh-pad-chip) font-hh-mono text-hh-ctl font-medium tracking-[0.06em] uppercase text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                  }
                >
                  <span className="text-faint">{tab.code}</span>
                  <span>{active ? `[ ${tab.label} ]` : tab.label}</span>
                  {tab.count && (
                    <span className="border-(length:--hh-hair) border-border bg-surface-2 px-1 py-0.5 text-hh-micro text-muted-foreground">
                      {tab.count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-(--hh-gap-led)">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="sm">
                  <Download className="size-3" />
                  OPS
                  <ChevronDown className="size-3" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>TELEMETRY ACTIONS</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setExportNote("SNAPSHOT DUMPED // RING-0.BIN")}>
                  DUMP RING-0 SNAPSHOT
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setExportNote("CRC32 AUDIT EXPORTED // CSV")}>
                  EXPORT AUDIT TRAIL
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  setOverrideArmed(false)
                  setExportNote("QUARANTINE LOCK RESET")
                }}
              >
                RESET QUARANTINE LOCK
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm" onClick={toggleTheme} aria-label="Toggle color mode">
            {isDark ? <Sun className="size-3" /> : <Moon className="size-3" />}
            <span>{isDark ? "LIGHT" : "DARK"}</span>
          </Button>

          <Dialog open={overrideOpen} onOpenChange={setOverrideOpen}>
            <DialogTrigger
              render={
                <Button size="sm">
                  <Shield className="size-3" />
                  {overrideArmed ? "ARMED" : "OVERRIDE"}
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>CH-00 // MANUAL BUS OVERRIDE</DialogTitle>
                <DialogDescription>
                  CLEARANCE LVL-4 REQUIRED TO ENGAGE DIRECT RING-0 THROTTLE CONTROL
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-(--hh-gap-led) border-(length:--hh-hair) border-border bg-surface-2 p-(--hh-pad-tile) font-hh-mono text-hh-label uppercase">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">TARGET CHANNEL</span>
                  <span className="text-(--hh-brand-text)">{activeTab.code} // {activeTab.label}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">CURRENT BITRATE</span>
                  <span className="text-foreground tabular-nums">{focusPt.v} MBPS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">STATUS</span>
                  <span className="text-success">SAFE WINDOW OPEN</span>
                </div>
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" size="sm">CANCEL</Button>} />
                <Button
                  size="sm"
                  onClick={() => {
                    setOverrideArmed((prev) => !prev)
                    setOverrideOpen(false)
                  }}
                >
                  {overrideArmed ? "DISARM OVERRIDE" : "CONFIRM OVERRIDE"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* 3. Main Console Body */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-(--hh-gap-btn) p-(--hh-pad-chip) sm:p-(--hh-pad-tile) lg:p-[24px]">
        {/* Channel Sub-Banner */}
        <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-label tracking-[0.06em] uppercase">
          <div className="flex flex-wrap items-center gap-(--hh-gap-led)">
            <span className="font-bold text-(--hh-brand-text)">
              {activeTab.code} // {activeTab.label}
            </span>
            <span className="text-faint">/</span>
            <span className="text-muted-foreground">FORENSIC TELEMETRY DECK</span>
            {exportNote && (
              <>
                <span className="text-faint">/</span>
                <span className="hh-bracket-label text-cyan">{exportNote}</span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-(--hh-gap-led)">
            <Badge variant={overrideArmed ? "warning" : "success"} dot>
              {overrideArmed ? "OVERRIDE ARMED" : "NOMINAL"}
            </Badge>
            <Badge variant="outline">MEM 12.4/16 GB</Badge>
          </div>
        </div>

        {/* Desktop 3-Column Deck: Left KPI Stack | Center Bracketed Main Viewport | Right Event Log Stream */}
        <div className="grid min-w-0 gap-(--hh-gap-btn) lg:grid-cols-[270px_minmax(0,1fr)_320px]">
          {/* Left Readout Column: Vertical KPI Stack */}
          <aside aria-label="Telemetry readouts" className="grid min-w-0 content-start gap-(--hh-gap-chip) sm:grid-cols-2 lg:grid-cols-1">
            {KPI_READOUTS.map((item) => (
              <Kpi
                key={item.id}
                label={item.label}
                value={
                  <span className="inline-flex items-baseline gap-(--hh-gap-led)">
                    <span>{item.value}</span>
                    <span className="font-hh-mono text-hh-label font-medium text-muted-foreground">
                      {item.unit}
                    </span>
                  </span>
                }
                delta={item.delta}
                trend={item.trend}
                tone={item.tone}
                className="min-h-[140px]"
              >
                <div className="mt-(--hh-gap-led) flex items-center justify-between gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border pt-(--hh-gap-led)">
                  <span className="font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground">
                    {item.status}
                  </span>
                  <svg viewBox="0 0 100 26" className="h-[20px] w-[76px] shrink-0" aria-hidden="true">
                    <polyline
                      points={item.spark}
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="1.5"
                      strokeLinejoin="miter"
                    />
                  </svg>
                </div>
              </Kpi>
            ))}
          </aside>

          {/* Center Main Viewport: Bracketed Waveform Chart + Crosshair Coordinate Header */}
          <section className="hh-brackets hh-rail-top flex min-w-0 flex-col border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)">
            <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border px-(--hh-pad-tile) py-(--hh-gap-chip)">
              <div className="min-w-0">
                <div className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-cyan">
                  <Crosshair className="size-3 shrink-0" />
                  <span>COORD // X:{String(activeIdx + 1).padStart(2, "0")} Y:{focusPt.v} // BUS-0</span>
                </div>
                <h1 className="mt-1 font-hh-display text-hh-read font-bold tracking-[0.06em] uppercase text-foreground">
                  FORENSIC TELEMETRY STREAM
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-(--hh-gap-led)">
                <Segment
                  size="sm"
                  value={[range]}
                  onValueChange={(v) => {
                    if (v[0]) setRange(v[0] as RangeKey)
                  }}
                >
                  <SegmentItem value="1m">1M</SegmentItem>
                  <SegmentItem value="5m">5M</SegmentItem>
                  <SegmentItem value="15m">15M</SegmentItem>
                </Segment>
                <Badge variant="success" dot>
                  LIVE
                </Badge>
              </div>
            </div>

            {/* Coordinate Readout Strip */}
            <div className="grid grid-cols-2 border-b-(length:--hh-hair) border-border bg-surface-2 sm:grid-cols-4">
              <div className="hh-cell border-l-0">
                <span>TIMESTAMP</span>
                <span className="font-hh-mono text-hh-ctl font-semibold text-foreground tabular-nums">
                  {stream.time}
                </span>
              </div>
              <div className="hh-cell">
                <span>ACTIVE NODE</span>
                <span className="font-hh-mono text-hh-ctl font-semibold text-(--hh-brand-text) tabular-nums">
                  {focusPt.v} MBPS
                </span>
              </div>
              <div className="hh-cell border-t-(length:--hh-hair) border-border sm:border-t-0">
                <span>CALIBRATED DELTA</span>
                <span className="font-hh-mono text-hh-ctl font-semibold text-cyan tabular-nums">
                  {stream.delta}
                </span>
              </div>
              <div className="hh-cell border-t-(length:--hh-hair) border-border sm:border-t-0">
                <span>BOUNDARY</span>
                <span className="font-hh-mono text-hh-ctl font-semibold text-success">
                  WITHIN 5.2G
                </span>
              </div>
            </div>

            {/* Interactive SVG Scrubber Viewport */}
            <div className="flex flex-1 flex-col justify-between gap-(--hh-gap-chip) p-(--hh-pad-tile)">
              <div className="hh-scan relative flex flex-1 items-center overflow-hidden border-(length:--hh-hair) border-border bg-background px-(--hh-pad-chip) py-(--hh-pad-tile)">
                <svg
                  viewBox={`0 0 ${W} ${H + 16}`}
                  className="h-[240px] w-full overflow-visible sm:h-[300px] lg:h-[350px]"
                  role="img"
                  aria-label="Telemetry stream chart"
                >
                  <defs>
                    <linearGradient id="hhDashWaveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {[5600, 5200, 4800, 4400, 4000].map((val) => {
                    const y = H - ((val - minV) / (maxV - minV)) * H
                    return (
                      <g key={val}>
                        <line x1="0" y1={y} x2={W} y2={y} stroke="var(--border)" strokeDasharray="2 4" />
                        <text x="4" y={y - 4} fill="var(--hh-faint)" fontSize="9.5" fontFamily="var(--hh-mono)">
                          {val}
                        </text>
                      </g>
                    )
                  })}

                  <line
                    x1="0"
                    y1={peakY}
                    x2={W}
                    y2={peakY}
                    stroke="var(--destructive)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x={W - 4}
                    y={peakY - 6}
                    textAnchor="end"
                    fill="var(--destructive)"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="var(--hh-mono)"
                  >
                    PEAK CEILING // 5200 MBPS
                  </text>

                  <polygon points={areaStr} fill="url(#hhDashWaveGrad)" />
                  <polyline points={lineStr} fill="none" stroke="var(--primary)" strokeWidth="2" />

                  {/* Square Data Vertices */}
                  {coords.map((c, idx) => (
                    <rect
                      key={idx}
                      x={c.x - 2.5}
                      y={c.y - 2.5}
                      width="5"
                      height="5"
                      fill={idx === activeIdx ? "var(--primary)" : "var(--card)"}
                      stroke="var(--primary)"
                      strokeWidth="1.25"
                    />
                  ))}

                  {/* Crosshair Cursor */}
                  <line
                    x1={focusPt.x}
                    y1="0"
                    x2={focusPt.x}
                    y2={H}
                    stroke="var(--hh-cyan)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1={focusPt.y}
                    x2={W}
                    y2={focusPt.y}
                    stroke="var(--hh-cyan)"
                    strokeDasharray="2 4"
                    strokeWidth="1"
                    strokeOpacity="0.6"
                  />
                  <rect
                    x={focusPt.x - 5}
                    y={focusPt.y - 5}
                    width="10"
                    height="10"
                    fill="var(--primary)"
                    stroke="var(--background)"
                    strokeWidth="1.5"
                  />

                  {coords.map((c, idx) => (
                    <rect
                      key={`hit-${idx}`}
                      x={c.x - W / coords.length / 2}
                      y={0}
                      width={W / coords.length}
                      height={H}
                      fill="transparent"
                      className="cursor-crosshair"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                    />
                  ))}
                </svg>
              </div>

              <div className="mt-(--hh-gap-chip) flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border pt-(--hh-gap-chip) font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground">
                <span>SCRUBBER: CLICK OR HOVER TELEMETRY FRAME</span>
                <span className="hh-bracket-label font-semibold text-(--hh-brand-text)">
                  SAMPLE {String(activeIdx + 1).padStart(2, "0")}/{pts.length}
                </span>
              </div>
            </div>
          </section>

          {/* Right Event Log Stream: Timestamped Mono Rows */}
          <aside className="hh-brackets flex min-w-0 flex-col border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
            <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border px-(--hh-pad-tile) py-(--hh-gap-chip)">
              <div className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                <Terminal className="size-3.5 text-(--hh-brand-text)" />
                <span>// EVENT LOG</span>
              </div>
              <span className="font-hh-mono text-hh-micro text-muted-foreground tabular-nums">
                {visibleEvents.length} ENTRIES
              </span>
            </div>

            <div className="border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led)">
              <Segment
                size="sm"
                value={[severity]}
                onValueChange={(v) => {
                  if (v[0]) setSeverity(v[0] as Severity)
                }}
              >
                <SegmentItem value="ALL">ALL</SegmentItem>
                <SegmentItem value="INFO">INFO</SegmentItem>
                <SegmentItem value="WARN">WARN</SegmentItem>
                <SegmentItem value="CRITICAL">CRIT</SegmentItem>
              </Segment>
            </div>

            <div className="flex-1 divide-y divide-border overflow-y-auto font-hh-mono">
              {visibleEvents.map((ev) => (
                <div
                  key={ev.ts}
                  className={
                    ev.level === "CRITICAL"
                      ? "grid gap-(--hh-gap-led) bg-(--hh-danger-soft)/25 px-(--hh-pad-chip) py-(--hh-gap-chip)"
                      : ev.level === "WARN"
                        ? "grid gap-(--hh-gap-led) bg-soft/25 px-(--hh-pad-chip) py-(--hh-gap-chip)"
                        : "grid gap-(--hh-gap-led) px-(--hh-pad-chip) py-(--hh-gap-chip)"
                  }
                >
                  <div className="flex items-center justify-between gap-(--hh-gap-led)">
                    <span className="inline-flex items-center gap-(--hh-gap-led) text-hh-micro text-faint tabular-nums">
                      <span
                        aria-hidden
                        className={
                          ev.level === "CRITICAL"
                            ? "hh-dot text-destructive"
                            : ev.level === "WARN"
                              ? "hh-dot text-primary"
                              : "hh-dot text-cyan"
                        }
                      />
                      {ev.ts}
                    </span>
                    <Badge
                      variant={
                        ev.level === "CRITICAL" ? "destructive" : ev.level === "WARN" ? "warning" : "ink"
                      }
                    >
                      {ev.level}
                    </Badge>
                  </div>
                  <p className="font-hh-sans text-hh-body leading-[1.45] text-foreground">
                    <span className="mr-1.5 font-hh-mono text-hh-label font-semibold text-(--hh-brand-text)">
                      {ev.tag}
                    </span>
                    {ev.msg}
                  </p>
                  <div className="text-hh-micro tracking-[0.06em] uppercase text-muted-foreground">
                    {ev.meta}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* 4. Full-Width Segmented LED Harmonics Rack */}
        <section className="hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
          <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border px-(--hh-pad-tile) py-(--hh-gap-chip)">
            <div className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
              <Cpu className="size-3.5 text-(--hh-brand-text)" />
              <span>// SYSTEM CORE HARMONICS RACK</span>
            </div>
            <span className="hh-bracket-label font-hh-mono text-hh-meta text-success">
              4 CHANNELS ONLINE
            </span>
          </div>
          <div className="grid gap-(--hh-gap-btn) p-(--hh-pad-tile) sm:grid-cols-2 lg:grid-cols-4">
            {HARMONICS.map((h) => (
              <div key={h.label} className="grid gap-(--hh-gap-led) border-(length:--hh-hair) border-border bg-surface-2 p-(--hh-pad-chip)">
                <Progress
                  value={h.value}
                  label={h.label}
                  valueLabel={h.text}
                  className={h.color}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Full-Width Forensic Packet Ledger (34px Rows) */}
        <section className="min-w-0">
          <div className="mb-(--hh-gap-led) flex flex-wrap items-center justify-between gap-(--hh-gap-led) font-hh-mono text-hh-label uppercase">
            <span className="flex items-center gap-(--hh-gap-led) font-bold text-foreground">
              <Database className="size-3.5 text-(--hh-brand-text)" />
              <span>// RING-0 PACKET LEDGER (34PX TELEMETRY ROWS)</span>
            </span>
            <span className="text-hh-meta text-muted-foreground">
              SELECTED: <b className="text-(--hh-brand-text)">{selectedRow}</b>
            </span>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PACKET ID</TableHead>
                <TableHead>BUS // CHANNEL</TableHead>
                <TableHead>SOURCE IP</TableHead>
                <TableHead numeric>BITRATE</TableHead>
                <TableHead numeric>INTEGRITY</TableHead>
                <TableHead>STATE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {LEDGER_ROWS.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={selectedRow === row.id ? "selected" : undefined}
                  onClick={() => setSelectedRow(row.id)}
                  className="cursor-pointer"
                >
                  <TableCell mono>{row.id}</TableCell>
                  <TableCell mono>{row.bus}</TableCell>
                  <TableCell mono>{row.source}</TableCell>
                  <TableCell numeric>{row.bitrate}</TableCell>
                  <TableCell numeric>{row.integrity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        row.state === "QUARANTINED"
                          ? "destructive"
                          : row.state === "WARN"
                            ? "warning"
                            : "success"
                      }
                      dot
                    >
                      {row.state}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableCaption>RING-0 ATOMIC AUDIT LEDGER — CLICK ANY ROW TO LOCK TELEMETRY CURSOR</TableCaption>
          </Table>
        </section>
      </main>
    </div>
  )
}
