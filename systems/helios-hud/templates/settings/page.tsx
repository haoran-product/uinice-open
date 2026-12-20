"use client"

import * as React from "react"
import {
  AlertTriangle,
  Check,
  Copy,
  Moon,
  RotateCcw,
  Shield,
  Sliders,
  Sun,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/helios/alert"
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
import { Input } from "@/components/helios/input"
import { NativeSelect, NativeSelectOption } from "@/components/helios/native-select"
import { Slider } from "@/components/helios/slider"
import { Switch } from "@/components/helios/switch"
import { ToastCard } from "@/components/helios/toast"

type ConfigState = {
  callsign: string
  cipher: string
  peakLimit: number
  thermalCap: number
  strictCrc: boolean
  autoQuarantine: boolean
  gridOverlay: boolean
  scanlines: boolean
}

const DEFAULT_CONFIG: ConfigState = {
  callsign: "SEC-NODE-01 // RING-0",
  cipher: "aes256",
  peakLimit: 5200,
  thermalCap: 74,
  strictCrc: true,
  autoQuarantine: true,
  gridOverlay: true,
  scanlines: false,
}

const SECTIONS = [
  { id: "sec-01", code: "[01]", label: "NODE IDENTITY" },
  { id: "sec-02", code: "[02]", label: "TELEMETRY LIMITS" },
  { id: "sec-03", code: "[03]", label: "BUS PROTECTION" },
  { id: "sec-04", code: "[04]", label: "INTERFACE OPTICS" },
  { id: "sec-05", code: "[05]", label: "HAZARD // PURGE" },
]

export default function HeliosSettingsPage() {
  const [committed, setCommitted] = React.useState<ConfigState>(DEFAULT_CONFIG)
  const [draft, setDraft] = React.useState<ConfigState>(DEFAULT_CONFIG)
  const [activeSec, setActiveSec] = React.useState("sec-01")
  const [copied, setCopied] = React.useState(false)
  const [toastMsg, setToastMsg] = React.useState<string | null>(null)
  const [purgeOpen, setPurgeOpen] = React.useState(false)
  const [isDark, setIsDark] = React.useState(true)

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  const modifiedCount = (Object.keys(DEFAULT_CONFIG) as Array<keyof ConfigState>).filter(
    (k) => draft[k] !== committed[k]
  ).length

  const handleApply = () => {
    setCommitted(draft)
    setToastMsg(
      `COMMITTED // PEAK ${draft.peakLimit} MBPS · THERMAL ${draft.thermalCap}°C · CIPHER ${draft.cipher.toUpperCase()}`
    )
  }

  const handleDiscard = () => {
    setDraft(committed)
    setToastMsg("DRAFT REVERTED TO LAST ATOMIC COMMIT")
  }

  const handlePurge = () => {
    setDraft(DEFAULT_CONFIG)
    setCommitted(DEFAULT_CONFIG)
    setPurgeOpen(false)
    setToastMsg("RING-0 BUFFER PURGED // FACTORY DEFAULTS RESTORED")
  }

  return (
    <div className="hh-hud-grid flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Top MFD Status Header */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-ctl uppercase">
        <div className="flex min-w-0 items-center gap-(--hh-gap-led)">
          <span className="hh-icon-chip">
            <Sliders className="size-3.5" />
          </span>
          <span className="font-hh-display text-hh-body font-bold tracking-[0.06em]">
            MFD <span className="text-(--hh-brand-text)">PARAMETER MATRIX</span>
          </span>
          <Badge variant="outline">NODE-01</Badge>
        </div>

        <div className="flex shrink-0 items-center gap-(--hh-gap-led)">
          <Button variant="outline" size="sm" onClick={toggleTheme} aria-label="Toggle color mode">
            {isDark ? <Sun className="size-3" /> : <Moon className="size-3" />}
            <span>{isDark ? "LIGHT" : "DARK"}</span>
          </Button>
          <Button size="sm" onClick={handleApply}>
            <Shield className="size-3" />
            <span>APPLY</span>
          </Button>
        </div>
      </header>

      {/* Mobile Horizontal [01]-[05] Index */}
      <nav
        aria-label="Calibration sections mobile"
        className="flex items-center overflow-x-auto border-b-(length:--hh-hair) border-border bg-card px-(--hh-pad-chip) font-hh-mono text-hh-label uppercase [scrollbar-width:none] lg:hidden"
      >
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setActiveSec(s.id)}
            className={
              activeSec === s.id
                ? "inline-flex h-(--hh-ctl) shrink-0 items-center gap-1.5 border-b-(length:--hh-rail) border-primary px-(--hh-pad-chip) font-bold text-(--hh-brand-text)"
                : "inline-flex h-(--hh-ctl) shrink-0 items-center gap-1.5 border-b-(length:--hh-rail) border-transparent px-(--hh-pad-chip) text-muted-foreground"
            }
          >
            <span>{s.code}</span>
            <span>{s.label}</span>
          </a>
        ))}
      </nav>

      {/* Main MFD Matrix Layout: Sticky Left [01]-[05] Index + Hairline Parameter Matrix */}
      <div className="mx-auto grid w-full max-w-[1280px] flex-1 gap-(--hh-gap-btn) p-(--hh-pad-chip) sm:p-(--hh-pad-tile) lg:grid-cols-[var(--hh-rail-w)_minmax(0,1fr)] lg:p-[28px]">
        {/* Sticky Left Index [01]–[05] */}
        <aside className="hidden lg:block">
          <div className="hh-brackets sticky top-[68px] border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
            <div className="border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-muted-foreground">
              // MFD INDEX // 05 BANKS
            </div>
            <nav aria-label="Calibration sections" className="divide-y divide-border font-hh-mono text-hh-ctl uppercase">
              {SECTIONS.map((s) => {
                const active = activeSec === s.id
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSec(s.id)}
                    className={
                      active
                        ? "hh-selected flex h-(--hh-ctl) items-center justify-between px-(--hh-pad-chip) font-bold"
                        : "flex h-(--hh-ctl) items-center justify-between px-(--hh-pad-chip) text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                    }
                  >
                    <span className="flex items-center gap-(--hh-gap-led)">
                      <span className={active ? "text-(--hh-brand-text)" : "text-faint"}>{s.code}</span>
                      <span>{s.label}</span>
                    </span>
                  </a>
                )
              })}
            </nav>
            <div className="border-t-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-mono text-hh-meta uppercase">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">DIRTY PARAMS</span>
                <span className={modifiedCount > 0 ? "font-bold text-(--hh-brand-text)" : "text-success"}>
                  {modifiedCount}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Hairline-Separated Parameter Matrix (NO Cards) */}
        <main className="min-w-0">
          <div className="hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card">
            {/* Matrix Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-surface-2 px-(--hh-pad-tile) py-(--hh-gap-chip) font-hh-mono text-hh-label uppercase">
              <span className="font-bold text-(--hh-brand-text)">
                SEC-NODE // 01 // ATOMIC CALIBRATION MATRIX
              </span>
              <span className="hh-bracket-label text-success">WRITE ENABLED</span>
            </div>

            <div className="border-b-(length:--hh-hair) border-border p-(--hh-pad-tile)">
              <Alert variant="warning">
                <AlertTitle>LIVE BUS CALIBRATION ARMED</AlertTitle>
                <AlertDescription>
                  Threshold adjustments apply atomically across RING-0 without dropping active carrier telemetry streams.
                </AlertDescription>
              </Alert>
            </div>

            {/* [01] NODE IDENTITY */}
            <section id="sec-01" className="scroll-mt-[72px] border-b-(length:--hh-frame) border-border">
              <div className="flex items-center justify-between border-b-(length:--hh-hair) border-border bg-surface-2/60 px-(--hh-pad-tile) py-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                <span className="text-(--hh-brand-text)">[01] // NODE IDENTITY &amp; BUS ROUTING</span>
                <span className="text-hh-micro text-muted-foreground">03 PARAMS</span>
              </div>

              <div className="divide-y divide-border">
                {/* Param Row 1 */}
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_110px] md:items-center">
                  <div className="min-w-0">
                    <label htmlFor="mfd-callsign" className="block font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      NODE CALLSIGN
                    </label>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Primary telemetry identifier broadcast across ring headers.
                    </p>
                  </div>
                  <Input
                    id="mfd-callsign"
                    value={draft.callsign}
                    onChange={(e) => setDraft((p) => ({ ...p, callsign: e.target.value }))}
                  />
                  <div className="truncate font-hh-mono text-hh-meta uppercase text-(--hh-brand-text) md:text-right">
                    {draft.callsign || "UNSET"}
                  </div>
                </div>

                {/* Param Row 2 */}
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_110px] md:items-center">
                  <div className="min-w-0">
                    <label htmlFor="mfd-cipher" className="block font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      TRANSPORT CIPHER
                    </label>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Hardware-accelerated encryption suite for bus packets.
                    </p>
                  </div>
                  <NativeSelect
                    id="mfd-cipher"
                    value={draft.cipher}
                    onChange={(e) => setDraft((p) => ({ ...p, cipher: e.target.value }))}
                  >
                    <NativeSelectOption value="aes256">AES-256-GCM // STRICT</NativeSelectOption>
                    <NativeSelectOption value="chacha">CHACHA20-POLY1305</NativeSelectOption>
                  </NativeSelect>
                  <div className="font-hh-mono text-hh-meta uppercase text-cyan md:text-right">
                    {draft.cipher === "aes256" ? "AES-256" : "CHACHA20"}
                  </div>
                </div>

                {/* Param Row 3 */}
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_110px] md:items-center">
                  <div className="min-w-0">
                    <label htmlFor="mfd-token" className="block font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      CLEARANCE KEY
                    </label>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Read-only signing token bound to LVL-4 operator sessions.
                    </p>
                  </div>
                  <div className="flex min-w-0 gap-(--hh-gap-led)">
                    <Input id="mfd-token" readOnly value="hh_live_9f4c2a_ring0_4820" />
                    <Button
                      variant="secondary"
                      size="icon"
                      aria-label="Copy clearance key"
                      onClick={() => {
                        setCopied(true)
                        setToastMsg("CLEARANCE KEY COPIED TO BUFFER")
                      }}
                    >
                      {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
                    </Button>
                  </div>
                  <div className="font-hh-mono text-hh-meta uppercase text-success md:text-right">
                    {copied ? "[COPIED]" : "LOCKED"}
                  </div>
                </div>
              </div>
            </section>

            {/* [02] TELEMETRY THRESHOLDS */}
            <section id="sec-02" className="scroll-mt-[72px] border-b-(length:--hh-frame) border-border">
              <div className="flex items-center justify-between border-b-(length:--hh-hair) border-border bg-surface-2/60 px-(--hh-pad-tile) py-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                <span className="text-(--hh-brand-text)">[02] // TELEMETRY THRESHOLDS &amp; LED GAIN</span>
                <span className="text-hh-micro text-muted-foreground">02 PARAMS</span>
              </div>

              <div className="divide-y divide-border">
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      PEAK BITRATE CEILING
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Trigger burst throttle when bus throughput crosses limit.
                    </p>
                  </div>
                  <Slider
                    aria-label="Peak bitrate ceiling"
                    min={3000}
                    max={8000}
                    step={100}
                    value={draft.peakLimit}
                    onValueChange={(v) => setDraft((p) => ({ ...p, peakLimit: Array.isArray(v) ? v[0] : v }))}
                  />
                  <div className="font-hh-mono text-hh-ctl font-bold text-(--hh-brand-text) tabular-nums md:text-right">
                    {draft.peakLimit} MBPS
                  </div>
                </div>

                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      DSP THERMAL CEILING
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Hardware fan ramp &amp; lane shedding temperature mark.
                    </p>
                  </div>
                  <Slider
                    aria-label="DSP thermal ceiling"
                    min={50}
                    max={95}
                    step={1}
                    value={draft.thermalCap}
                    onValueChange={(v) => setDraft((p) => ({ ...p, thermalCap: Array.isArray(v) ? v[0] : v }))}
                  />
                  <div className="font-hh-mono text-hh-ctl font-bold text-cyan tabular-nums md:text-right">
                    {draft.thermalCap}.0 °C
                  </div>
                </div>
              </div>
            </section>

            {/* [03] BUS PROTECTION */}
            <section id="sec-03" className="scroll-mt-[72px] border-b-(length:--hh-frame) border-border">
              <div className="flex items-center justify-between border-b-(length:--hh-hair) border-border bg-surface-2/60 px-(--hh-pad-tile) py-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                <span className="text-(--hh-brand-text)">[03] // BUS PROTECTION INTERLOCKS</span>
                <span className="text-hh-micro text-muted-foreground">02 PARAMS</span>
              </div>

              <div className="divide-y divide-border">
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_auto_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      STRICT CRC32 VERIFICATION
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Drop malformed frames before ring ingress.
                    </p>
                  </div>
                  <Switch
                    checked={draft.strictCrc}
                    onCheckedChange={(v) => setDraft((p) => ({ ...p, strictCrc: v }))}
                    aria-label="Strict CRC32 verification"
                  />
                  <div className="font-hh-mono text-hh-meta uppercase md:text-right">
                    <span className={draft.strictCrc ? "text-success" : "text-faint"}>
                      {draft.strictCrc ? "[ENABLED]" : "[BYPASS]"}
                    </span>
                  </div>
                </div>

                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_auto_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      AUTO-QUARANTINE ANOMALIES
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Isolate rogue IPs in under 5ms on checksum mismatch.
                    </p>
                  </div>
                  <Switch
                    checked={draft.autoQuarantine}
                    onCheckedChange={(v) => setDraft((p) => ({ ...p, autoQuarantine: v }))}
                    aria-label="Auto-quarantine anomalies"
                  />
                  <div className="font-hh-mono text-hh-meta uppercase md:text-right">
                    <span className={draft.autoQuarantine ? "text-success" : "text-faint"}>
                      {draft.autoQuarantine ? "[ARMED]" : "[MANUAL]"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* [04] INTERFACE OPTICS */}
            <section id="sec-04" className="scroll-mt-[72px] border-b-(length:--hh-frame) border-border">
              <div className="flex items-center justify-between border-b-(length:--hh-hair) border-border bg-surface-2/60 px-(--hh-pad-tile) py-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase">
                <span className="text-(--hh-brand-text)">[04] // INTERFACE OPTICS</span>
                <span className="text-hh-micro text-muted-foreground">02 PARAMS</span>
              </div>

              <div className="divide-y divide-border">
                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_auto_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      WIREFRAME COORDINATE GRID
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Render 24px technical telemetry backdrop on cockpit consoles.
                    </p>
                  </div>
                  <Switch
                    checked={draft.gridOverlay}
                    onCheckedChange={(v) => setDraft((p) => ({ ...p, gridOverlay: v }))}
                    aria-label="Wireframe coordinate grid"
                  />
                  <div className="font-hh-mono text-hh-meta uppercase md:text-right">
                    <span className={draft.gridOverlay ? "text-cyan" : "text-faint"}>
                      {draft.gridOverlay ? "[24PX ON]" : "[OFF]"}
                    </span>
                  </div>
                </div>

                <div className="grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-pad-tile) md:grid-cols-[minmax(0,1fr)_auto_110px] md:items-center">
                  <div className="min-w-0">
                    <div className="font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-foreground">
                      CRT SCANLINE RETICLE
                    </div>
                    <p className="mt-1 font-hh-sans text-hh-body text-muted-foreground">
                      Overlay subtle 1px scanlines across waveform and radar viewports.
                    </p>
                  </div>
                  <Switch
                    checked={draft.scanlines}
                    onCheckedChange={(v) => setDraft((p) => ({ ...p, scanlines: v }))}
                    aria-label="CRT scanline reticle"
                  />
                  <div className="font-hh-mono text-hh-meta uppercase md:text-right">
                    <span className={draft.scanlines ? "text-cyan" : "text-faint"}>
                      {draft.scanlines ? "[ACTIVE]" : "[OFF]"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Commit Bar: N PARAMS MODIFIED + Discard / Apply */}
            <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-chip) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar px-(--hh-pad-tile) py-(--hh-gap-chip)">
              <div className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-ctl font-bold uppercase">
                <span className={modifiedCount > 0 ? "hh-dot hh-ping text-primary" : "hh-dot text-success"} />
                <span className={modifiedCount > 0 ? "text-(--hh-brand-text)" : "text-muted-foreground"}>
                  {modifiedCount} PARAMS MODIFIED
                </span>
              </div>
              <div className="flex items-center gap-(--hh-gap-led)">
                <Button variant="outline" size="sm" onClick={handleDiscard} disabled={modifiedCount === 0}>
                  <RotateCcw className="size-3" />
                  DISCARD
                </Button>
                <Button size="sm" onClick={handleApply}>
                  <Shield className="size-3" />
                  APPLY CALIBRATION
                </Button>
              </div>
            </div>

            {/* [05] HAZARD ZONE WITH DIAGONAL WARNING STRIPES */}
            <section id="sec-05" className="scroll-mt-[72px]">
              {/* Diagonal Hazard Stripe Bar (token-only CSS gradient, zero hex/rgb) */}
              <div
                aria-hidden="true"
                className="h-[10px] w-full border-b-(length:--hh-hair) border-destructive"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, var(--destructive) 0 8px, transparent 8px 16px)",
                }}
              />
              <div className="grid gap-(--hh-gap-chip) bg-(--hh-danger-soft)/40 p-(--hh-pad-tile)">
                <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) font-hh-mono text-hh-label font-bold tracking-[0.06em] uppercase text-destructive">
                  <span className="flex items-center gap-(--hh-gap-led)">
                    <AlertTriangle className="size-3.5" />
                    <span>[05] // HAZARD ZONE — RING-0 BUFFER PURGE</span>
                  </span>
                  <Badge variant="destructive" dot>
                    DESTRUCTIVE
                  </Badge>
                </div>

                <Alert variant="destructive">
                  <AlertTitle>IRREVERSIBLE CALIBRATION RESET</AlertTitle>
                  <AlertDescription>
                    Purging the RING-0 buffer clears quarantined packet logs and resets all MFD parameters to factory baseline.
                  </AlertDescription>
                </Alert>

                <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-chip) border-t-(length:--hh-hair) border-destructive/40 pt-(--hh-gap-chip)">
                  <span className="font-hh-mono text-hh-meta uppercase text-muted-foreground">
                    REQUIRES LVL-4 CONFIRMATION DIALOG
                  </span>

                  <Dialog open={purgeOpen} onOpenChange={setPurgeOpen}>
                    <DialogTrigger
                      render={
                        <Button variant="destructive" size="sm">
                          PURGE RING-0 BUFFER
                        </Button>
                      }
                    />
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>CONFIRM // PURGE RING-0 BUFFER</DialogTitle>
                        <DialogDescription>
                          ALL ACTIVE CALIBRATION OFFSETS AND QUARANTINED PACKET RECORDS WILL BE WIPED.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose render={<Button variant="outline" size="sm">ABORT</Button>} />
                        <Button variant="destructive" size="sm" onClick={handlePurge}>
                          EXECUTE PURGE
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="h-[10px] w-full border-t-(length:--hh-hair) border-destructive"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, var(--destructive) 0 8px, transparent 8px 16px)",
                }}
              />
            </section>
          </div>

          {toastMsg && (
            <div className="mt-(--hh-gap-chip)">
              <ToastCard
                icon={<Check className="size-3.5 text-success" />}
                title="MFD STATUS // CONFIRMED"
                description={toastMsg}
                action="DISMISS"
                onAction={() => setToastMsg(null)}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
