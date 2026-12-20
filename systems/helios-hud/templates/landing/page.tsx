"use client"

import * as React from "react"
import {
  Activity,
  ArrowRight,
  Cpu,
  Crosshair,
  Layers,
  Lock,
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/helios/dialog"
import { Kpi, KpiGroup } from "@/components/helios/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/helios/navbar"
import { Progress } from "@/components/helios/progress"
import { Segment, SegmentItem } from "@/components/helios/segment"
import { Switch } from "@/components/helios/switch"

const STREAM_SERIES: Record<string, { label: string; peak: string; latency: string; pts: string; area: string }> = {
  "1m": {
    label: "1M // HIGH-FREQ",
    peak: "5,340 Mbps",
    latency: "3.8 ms",
    pts: "0,78 48,66 96,72 144,48 192,54 240,26 288,34 336,18 384,30 432,24 480,28",
    area: "0,78 48,66 96,72 144,48 192,54 240,26 288,34 336,18 384,30 432,24 480,28 480,108 0,108",
  },
  "5m": {
    label: "5M // NOMINAL",
    peak: "5,120 Mbps",
    latency: "4.1 ms",
    pts: "0,62 48,70 96,64 144,58 192,46 240,42 288,30 336,38 384,48 432,44 480,40",
    area: "0,62 48,70 96,64 144,58 192,46 240,42 288,30 336,38 384,48 432,44 480,40 480,108 0,108",
  },
  "15m": {
    label: "15M // ARCHIVE",
    peak: "4,890 Mbps",
    latency: "4.4 ms",
    pts: "0,82 48,76 96,74 144,68 192,62 240,56 288,52 336,46 384,50 432,42 480,38",
    area: "0,82 48,76 96,74 144,68 192,62 240,56 288,52 336,46 384,50 432,42 480,38 480,108 0,108",
  },
}

const SPEC_CHIPS = [
  { key: "CHAMFER", val: "45° CUT", dot: "text-primary" },
  { key: "SIGNALS", val: "DUAL BUS", dot: "text-cyan" },
  { key: "CONTRAST", val: "12.8:1 AAA", dot: "text-success" },
  { key: "RADIUS", val: "0PX SHARP", dot: "text-destructive" },
]

const CAPABILITY_ROWS = [
  {
    code: "MOD // 01",
    title: "45° CHAMFER & RETICLE GEOMETRY",
    desc: "Every container, action key, and status tag cuts cleanly on a 45-degree vector bevel with 1.5px frames and corner reticle ticks — zero soft SaaS rounding.",
    stat: "0PX RADIUS",
    icon: Crosshair,
  },
  {
    code: "MOD // 02",
    title: "SEGMENTED LED TELEMETRY",
    desc: "Progress bars, gain sliders, and harmonic meters render as crisp 36×8 hardware LED cells with tabular Azeret Mono readouts.",
    stat: "85 PRIMITIVES",
    icon: Activity,
  },
  {
    code: "MOD // 03",
    title: "DUAL-CHANNEL SIGNAL CODING",
    desc: "Solar tactical gold anchors primary overrides while telemetry cyan, emerald, and crimson isolate live carrier states.",
    stat: "12.8:1 DARK",
    icon: Radio,
  },
  {
    code: "MOD // 04",
    title: "DARK COCKPIT & DRAFTING PAPER",
    desc: "Crimson wireframe dark cockpit pairs seamlessly with cool slate-grid engineering blueprint light mode under identical token semantics.",
    stat: "DUAL OPTICS",
    icon: Layers,
  },
]

export default function HeliosLandingPage() {
  const [overdrive, setOverdrive] = React.useState(true)
  const [windowKey, setWindowKey] = React.useState<string>("5m")
  const [accessOpen, setAccessOpen] = React.useState(false)
  const [isDark, setIsDark] = React.useState(true)

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  const series = STREAM_SERIES[windowKey] ?? STREAM_SERIES["5m"]

  return (
    <div className="hh-hud-grid flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Top 24px Status Strip */}
      <div className="flex h-[24px] w-full items-center justify-between gap-(--hh-gap-chip) overflow-x-auto border-b-(length:--hh-hair) border-border bg-sidebar px-(--hh-pad-chip) font-hh-mono text-hh-micro tracking-[0.08em] uppercase [scrollbar-width:none]">
        <div className="flex shrink-0 items-center gap-(--hh-gap-chip) whitespace-nowrap">
          <span className="inline-flex items-center gap-(--hh-gap-led) text-success">
            <span className="hh-dot hh-ping" />
            <Lock className="size-2.5" />
            LOCK // AES-256-GCM
          </span>
          <span className="text-faint">//</span>
          <span className="text-(--hh-brand-text)">LATENCY {overdrive ? "3.8MS" : "4.4MS"}</span>
          <span className="hidden text-faint sm:inline">//</span>
          <span className="hidden text-muted-foreground sm:inline">RELIC GEOMETRY SPEC V2.8.0</span>
        </div>
        <span className="shrink-0 whitespace-nowrap text-cyan">PACK-041 // READY</span>
      </div>

      {/* HUD Navbar */}
      <Navbar sticky className="bg-card/95">
        <NavbarBrand href="#top" logo={<Crosshair />}>
          <span>
            HELIOS <span className="text-(--hh-brand-text)">HUD</span>
          </span>
        </NavbarBrand>

        <NavbarSpacer />

        <NavbarLinks>
          <NavbarLink href="#sec-01" active>
            [01] Telemetry
          </NavbarLink>
          <NavbarLink href="#sec-02">[02] Matrix</NavbarLink>
          <NavbarLink href="#access">[03] Clearance</NavbarLink>
        </NavbarLinks>

        <NavbarActions>
          <Button variant="outline" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <Sun className="size-3" /> : <Moon className="size-3" />}
            <span className="hidden sm:inline">{isDark ? "LIGHT" : "DARK"}</span>
          </Button>

          <Dialog open={accessOpen} onOpenChange={setAccessOpen}>
            <DialogTrigger
              render={
                <Button size="sm">
                  <Shield className="size-3.5" />
                  OVERRIDE
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>CLEARANCE // INITIALIZE CONSOLE</DialogTitle>
                <DialogDescription>
                  INSTALL HELIOS HUD PACK-041 INTO ANY REACT + TAILWIND V4 WORKSPACE
                </DialogDescription>
              </DialogHeader>
              <div className="border-(length:--hh-hair) border-border bg-(--hh-code-bg) p-(--hh-pad-chip) font-hh-mono text-hh-ctl text-(--hh-code-fg)">
                npm i @base-ui/react class-variance-authority lucide-react
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" size="sm">CLOSE</Button>} />
                <DialogClose render={<Button size="sm">COPY COMMAND</Button>} />
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <NavbarMenu>
            <NavbarLink href="#sec-01" active>
              [01] Telemetry
            </NavbarLink>
            <NavbarLink href="#sec-02">[02] Matrix</NavbarLink>
            <NavbarLink href="#access">[03] Clearance</NavbarLink>
          </NavbarMenu>
        </NavbarActions>
      </Navbar>

      {/* Main HUD Cover Stage */}
      <main id="top" className="mx-auto w-full max-w-[1320px] flex-1 px-(--hh-pad-chip) py-(--hh-pad-tile) sm:px-(--hh-pad-panel) lg:px-(--hh-pad-page) lg:py-(--hh-pad-panel)">
        <div className="hh-viewport-frame bg-background/75 p-(--hh-pad-tile) sm:p-(--hh-pad-panel)">
          {/* Hero: Left 82px Display Headline + Coordinates + 17px Lead | Right Radar / Reticle SVG */}
          <section className="grid min-w-0 items-center gap-(--hh-pad-panel) lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
            <div className="flex min-w-0 flex-col items-start gap-(--hh-gap-btn)">
              <div className="flex flex-wrap items-center gap-(--hh-gap-led) font-hh-mono text-hh-meta tracking-[0.08em] uppercase text-muted-foreground">
                <span className="hh-dot text-primary" />
                <span className="text-(--hh-brand-text)">COORD // 37.7749°N 122.4194°W</span>
                <span className="text-faint">//</span>
                <span>SYS-PACK 041</span>
              </div>

              <h1 className="font-hh-display text-hh-h1 font-bold tracking-[-0.02em] uppercase text-foreground sm:text-[64px] sm:leading-[0.94] lg:text-hh-display">
                HELIOS
                <br />
                <span className="hh-glow text-(--hh-brand-text)">HUD</span>
              </h1>

              <p className="max-w-[540px] font-hh-sans text-hh-lead text-muted-foreground">
                Brutalist tactical telemetry primitives engineered for high-density command decks, AI dispatch consoles,
                and real-time instrumentation. Measured Relic geometry, zero SaaS rounding.
              </p>

              {/* 4 × 38px Spec Chips (14px Gap) */}
              <div className="grid w-full max-w-[580px] grid-cols-2 gap-(--hh-gap-chip) sm:grid-cols-4">
                {SPEC_CHIPS.map((chip) => (
                  <div
                    key={chip.key}
                    className="hh-brackets flex h-(--hh-ctl-chip) min-w-0 flex-col justify-center border-(length:--hh-frame) border-border bg-card px-(--hh-pad-chip) font-hh-mono"
                  >
                    <span className="inline-flex items-center gap-(--hh-gap-led) text-hh-micro text-faint">
                      <span aria-hidden className={`hh-dot ${chip.dot}`} />
                      {chip.key}
                    </span>
                    <span className="truncate text-hh-label font-bold text-foreground">{chip.val}</span>
                  </div>
                ))}
              </div>

              {/* 52px CTA Pair (16px Gap) */}
              <div className="flex flex-wrap items-center gap-(--hh-gap-btn) pt-1">
                <Button size="lg" onClick={() => setAccessOpen(true)}>
                  <span>INITIALIZE CONSOLE</span>
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById("sec-01")
                    el?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  <Terminal className="size-4" />
                  <span>INSPECT TELEMETRY</span>
                </Button>
              </div>
            </div>

            {/* Right Orbital Radar & Reticle SVG Viewport */}
            <div className="hh-brackets hh-scan relative flex min-h-[340px] flex-col justify-between border-(length:--hh-frame) border-(--hh-sheet-line) bg-card/80 p-(--hh-pad-tile) sm:min-h-[420px]">
              <div className="relative z-10 flex items-center justify-between border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-meta uppercase">
                <span className="text-cyan">RETICLE // ORBITAL SWEEP</span>
                <Badge variant={overdrive ? "success" : "outline"} dot>
                  {overdrive ? "LOCKED" : "STANDBY"}
                </Badge>
              </div>

              <div className="relative my-auto flex items-center justify-center py-(--hh-gap-chip)">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 320"
                  className="h-[240px] w-[240px] sm:h-[280px] sm:w-[280px]"
                >
                  <defs>
                    <linearGradient id="hhLandingRadar" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--hh-cyan)" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="var(--hh-cyan)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <circle cx="160" cy="160" r="144" fill="none" stroke="var(--border)" strokeDasharray="3 4" />
                  <circle cx="160" cy="160" r="104" fill="none" stroke="var(--border)" />
                  <circle cx="160" cy="160" r="62" fill="none" stroke="var(--border)" strokeDasharray="2 3" />
                  <line x1="160" y1="8" x2="160" y2="312" stroke="var(--border)" strokeWidth="1" />
                  <line x1="8" y1="160" x2="312" y2="160" stroke="var(--border)" strokeWidth="1" />
                  {/* Corner reticles */}
                  <rect x="155" y="155" width="10" height="10" fill="none" stroke="var(--primary)" strokeWidth="1.5" />
                  <rect x="218" y="92" width="7" height="7" fill="var(--primary)" />
                  <rect x="98" y="210" width="7" height="7" fill="var(--hh-cyan)" />
                  <g className={overdrive ? "hh-radar-sweep" : undefined}>
                    <path d="M160 160 L160 16 A144 144 0 0 1 262 58 Z" fill="url(#hhLandingRadar)" />
                    <line x1="160" y1="160" x2="160" y2="16" stroke="var(--hh-cyan)" strokeWidth="1.5" />
                  </g>
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-(--hh-gap-chip) border-t-(length:--hh-hair) border-border pt-(--hh-gap-chip)">
                <div className="min-w-0 font-hh-mono">
                  <div className="text-hh-label font-bold uppercase text-foreground">RADAR OVERDRIVE BUS</div>
                  <div className="text-hh-meta uppercase text-muted-foreground">
                    {overdrive ? "HIGH-FREQUENCY SWEEP // 4.82 GBPS" : "STANDBY RATE // 3.94 GBPS"}
                  </div>
                </div>
                <Switch checked={overdrive} onCheckedChange={setOverdrive} aria-label="Toggle overdrive bus" />
              </div>
            </div>
          </section>

          {/* 270×140 Relic Metric Tiles */}
          <section className="mt-(--hh-pad-panel) border-t-(length:--hh-hair) border-border pt-(--hh-pad-panel)">
            <KpiGroup min={240}>
              <Kpi
                label="ACTIVE BUS BITRATE"
                value={overdrive ? "4.82" : "3.94"}
                delta={overdrive ? "Δ +18% GBPS" : "STANDBY"}
                trend="up"
                tone="gold"
                className="min-h-[140px]"
              />
              <Kpi
                label="CRC32 INTEGRITY"
                value="99.94%"
                delta="RING-0 LOCKED"
                trend="up"
                className="min-h-[140px]"
              />
              <Kpi
                label="THREAT INDEX"
                value="0.14"
                delta="PASSIVE DEFENSE"
                trend="neutral"
                className="min-h-[140px]"
              />
              <Kpi
                label="PRIMITIVE COUNT"
                value="85"
                delta="4 TEMPLATES"
                trend="up"
                className="min-h-[140px]"
              />
            </KpiGroup>
          </section>

          {/* [01] Numbered Section (22px Section Title): Live Forensic Waveform */}
          <section id="sec-01" className="mt-(--hh-pad-panel) scroll-mt-[72px] border-t-(length:--hh-frame) border-(--hh-sheet-line) pt-(--hh-pad-panel)">
            <div className="mb-(--hh-gap-btn) flex flex-wrap items-end justify-between gap-(--hh-gap-chip)">
              <div>
                <div className="font-hh-mono text-hh-label font-semibold tracking-[0.08em] uppercase text-(--hh-brand-text)">
                  // LIVE TELEMETRY PROBE
                </div>
                <h2 className="mt-1 font-hh-display text-hh-section font-bold uppercase text-foreground">
                  [01] FORENSIC WAVEFORM STREAM
                </h2>
              </div>
              <div className="flex items-center gap-(--hh-gap-led)">
                <Segment
                  size="sm"
                  value={[windowKey]}
                  onValueChange={(v) => {
                    if (v[0]) setWindowKey(v[0])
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

            <div className="hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
              <div className="grid grid-cols-1 border-b-(length:--hh-hair) border-border bg-surface-2 sm:grid-cols-3">
                <div className="hh-cell border-l-0">
                  <span>WINDOW MODE</span>
                  <span className="font-hh-mono text-hh-ctl font-bold text-foreground">{series.label}</span>
                </div>
                <div className="hh-cell border-t-(length:--hh-hair) border-border sm:border-t-0">
                  <span>PEAK THROUGHPUT</span>
                  <span className="font-hh-mono text-hh-ctl font-bold text-(--hh-brand-text) tabular-nums">
                    {series.peak}
                  </span>
                </div>
                <div className="hh-cell border-t-(length:--hh-hair) border-border sm:border-t-0">
                  <span>CALIBRATED LATENCY</span>
                  <span className="font-hh-mono text-hh-ctl font-bold text-cyan tabular-nums">
                    {series.latency}
                  </span>
                </div>
              </div>

              <div className="p-(--hh-pad-tile)">
                <div className="border-(length:--hh-hair) border-border bg-background p-(--hh-pad-chip)">
                  <svg viewBox="0 0 480 112" className="h-[116px] w-full overflow-visible" role="img" aria-label="Telemetry waveform">
                    <defs>
                      <linearGradient id="hhCoverWaveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    {[24, 56, 88].map((y) => (
                      <line key={y} x1="0" y1={y} x2="480" y2={y} stroke="var(--border)" strokeDasharray="2 4" />
                    ))}
                    <line x1="0" y1="30" x2="480" y2="30" stroke="var(--destructive)" strokeDasharray="4 4" />
                    <polygon points={series.area} fill="url(#hhCoverWaveFill)" />
                    <polyline points={series.pts} fill="none" stroke="var(--primary)" strokeWidth="2" />
                    <rect x="332" y="14" width="8" height="8" fill="var(--primary)" stroke="var(--background)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </section>

          {/* [02] Numbered Section: Hairline Capability Matrix (Replaces Bento Grid) */}
          <section id="sec-02" className="mt-(--hh-pad-panel) scroll-mt-[72px] border-t-(length:--hh-frame) border-(--hh-sheet-line) pt-(--hh-pad-panel)">
            <div className="mb-(--hh-gap-btn) flex flex-wrap items-end justify-between gap-(--hh-gap-chip)">
              <div>
                <div className="font-hh-mono text-hh-label font-semibold tracking-[0.08em] uppercase text-(--hh-brand-text)">
                  // ARCHITECTURE SPECIFICATION
                </div>
                <h2 className="mt-1 font-hh-display text-hh-section font-bold uppercase text-foreground">
                  [02] HAIRLINE CAPABILITY MATRIX
                </h2>
              </div>
              <span className="font-hh-mono text-hh-meta uppercase text-muted-foreground">
                ZERO ROUNDED CARDS // 1PX MATRIX
              </span>
            </div>

            <div className="hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
              <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y">
                {CAPABILITY_ROWS.map((spec) => {
                  const Icon = spec.icon
                  return (
                    <div key={spec.code} className="flex flex-col justify-between gap-(--hh-gap-chip) p-(--hh-pad-tile)">
                      <div className="flex items-start justify-between gap-(--hh-gap-chip)">
                        <div className="min-w-0">
                          <div className="font-hh-mono text-hh-meta text-(--hh-brand-text)">{spec.code}</div>
                          <h3 className="mt-1 font-hh-display text-hh-read font-bold uppercase text-foreground">
                            {spec.title}
                          </h3>
                        </div>
                        <span className="hh-icon-chip">
                          <Icon className="size-3.5" />
                        </span>
                      </div>
                      <p className="font-hh-sans text-hh-body text-muted-foreground">{spec.desc}</p>
                      <div className="flex items-center justify-between border-t-(length:--hh-hair) border-border pt-(--hh-gap-led) font-hh-mono text-hh-meta uppercase">
                        <span className="text-faint">SPECIFICATION</span>
                        <span className="hh-bracket-label font-bold text-cyan">{spec.stat}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* [03] Clearance Access Strip */}
          <section id="access" className="mt-(--hh-pad-panel) scroll-mt-[72px] border-t-(length:--hh-frame) border-(--hh-sheet-line) pt-(--hh-pad-panel)">
            <div className="mb-(--hh-gap-btn)">
              <div className="font-hh-mono text-hh-label font-semibold tracking-[0.08em] uppercase text-(--hh-brand-text)">
                // DEPLOYMENT CLEARANCE
              </div>
              <h2 className="mt-1 font-hh-display text-hh-section font-bold uppercase text-foreground">
                [03] SYSTEM LICENSE TIERS
              </h2>
            </div>

            <div className="grid gap-(--hh-gap-btn) md:grid-cols-2">
              <div className="hh-brackets flex min-w-0 flex-col justify-between gap-(--hh-gap-btn) border-(length:--hh-frame) border-(--hh-sheet-line) bg-card p-(--hh-pad-tile)">
                <div className="grid min-w-0 gap-(--hh-gap-chip)">
                  <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-chip)">
                    <h3 className="font-hh-display text-hh-read font-bold uppercase">OPERATOR // SINGLE NODE</h3>
                    <Badge variant="outline">LVL-2</Badge>
                  </div>
                  <div className="font-hh-display text-hh-metric font-bold tabular-nums">
                    $79<span className="hh-cents font-hh-mono text-hh-label"> / YEAR</span>
                  </div>
                  <Progress
                    value={72}
                    label="COMPONENT COVERAGE"
                    valueLabel="85 / 85"
                    className="w-full min-w-0 [&_[data-slot=progress-track]]:w-full [&_[data-slot=progress-track]>span]:min-w-0 [&_[data-slot=progress-track]>span]:flex-1"
                  />
                  <ul className="grid gap-(--hh-gap-led) font-hh-mono text-hh-label text-muted-foreground">
                    <li>[OK] 85 chamfered HUD components + Base UI primitives</li>
                    <li>[OK] Dark crimson-grid + light blueprint drafting engine</li>
                    <li>[OK] Commercial rights with AI skill specification pack</li>
                  </ul>
                </div>
                <Button variant="secondary" size="lg" className="w-full" onClick={() => setAccessOpen(true)}>
                  REQUEST OPERATOR KEY
                </Button>
              </div>

              <div className="hh-gold flex min-w-0 flex-col justify-between gap-(--hh-gap-btn) p-(--hh-pad-tile)">
                <div className="grid min-w-0 gap-(--hh-gap-chip)">
                  <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-(--hh-clay-line)/50 pb-(--hh-gap-chip)">
                    <div>
                      <div className="font-hh-mono text-hh-meta uppercase text-(--hh-brand-text)">
                        RECOMMENDED CLEARANCE
                      </div>
                      <h3 className="mt-0.5 font-hh-display text-hh-read font-bold uppercase">
                        COMMAND CLUSTER // LIFETIME
                      </h3>
                    </div>
                    <Badge variant="warning">LVL-4</Badge>
                  </div>
                  <div className="font-hh-display text-hh-metric font-bold tabular-nums">
                    $129<span className="hh-cents font-hh-mono text-hh-label"> / ONE-TIME</span>
                  </div>
                  <ul className="grid gap-(--hh-gap-led) font-hh-mono text-hh-label text-muted-foreground">
                    <li>[OK] Perpetual license across unlimited deployments</li>
                    <li>[OK] 4 full HUD templates: Ops, Dispatch, MFD, Cover</li>
                    <li>[OK] All future telemetry modules and vector overlays</li>
                  </ul>
                </div>
                <Button size="lg" className="w-full" onClick={() => setAccessOpen(true)}>
                  <Zap className="size-4" />
                  <span>ACTIVATE LIFETIME CLEARANCE</span>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Status Bar */}
      <footer className="mt-auto flex flex-wrap items-center justify-between gap-(--hh-gap-chip) border-t-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-mono text-hh-meta uppercase text-muted-foreground sm:px-(--hh-pad-tile)">
        <span className="flex items-center gap-(--hh-gap-led)">
          <Cpu className="size-3.5 text-(--hh-brand-text)" />
          <span>HELIOS TELEMETRY ENGINE // PACK-041</span>
        </span>
        <span className="hh-bracket-label text-success">ALL CHANNELS NOMINAL</span>
      </footer>
    </div>
  )
}
