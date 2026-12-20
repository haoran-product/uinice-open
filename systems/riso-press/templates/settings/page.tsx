"use client"

import * as React from "react"
import { Check, Printer, RotateCcw, Stamp } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/riso/alert"
import { Badge } from "@/components/riso/badge"
import { Button } from "@/components/riso/button"
import { FieldHelp, Input, Label, Textarea } from "@/components/riso/input"
import { RadioCardItem, RadioCards } from "@/components/riso/radio-cards"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/riso/select"
import { Slider } from "@/components/riso/slider"
import { Switch } from "@/components/riso/switch"

/* Printed pressroom order form: no Card grid, no Tabs boxes.
 * Same 1180px print measure as dashboard & assistant, bleeding 4-ink ribbon at the top,
 * folio row, 3px head rules, numbered step discs (.dr-step) in the left gutter,
 * form-line fields (.dr-line-field / Input) on the right, and a colophon footer. */

const PRESS_MODELS = [
  { value: "rz1070", label: "RISO RZ-1070 · Dual-Drum" },
  { value: "mz1090", label: "RISO MZ-1090 · Two-Color Single Pass" },
  { value: "sf9450", label: "RISO SF-9450 · High-Speed Archival" },
]

export default function RisoSettingsPage() {
  const [studioName, setStudioName] = React.useState("Kiln & Drum Press")
  const [pressModel, setPressModel] = React.useState("rz1070")
  const [colophon, setColophon] = React.useState("Printed with soy-based spot inks on uncoated 170gsm cotton paper.")
  const [stock, setStock] = React.useState("170gsm")
  const [driftMm, setDriftMm] = React.useState(0.4)
  const [autoKnockout, setAutoKnockout] = React.useState(true)
  const [cropMarks, setCropMarks] = React.useState(true)
  const [notice, setNotice] = React.useState<{ title: string; body: string } | null>(null)

  const pressLabel = PRESS_MODELS.find((m) => m.value === pressModel)?.label ?? PRESS_MODELS[0].label

  const handleSave = () => {
    setNotice({
      title: "Calibration sheet locked",
      body: `${studioName} · ${pressLabel} · ${stock.toUpperCase()} stock · ±${driftMm.toFixed(1)}mm registration tolerance.`,
    })
  }

  const handleTestTarget = () => {
    setNotice({
      title: "Test target queued",
      body: `4-drum calibration sheet sent to ${pressLabel} (${cropMarks ? "with crop marks" : "trimless"}).`,
    })
  }

  const handleReset = () => {
    setStudioName("Kiln & Drum Press")
    setPressModel("rz1070")
    setColophon("Printed with soy-based spot inks on uncoated 170gsm cotton paper.")
    setNotice(null)
  }

  return (
    <div className="dr-grain min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-[1180px] px-(--dr-page-margin) pb-[32px] pt-[32px]">
        <span className="dr-ribbon dr-ribbon-bleed left-(--dr-page-margin)" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>

        {/* Masthead: folio line, title, status and primary lock action */}
        <header>
          <div className="dr-folio flex flex-wrap justify-between gap-[8px] text-muted-foreground">
            <span>Kiln &amp; Drum · Order Form KD-04</span>
            <span>Workshop spec · Rev 04</span>
          </div>
          <div className="mt-[14px] flex flex-wrap items-end justify-between gap-[18px] border-b-[3px] border-(--dr-rule) pb-[14px]">
            <div>
              <span className="dr-kicker">Pressroom calibration</span>
              <h1 className="dr-display dr-ghost mt-[6px] text-[44px] sm:text-[56px]">Print order spec</h1>
            </div>
            <div className="flex flex-wrap items-center gap-[10px]">
              <Badge variant="success" dot>
                Drums aligned
              </Badge>
              <Button variant="secondary" size="sm" onClick={handleTestTarget}>
                <Printer />
                Test target
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Stamp />
                Lock calibration
              </Button>
            </div>
          </div>
        </header>

        {notice && (
          <div className="mt-[18px]">
            <Alert variant="success">
              <Check />
              <AlertTitle>{notice.title}</AlertTitle>
              <AlertDescription>{notice.body}</AlertDescription>
            </Alert>
          </div>
        )}

        {/* Order form sections: 01 / 02 / 03 discs in the left gutter, ruled form lines on the right */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}
          className="mt-[32px] grid gap-[32px]"
        >
          {/* Section 01: Imprint & duplicator */}
          <section aria-labelledby="sec-imprint" className="grid gap-[18px] border-t-[3px] border-(--dr-rule) pt-[18px] md:grid-cols-[260px_minmax(0,1fr)] md:gap-[32px]">
            <div className="flex items-start gap-[14px]">
              <span className="dr-step size-[44px] text-[18px]" aria-hidden="true">
                01
              </span>
              <div className="min-w-0">
                <span className="dr-label text-muted-foreground">Section 01</span>
                <h2 id="sec-imprint" className="dr-display mt-[4px] text-[36px] md:text-[40px]">
                  Studio imprint
                </h2>
                <p className="dr-folio mt-[6px] text-muted-foreground">
                  Printed in 9pt mono on the back margin of each run.
                </p>
              </div>
            </div>

            <div className="grid min-w-0 gap-[18px]">
              <div className="grid gap-[18px] sm:grid-cols-2">
                <div className="min-w-0">
                  <Label htmlFor="studio-name">Pressroom imprint</Label>
                  <Input
                    id="studio-name"
                    value={studioName}
                    onChange={(e) => setStudioName(e.target.value)}
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="press-model">Primary duplicator</Label>
                  <Select items={PRESS_MODELS} value={pressModel} onValueChange={(v) => v && setPressModel(String(v))}>
                    <SelectTrigger id="press-model">
                      <SelectValue placeholder="Choose press" />
                    </SelectTrigger>
                    <SelectContent>
                      {PRESS_MODELS.map((m) => (
                        <SelectItem key={m.value} value={m.value}>
                          {m.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="min-w-0">
                <Label htmlFor="colophon">Default colophon note</Label>
                <Textarea
                  id="colophon"
                  value={colophon}
                  onChange={(e) => setColophon(e.target.value)}
                />
                <FieldHelp>Appended to every proof slip and numbered edition certificate.</FieldHelp>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-foreground/40 pt-[12px]">
                <span className="dr-folio text-muted-foreground">Imprint code · KD-2026-RISO</span>
                <Button type="button" variant="outline" size="sm" onClick={handleReset}>
                  <RotateCcw />
                  Reset default
                </Button>
              </div>
            </div>
          </section>

          {/* Section 02: Paper stock & registration */}
          <section aria-labelledby="sec-stock" className="grid gap-[18px] border-t-[3px] border-(--dr-rule) pt-[18px] md:grid-cols-[260px_minmax(0,1fr)] md:gap-[32px]">
            <div className="flex items-start gap-[14px]">
              <span className="dr-step size-[44px] text-[18px]" aria-hidden="true">
                02
              </span>
              <div className="min-w-0">
                <span className="dr-label text-muted-foreground">Section 02</span>
                <h2 id="sec-stock" className="dr-display mt-[4px] text-[36px] md:text-[40px]">
                  Stock &amp; drift
                </h2>
                <p className="dr-folio mt-[6px] text-muted-foreground">
                  Uncoated cotton weight and drum trap allowance.
                </p>
              </div>
            </div>

            <div className="grid min-w-0 gap-[18px]">
              <RadioCards value={stock} onValueChange={(v) => setStock(String(v))}>
                <RadioCardItem
                  value="120gsm"
                  meta="$0.18"
                  description="Per sheet · crisp zine & broadsheet stock · dries in 12 min"
                >
                  120gsm Munken Lynx
                </RadioCardItem>
                <RadioCardItem
                  value="170gsm"
                  meta="$0.32"
                  description="Per sheet · warm cream archival stock · standard for 2–3 drums"
                >
                  170gsm Uncoated Cotton
                </RadioCardItem>
                <RadioCardItem
                  value="240gsm"
                  meta="$0.54"
                  description="Per sheet · heavy collector board · holds halftone solids"
                >
                  240gsm Archival Board
                </RadioCardItem>
              </RadioCards>

              <div className="border-t border-foreground/40 pt-[14px]">
                <Slider
                  label="Registration offset tolerance (mm)"
                  showValue
                  min={0}
                  max={1.2}
                  step={0.1}
                  value={driftMm}
                  onValueChange={(v) => setDriftMm(Array.isArray(v) ? v[0] : v)}
                />
                <p className="dr-lead-rule dr-folio mt-[10px] text-muted-foreground">
                  Target ≤ 0.4 mm on 2-drum runs
                </p>
              </div>
            </div>
          </section>

          {/* Section 03: Pre-flight & proof delivery */}
          <section aria-labelledby="sec-proofs" className="grid gap-[18px] border-t-[3px] border-(--dr-rule) pt-[18px] md:grid-cols-[260px_minmax(0,1fr)] md:gap-[32px]">
            <div className="flex items-start gap-[14px]">
              <span className="dr-step size-[44px] text-[18px]" aria-hidden="true">
                03
              </span>
              <div className="min-w-0">
                <span className="dr-label text-muted-foreground">Section 03</span>
                <h2 id="sec-proofs" className="dr-display mt-[4px] text-[36px] md:text-[40px]">
                  Proof checks
                </h2>
                <p className="dr-folio mt-[6px] text-muted-foreground">
                  Applied when a separation PDF enters the press queue.
                </p>
              </div>
            </div>

            <div className="grid min-w-0">
              <label className="flex cursor-pointer items-center justify-between gap-[18px] border-b border-foreground/40 pb-[14px]">
                <div className="min-w-0">
                  <div className="font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase">
                    Auto-knockout small display type
                  </div>
                  <div className="mt-[4px] text-[14px] leading-[1.5] text-muted-foreground">
                    Keep secondary drums clear of 10pt Spline Sans Mono kickers.
                  </div>
                </div>
                <Switch checked={autoKnockout} onCheckedChange={setAutoKnockout} />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-[18px] border-b border-foreground/40 py-[14px]">
                <div className="min-w-0">
                  <div className="font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase">
                    Print 4-ink registration &amp; crop marks
                  </div>
                  <div className="mt-[4px] text-[14px] leading-[1.5] text-muted-foreground">
                    Stamp four calibration bars and trim marks on every proof pull.
                  </div>
                </div>
                <Switch checked={cropMarks} onCheckedChange={setCropMarks} />
              </label>

              <div className="dr-stat-band mt-[18px]">
                <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-[8px]">
                  <span className="font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase">
                    Summary · {stock.toUpperCase()} · ±{driftMm.toFixed(1)}mm · {autoKnockout ? "Knockout on" : "Overprint all"}
                  </span>
                  <span className="dr-chip">{cropMarks ? "Marks on" : "Trimless"}</span>
                </div>
              </div>
            </div>
          </section>
        </form>

        <footer className="dr-colophon mt-[32px] border-t-2 border-(--dr-rule) pt-[10px] text-muted-foreground">
          <span>Kiln &amp; Drum Press</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>Order Form KD-04</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>press@kilndrum.studio</span>
        </footer>
      </div>
    </div>
  )
}
