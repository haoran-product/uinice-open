"use client"

import * as React from "react"
import { ArrowRight, Check, Layers, Sparkles } from "lucide-react"

import { Badge } from "@/components/riso/badge"
import { Button } from "@/components/riso/button"
import { Progress } from "@/components/riso/progress"
import { Segment, SegmentItem } from "@/components/riso/segment"

/* Risograph poster landing page:
 * Same 1180px print measure as dashboard, assistant & settings.
 * Bleeding 4-ink ribbon at top, folio line, running-head index, 3px head rules,
 * 180px overprinted .dr-poster headline over a .dr-sunburst field, .dr-stat-band,
 * ruled columns for the live drum specimen & spot-ink ledger, numbered .dr-step process,
 * edition run tickets, and bottom .dr-colophon. */

type DrumCombo = "car-blu" | "car-yel" | "tri-drum"

const DRUM_COMBOS: Record<
  DrumCombo,
  {
    code: string
    label: string
    angle: string
    edition: string
    carmine: number
    blue: number
    yellow: number
    stampText: string
    crestBg: string
    note: string
  }
> = {
  "car-blu": {
    code: "PASS 01 + 02",
    label: "FLUO CARMINE × FEDERAL BLUE",
    angle: "45° / 15° SCREEN",
    edition: "ED. 042 / 100",
    carmine: 64,
    blue: 52,
    yellow: 0,
    stampText: "DUAL-INK OVERPRINT",
    crestBg: "bg-primary text-primary-foreground shadow-[3px_3px_0_0_var(--dr-ink-blue)]",
    note: "Classic zine pair: carmine display ink locked against deep federal blue halftone shadows.",
  },
  "car-yel": {
    code: "PASS 01 + 03",
    label: "FLUO CARMINE × SUNFLOWER",
    angle: "45° / 75° SCREEN",
    edition: "ED. 019 / 050",
    carmine: 72,
    blue: 0,
    yellow: 58,
    stampText: "WARM SIGNAL PROOF",
    crestBg: "bg-(--dr-ink-yellow) text-foreground shadow-[3px_3px_0_0_var(--primary)]",
    note: "Overprinting sunflower under carmine yields rich vermilion midtones on 170gsm cotton stock.",
  },
  "tri-drum": {
    code: "PASS 01 + 02 + 03",
    label: "3-DRUM FULL REGISTRATION",
    angle: "45° / 15° / 75°",
    edition: "ED. 007 / 025",
    carmine: 58,
    blue: 44,
    yellow: 36,
    stampText: "MASTER ARCHIVAL RUN",
    crestBg: "bg-(--dr-ink-blue) text-(--dr-on-gold) shadow-[3px_3px_0_0_var(--primary)]",
    note: "Three soy-based spot drums passed sequentially with a 0.4mm tactile trap allowance.",
  },
}

const DRUM_INVENTORY = [
  { id: "DR-01", name: "Fluorescent Carmine", code: "DRUM 01", angle: "45°", dry: "18 MIN", swatch: "bg-primary" },
  { id: "DR-02", name: "Federal Blue", code: "DRUM 02", angle: "15°", dry: "22 MIN", swatch: "bg-(--dr-ink-blue)" },
  { id: "DR-03", name: "Sunflower Yellow", code: "DRUM 03", angle: "75°", dry: "14 MIN", swatch: "bg-(--dr-ink-yellow)" },
  { id: "DR-04", name: "Pine Spruce", code: "DRUM 04", angle: "30°", dry: "20 MIN", swatch: "bg-(--dr-spark)" },
]

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Separate spot plates",
    detail: "Split artwork into two or three soy-ink channels with 45° / 15° / 75° halftone angles.",
  },
  {
    num: "02",
    title: "Pull calibration proof",
    detail: "Run 170gsm uncoated cotton through RZ-1070 and dial registration drift under 0.4 mm.",
  },
  {
    num: "03",
    title: "Rack, trim & number",
    detail: "Air-dry sheets overnight on steel racks, square-cut to bleed, and stamp the edition folio.",
  },
]

const EDITIONS = [
  {
    tier: "ZINE RUN · 50",
    price: "$140",
    spec: "A3 · 2 SPOT DRUMS · 170GSM MUNKEN",
    items: ["Hand-numbered archival stamp", "2 proof pulls before full run", "48-hour pressroom turnaround"],
  },
  {
    tier: "GALLERY EDITION · 250",
    price: "$420",
    spec: "A3 · 3 SPOT DRUMS · 240GSM COTTON",
    items: ["Custom halftone angle separation", "Dedicated drying rack overnight", "Signed registration test sheet"],
    featured: true,
  },
]

const NAV_LINKS = [
  { href: "#specimen", label: "Specimen" },
  { href: "#drums", label: "Ink drums" },
  { href: "#process", label: "Process" },
  { href: "#editions", label: "Editions" },
]

export default function RisoLandingPage() {
  const [combo, setCombo] = React.useState<DrumCombo>("car-blu")
  const [selectedEdition, setSelectedEdition] = React.useState<string>("GALLERY EDITION · 250")
  const [proofCount, setProofCount] = React.useState(42)
  const active = DRUM_COMBOS[combo]

  return (
    <div className="dr-grain min-h-screen overflow-x-clip bg-background text-foreground">
      <div className="relative mx-auto max-w-[1180px] px-(--dr-page-margin) pb-[32px] pt-[32px]">
        <span className="dr-ribbon dr-ribbon-bleed left-(--dr-page-margin)" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>

        {/* Masthead folio + running-head nav */}
        <header id="top">
          <div className="dr-folio flex flex-wrap justify-between gap-[8px] text-muted-foreground">
            <span>Kiln &amp; Drum Press · Vol. 03</span>
            <span>170gsm cotton stock · soy spot inks</span>
          </div>
          <div className="mt-[12px] flex flex-wrap items-center justify-between gap-[14px] border-b-[3px] border-(--dr-rule) pb-[12px]">
            <a href="#top" className="dr-display text-[28px] tracking-[-0.015em] text-foreground">
              Kiln &amp; Drum
            </a>
            <nav aria-label="Primary" className="flex flex-wrap items-center gap-[18px]">
              {NAV_LINKS.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="dr-folio border-b-[3px] border-transparent pb-[2px] text-muted-foreground hover:border-primary hover:text-foreground"
                  aria-current={i === 0 ? "page" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button
              size="sm"
              onClick={() => {
                setProofCount((n) => n + 1)
                document.getElementById("editions")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Book press run
              <ArrowRight />
            </Button>
          </div>
        </header>

        {/* Poster Hero with sunburst, 180px overprint title, corner sticker, and stat band */}
        <section id="specimen" className="relative mt-[18px] border-b-[3px] border-(--dr-rule) pt-[12px] pb-[32px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="dr-sunburst absolute -top-[140px] -right-[140px] size-[560px] rounded-full opacity-90" />
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-[12px]">
            <span className="dr-kicker">Riso Press · 3-drum print system</span>
            <span className="dr-sticker mr-[6px]">3 Drums</span>
          </div>

          <h1 className="dr-poster relative mt-[14px] text-[68px] text-foreground sm:text-[110px] lg:text-[140px] xl:text-[180px]">
            <span className="block">Print loud.</span>
            <span className="block text-primary">Overprint.</span>
          </h1>

          <div className="relative mt-[18px] grid gap-[18px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="grid max-w-[660px] gap-[14px]">
              <p className="text-[18px] leading-[1.45] sm:text-[20px]">
                Cast directly from independent Risograph studios: uncoated archival cream stock, square-cut sheets,
                2px ink rules, and federal blue registration plates with zero digital blur.
              </p>
              <div className="flex flex-wrap items-center gap-[8px]">
                <Badge variant="destructive">03 spot drums</Badge>
                <Badge variant="warning">170gsm cotton</Badge>
                <Badge variant="success" dot>
                  Halftone screen
                </Badge>
                <Badge variant="ink">0px cut</Badge>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[10px]">
              <Button size="lg" onClick={() => setProofCount((n) => n + 1)}>
                Pull proof #{String(proofCount).padStart(3, "0")}
                <ArrowRight />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.getElementById("drums")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Layers />
                Inspect drums
              </Button>
            </div>
          </div>

          {/* Stat band across the hero base */}
          <div className="dr-stat-band relative mt-[32px] px-[18px] py-[10px]">
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-[10px]">
              <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[6px]">
                <span className="dr-num text-[26px] leading-none font-bold">170 GSM</span>
                <span className="dr-folio text-background/80">Uncoated cotton</span>
                <span className="dr-dot text-primary" aria-hidden="true" />
                <span className="dr-num text-[26px] leading-none font-bold text-primary">04 INKS</span>
                <span className="dr-folio text-background/80">Soy spot drums</span>
                <span className="dr-dot text-primary" aria-hidden="true" />
                <span className="dr-num text-[26px] leading-none font-bold">±0.4 MM</span>
                <span className="dr-folio text-background/80">Trap offset</span>
              </div>
              <span className="dr-chip">Proof #{String(proofCount).padStart(3, "0")}</span>
            </div>
          </div>
        </section>

        {/* Interactive Specimen & Drum Ledger in ruled columns */}
        <section id="drums" className="dr-columns mt-[32px] border-b-[3px] border-(--dr-rule) pb-[32px] lg:grid-cols-2">
          {/* Left column: live overprint specimen */}
          <div className="min-w-0 pb-[18px] lg:pr-[18px] lg:pb-0">
            <div className="flex flex-wrap items-end justify-between gap-[10px]">
              <div>
                <span className="dr-label text-muted-foreground">Specimen · {active.code}</span>
                <h2 className="dr-display mt-[4px] text-[40px]">Drum pass proof</h2>
              </div>
              <Segment
                size="sm"
                value={[combo]}
                onValueChange={(vals) => {
                  const next = vals[0] as DrumCombo | undefined
                  if (next) setCombo(next)
                }}
              >
                <SegmentItem value="car-blu">CAR + BLU</SegmentItem>
                <SegmentItem value="car-yel">CAR + YEL</SegmentItem>
                <SegmentItem value="tri-drum">3-DRUM</SegmentItem>
              </Segment>
            </div>

            <div className="dr-halftone mt-[18px] border-2 border-(--dr-rule) bg-card p-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-[14px] border-b-2 border-(--dr-rule) pb-[14px]">
                <div className="min-w-0">
                  <span className="dr-kicker">{active.stampText}</span>
                  <div className="dr-display dr-ghost mt-[6px] text-[36px]">
                    Moment <span className="text-primary">Edition #{proofCount}</span>
                  </div>
                  <div className="dr-folio mt-[4px] text-muted-foreground">
                    {active.angle} · {active.edition}
                  </div>
                </div>
                <div
                  className={`grid size-[72px] shrink-0 place-items-center border-2 border-(--dr-rule) font-dr-display text-[32px] font-bold ${active.crestBg}`}
                >
                  RP
                </div>
              </div>

              <div className="mt-[14px] grid gap-[10px]">
                <div className="flex flex-wrap items-center justify-between gap-[8px]">
                  <span className="dr-label">{active.label}</span>
                  <Badge variant="ink">Registered</Badge>
                </div>
                <Progress value={active.carmine} label="Drum 01 · Fluo Carmine" valueLabel={`${active.carmine}%`} />
                <Progress value={active.blue} label="Drum 02 · Federal Blue" valueLabel={`${active.blue}%`} />
                <Progress value={active.yellow} label="Drum 03 · Sunflower" valueLabel={`${active.yellow}%`} />
                <p className="border-t border-foreground/40 pt-[10px] text-[14px] leading-[1.5] text-muted-foreground">
                  {active.note}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: calibrated spot ink matrix */}
          <div className="min-w-0 pt-[18px] lg:pt-0 lg:pl-[18px]">
            <div className="flex flex-wrap items-end justify-between gap-[10px]">
              <div>
                <span className="dr-label text-muted-foreground">Ink room · 4 loaded drums</span>
                <h2 className="dr-display mt-[4px] text-[40px]">Spot ink matrix</h2>
              </div>
              <span className="dr-folio text-muted-foreground">Soy pigment</span>
            </div>

            <ul className="mt-[18px] border-t-2 border-(--dr-rule)">
              {DRUM_INVENTORY.map((drum) => (
                <li
                  key={drum.id}
                  className="flex items-center gap-[12px] border-b border-foreground/40 py-[12px]"
                >
                  <span
                    className={`size-[30px] shrink-0 rounded-[4px] border-2 border-(--dr-rule) ${drum.swatch}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-[8px]">
                      <span className="dr-label text-muted-foreground">{drum.id}</span>
                      <span className="dr-display text-[20px]">{drum.name}</span>
                    </div>
                    <span className="dr-folio text-muted-foreground">
                      {drum.code} · Screen {drum.angle}
                    </span>
                  </div>
                  <Badge variant="outline">{drum.dry}</Badge>
                </li>
              ))}
            </ul>

            <p className="dr-lead-rule dr-folio mt-[14px] text-muted-foreground">
              Zero soft blur · 2px blue plate offset
            </p>
          </div>
        </section>

        {/* Numbered press steps */}
        <section id="process" className="mt-[32px] border-b-[3px] border-(--dr-rule) pb-[32px]">
          <div className="flex flex-wrap items-end justify-between gap-[10px]">
            <div>
              <span className="dr-kicker">How a run goes to press</span>
              <h2 className="dr-display mt-[6px] text-[40px]">Three passes</h2>
            </div>
            <span className="dr-folio text-muted-foreground">RZ-1070 duplex workflow</span>
          </div>

          <ol className="dr-columns mt-[18px] md:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => (
              <li
                key={step.num}
                className={
                  i === 0
                    ? "grid content-start gap-[10px] pb-[18px] md:pr-[18px] md:pb-0"
                    : i === PROCESS_STEPS.length - 1
                      ? "grid content-start gap-[10px] pt-[18px] md:pt-0 md:pl-[18px]"
                      : "grid content-start gap-[10px] py-[18px] md:px-[18px] md:py-0"
                }
              >
                <span className="dr-step size-[44px] text-[18px]">{step.num}</span>
                <h3 className="dr-display text-[28px]">{step.title}</h3>
                <p className="text-[14px] leading-[1.5] text-muted-foreground">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Edition run tickets */}
        <section id="editions" className="mt-[32px]">
          <div className="flex flex-wrap items-end justify-between gap-[10px]">
            <div>
              <span className="dr-kicker">Edition tickets</span>
              <h2 className="dr-display mt-[6px] text-[40px]">Pull a studio run</h2>
            </div>
            <span className="dr-folio text-muted-foreground">Selected · {selectedEdition}</span>
          </div>

          <div className="dr-columns mt-[18px] border-t-2 border-(--dr-rule) pt-[18px] md:grid-cols-2">
            {EDITIONS.map((ed, i) => {
              const isSelected = selectedEdition === ed.tier
              return (
                <article
                  key={ed.tier}
                  className={`flex flex-col gap-[14px] ${i === 0 ? "pb-[18px] md:pr-[18px] md:pb-0" : "pt-[18px] md:pt-0 md:pl-[18px]"}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-[10px]">
                    <Badge variant={ed.featured ? "destructive" : "ink"}>{ed.tier}</Badge>
                    <span className="dr-display dr-ghost text-[40px]">{ed.price}</span>
                  </div>
                  <h3 className="dr-display text-[28px]">{ed.spec}</h3>
                  <ul className="grid gap-[8px] border-t border-foreground/40 pt-[12px]">
                    {ed.items.map((item) => (
                      <li key={item} className="flex items-center gap-[8px] text-[14px] leading-[1.5]">
                        <Check className="size-[14px] shrink-0 text-primary" strokeWidth={2.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-[10px] border-t border-foreground/40 pt-[12px]">
                    <span className="dr-folio text-muted-foreground">
                      {isSelected ? "Selected ticket" : "Ready for press"}
                    </span>
                    <Button
                      size="sm"
                      variant={isSelected ? "default" : "secondary"}
                      onClick={() => setSelectedEdition(ed.tier)}
                    >
                      <Sparkles />
                      {isSelected ? "Ticket locked" : "Select run"}
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <footer className="dr-colophon mt-[32px] border-t-2 border-(--dr-rule) pt-[10px] text-muted-foreground">
          <span>Kiln &amp; Drum Press</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>Printed in 3 drums · 0px cut</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>press@kilndrum.studio</span>
        </footer>
      </div>
    </div>
  )
}
