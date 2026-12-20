"use client"

import * as React from "react"
import { Download, Plus, Search } from "lucide-react"

import { Badge } from "@/components/riso/badge"
import { Button } from "@/components/riso/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/riso/data-table"
import { Input, InputGroup } from "@/components/riso/input"
import { Kpi } from "@/components/riso/kpi"
import { Progress } from "@/components/riso/progress"
import { Segment, SegmentItem } from "@/components/riso/segment"
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/riso/sheet"
import { Timeline, TimelineItem } from "@/components/riso/timeline"

/* Broadsheet back office: a printed front page, not a sidebar + card grid.
 * Masthead with folio line and running-head section index, a stat band of four figures set in ruled columns,
 * then two columns: the edition ledger (8/12) and a rail of press notes (4/12), closed by a colophon. */

type RunStatus = "On press" | "Drying" | "Proofed" | "Archived"

type PrintRun = {
  id: string
  edition: string
  studio: string
  drums: [string, string]
  drumLabels: string
  sheets: string
  paper: string
  cost: string
  status: RunStatus
  tolerance: string
}

const PRINT_RUNS: PrintRun[] = [
  {
    id: "#RP-0418",
    edition: "Autumn Zine Vol. 14",
    studio: "Maren Studio",
    drums: ["bg-primary", "bg-(--dr-ink-blue)"],
    drumLabels: "CAR + BLU",
    sheets: "350 × A3",
    paper: "170gsm Cotton",
    cost: "$420.00",
    status: "On press",
    tolerance: "±0.3mm",
  },
  {
    id: "#RP-0417",
    edition: "Matchday Moment Cards",
    studio: "Riso Press Studio",
    drums: ["bg-primary", "bg-(--dr-ink-yellow)"],
    drumLabels: "CAR + YEL",
    sheets: "500 × A4",
    paper: "240gsm Archival",
    cost: "$580.00",
    status: "Drying",
    tolerance: "±0.4mm",
  },
  {
    id: "#RP-0416",
    edition: "Botanical Field Notes",
    studio: "Kuroda Editions",
    drums: ["bg-(--dr-spark)", "bg-(--dr-ink-yellow)"],
    drumLabels: "PIN + YEL",
    sheets: "200 × A3",
    paper: "150gsm Munken",
    cost: "$295.00",
    status: "Proofed",
    tolerance: "±0.2mm",
  },
  {
    id: "#RP-0415",
    edition: "Vinyl Obi Strip Set",
    studio: "Mono Signal Club",
    drums: ["bg-(--dr-ink-blue)", "bg-primary"],
    drumLabels: "BLU + CAR",
    sheets: "400 × B4",
    paper: "170gsm Cream",
    cost: "$460.00",
    status: "Proofed",
    tolerance: "±0.3mm",
  },
  {
    id: "#RP-0414",
    edition: "Gallery Opening Poster",
    studio: "Atelier Nord",
    drums: ["bg-foreground", "bg-primary"],
    drumLabels: "BLK + CAR",
    sheets: "150 × A3",
    paper: "200gsm Cotton",
    cost: "$240.00",
    status: "Archived",
    tolerance: "±0.5mm",
  },
]

const SECTIONS = [
  { href: "/queue", label: "Press queue", count: "05" },
  { href: "/drums", label: "Ink drums", count: "04" },
  { href: "/separations", label: "Separations" },
  { href: "/racks", label: "Drying racks", count: "06" },
  { href: "/ledger", label: "Paper ledger" },
  { href: "/calibration", label: "Calibration" },
]

function statusVariant(status: RunStatus): "destructive" | "warning" | "success" | "outline" {
  if (status === "On press") return "destructive"
  if (status === "Drying") return "warning"
  if (status === "Proofed") return "success"
  return "outline"
}

export default function RisoDashboardPage() {
  const [filter, setFilter] = React.useState<string>("all")
  const [query, setQuery] = React.useState("")
  const [activeRun, setActiveRun] = React.useState<PrintRun | null>(null)

  const visible = PRINT_RUNS.filter((r) => {
    const matchStatus = filter === "all" || r.status.toLowerCase() === filter
    const q = query.trim().toLowerCase()
    const matchQuery =
      !q || r.id.toLowerCase().includes(q) || r.edition.toLowerCase().includes(q) || r.studio.toLowerCase().includes(q)
    return matchStatus && matchQuery
  })

  return (
    <div className="dr-grain min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-[1180px] px-(--dr-page-margin) pb-[32px] pt-[32px]">
        <span className="dr-ribbon dr-ribbon-bleed absolute top-0 left-(--dr-page-margin)" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>

        {/* Masthead: folio line, nameplate, tools */}
        <header>
          <div className="dr-folio flex flex-wrap justify-between gap-[8px] text-muted-foreground">
            <span>Kiln &amp; Drum · Floor 02</span>
            <span>RZ-1070 duplex · Sat 28 Nov</span>
          </div>
          <div className="mt-[14px] flex flex-wrap items-end justify-between gap-[18px] border-b-[3px] border-(--dr-rule) pb-[14px]">
            <div>
              <span className="dr-kicker">Today on the floor</span>
              <h1 className="dr-display dr-ghost mt-[6px] text-[56px]">Press queue</h1>
            </div>
            <div className="flex w-full flex-wrap items-end gap-[10px] sm:w-auto">
              <InputGroup className="w-full sm:w-[240px]">
                <Search />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Edition, studio or job"
                  aria-label="Filter print runs"
                />
              </InputGroup>
              <Button variant="secondary" size="sm">
                <Download />
                Proof log
              </Button>
              <Button size="sm">
                <Plus />
                New run
              </Button>
            </div>
          </div>

          {/* Running head: section index instead of a sidebar */}
          <nav aria-label="Sections" className="-mx-(--dr-page-margin) overflow-x-auto px-(--dr-page-margin)">
            <ul className="flex min-w-max items-center gap-[18px] border-b border-(--dr-rule)/40 py-[10px]">
              {SECTIONS.map((s, i) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    aria-current={i === 0 ? "page" : undefined}
                    className="dr-folio inline-flex items-center gap-[6px] border-b-[3px] border-transparent pb-[2px] text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground"
                  >
                    {s.label}
                    {s.count && <span className="dr-chip">{s.count}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Stat band: four figures in ruled columns */}
        <section aria-label="This week" className="dr-columns mt-[18px] border-b-2 border-(--dr-rule) md:grid-cols-4">
          <Kpi tone="gold" label="Weekly sheets pulled" value="18,420" delta="+26% vs last edition" trend="up" />
          <Kpi label="Active spot drums" value="03 / 04" delta="CAR · BLU · YEL loaded" trend="neutral" />
          <Kpi label="Drying rack slots" value="06 open" delta="Avg dry 18 min" trend="up" />
          <Kpi label="Registration drift" value="0.32 mm" delta="−0.08 mm calibrated" trend="up" />
        </section>

        {/* Two columns: ledger + press notes rail */}
        <div className="dr-columns mt-[32px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <section aria-labelledby="ledger-title" className="min-w-0 pb-[18px] lg:pr-[18px]">
            <div className="flex flex-wrap items-end justify-between gap-[10px]">
              <div>
                <span className="dr-label text-muted-foreground">Section A · {visible.length} jobs</span>
                <h2 id="ledger-title" className="dr-display mt-[4px] text-[40px]">
                  Edition ledger
                </h2>
              </div>
              <Segment size="sm" value={[filter]} onValueChange={(vals) => setFilter(vals[0] ?? "all")}>
                <SegmentItem value="all">All {PRINT_RUNS.length}</SegmentItem>
                <SegmentItem value="on press">On press</SegmentItem>
                <SegmentItem value="drying">Drying</SegmentItem>
                <SegmentItem value="proofed">Proofed</SegmentItem>
              </Segment>
            </div>

            <div className="mt-[14px] overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead mono>Job</TableHead>
                    <TableHead>Edition / studio</TableHead>
                    <TableHead>Drums</TableHead>
                    <TableHead mono>Volume</TableHead>
                    <TableHead numeric>Quote</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((run) => (
                    <TableRow key={run.id} onClick={() => setActiveRun(run)} className="cursor-pointer">
                      <TableCell mono className="font-bold text-(--dr-brand-text)">
                        {run.id}
                      </TableCell>
                      <TableCell>
                        <div className="font-semibold">{run.edition}</div>
                        <div className="dr-label mt-[2px] text-muted-foreground">
                          {run.studio} · {run.paper}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-[6px]">
                          <span className="inline-flex">
                            <span className={`size-[10px] rounded-full ${run.drums[0]}`} />
                            <span className={`-ml-[3px] size-[10px] rounded-full mix-blend-multiply ${run.drums[1]}`} />
                          </span>
                          <span className="dr-label">{run.drumLabels}</span>
                        </span>
                      </TableCell>
                      <TableCell mono>{run.sheets}</TableCell>
                      <TableCell numeric className="font-bold">
                        {run.cost}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant(run.status)} dot>
                          {run.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {visible.length === 0 && (
                <p className="dr-folio py-[18px] text-muted-foreground">No run matches “{query}”.</p>
              )}
            </div>
          </section>

          <aside aria-label="Press notes" className="grid content-start gap-[18px] pt-[18px] lg:pt-0 lg:pl-[18px]">
            <div>
              <span className="dr-label text-muted-foreground">Section B</span>
              <h2 className="dr-display mt-[4px] text-[40px]">Drum tanks</h2>
              <div className="mt-[10px] grid gap-[10px]">
                <Progress value={84} label="Carmine" valueLabel="84%" />
                <Progress value={62} label="Federal blue" valueLabel="62%" />
                <Progress value={41} label="Mustard" valueLabel="41%" />
              </div>
            </div>
            <div className="dr-broken-rule" aria-hidden="true" />
            <div>
              <span className="dr-kicker">Stop press</span>
              <p className="mt-[8px] text-[14px] leading-[1.5]">
                Drum 02 runs warm after lunch. Pull a test sheet before every blue pass and log drift above 0.4 mm.
              </p>
              <span className="dr-lead-rule dr-folio mt-[10px] text-muted-foreground">Floor lead · S. Takahashi</span>
            </div>
          </aside>
        </div>

        <footer className="dr-colophon mt-[32px] border-t-2 border-(--dr-rule) pt-[10px] text-muted-foreground">
          <span>Kiln &amp; Drum Press</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>Printed in 3 drums</span>
          <span className="dr-dot" aria-hidden="true" />
          <span>press@kilndrum.studio</span>
        </footer>
      </div>

      {/* Proof slip: slides in from the right edge */}
      <Sheet open={!!activeRun} onOpenChange={(o) => !o && setActiveRun(null)}>
        <SheetContent side="right">
          {activeRun && (
            <>
              <SheetHeader>
                <span className="dr-kicker">{activeRun.id} · proof slip</span>
                <SheetTitle>{activeRun.edition}</SheetTitle>
                <SheetDescription>
                  {activeRun.studio} · {activeRun.paper}
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <dl className="dr-columns grid-cols-2 border-y-2 border-(--dr-rule)">
                  <div className="py-[8px] pr-[12px]">
                    <dt className="dr-label text-muted-foreground">Drums</dt>
                    <dd className="dr-num mt-[2px] text-[14px] font-bold">{activeRun.drumLabels}</dd>
                  </div>
                  <div className="py-[8px] pl-[12px]">
                    <dt className="dr-label text-muted-foreground">Tolerance</dt>
                    <dd className="dr-num mt-[2px] text-[14px] font-bold text-(--dr-ink-blue)">{activeRun.tolerance}</dd>
                  </div>
                </dl>
                <Timeline className="mt-[14px]">
                  <TimelineItem active title="Stencil master burned" meta="09:14 · 600 dpi thermal screen" />
                  <TimelineItem active title="Drum 01 pass locked" meta="09:42 · carmine 62% coverage" />
                  <TimelineItem title="Drum 02 overprint + drying" meta="Queued · rack slot B-04" />
                </Timeline>
              </SheetBody>
              <SheetFooter>
                <SheetClose render={<Button variant="outline" size="sm" />}>Close</SheetClose>
                <Button size="sm" onClick={() => setActiveRun(null)}>
                  Approve proof
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
