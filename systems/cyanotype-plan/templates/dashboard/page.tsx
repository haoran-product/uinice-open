"use client"

/**
 * Dashboard template · Cyanotype Plan
 * Architectural & structural blueprint review workbench: 28px Prussian coordinate grid (.hb-grid),
 * flat 244px drawing sidebar rail, and a flat 6px .hb-board sheet workspace with a 28px .hb-chrome
 * title block, restrained datum KPI plates, monochrome cyanotype telemetry charts, five-tier flat
 * action controls, and a 1px-ruled drawing revision register.
 *
 * Uses: Sidebar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend,
 * Table, Badge, Avatar, Dialog, Input, FieldHelp, NativeSelect.
 */

import * as React from "react"
import {
  Compass,
  Download,
  FileDiff,
  FolderKanban,
  Layers,
  MessageSquare,
  Plus,
  Ruler,
  Search,
  Settings,
  Trash2,
} from "lucide-react"

import { AreaChart } from "@/components/cyanotype/area-chart"
import { Avatar, AvatarFallback } from "@/components/cyanotype/avatar"
import { Badge } from "@/components/cyanotype/badge"
import { Button } from "@/components/cyanotype/button"
import { Card } from "@/components/cyanotype/card"
import { ChartLegend, DonutChart, donutSegments } from "@/components/cyanotype/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cyanotype/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/cyanotype/input"
import { Kbd } from "@/components/cyanotype/kbd"
import { Kpi } from "@/components/cyanotype/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/cyanotype/native-select"
import { Segment, SegmentItem } from "@/components/cyanotype/segment"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/cyanotype/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/cyanotype/data-table"

/* ---------- architectural studio data ---------- */

type Range = "week" | "month" | "phase"
type SheetStatus = "issued" | "review" | "hold"
type Filter = "all" | Exclude<SheetStatus, "issued">

const revisions: Record<Range, { labels: string[]; data: number[] }> = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [14, 19, 17, 26, 24, 11, 8],
  },
  month: {
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"],
    data: [42, 54, 49, 68, 63, 79, 74, 92],
  },
  phase: {
    labels: ["SD-1", "SD-2", "DD-1", "DD-2", "DD-3", "CD-1", "CD-2", "CD-3", "Permit", "IFC"],
    data: [18, 29, 44, 58, 72, 86, 94, 108, 121, 136],
  },
}

const disciplines = [
  { label: "Structural", value: 48 },
  { label: "Architectural", value: 39 },
  { label: "Facade", value: 22 },
  { label: "MEP", value: 19 },
  { label: "Civil Datum", value: 8 },
]

type DrawingSheet = {
  code: string
  title: string
  reviewer: string
  rev: string
  scale: string
  tolerance: string
  status: SheetStatus
}

const seedSheets: DrawingSheet[] = [
  { code: "A-204", title: "Level 06 Core & Slab Plan", reviewer: "Hannah Lindholm", rev: "Rev 04", scale: "1:50", tolerance: "±1.5mm", status: "issued" },
  { code: "S-112", title: "Transfer Beam Elevation +18.40m", reviewer: "Kenji Sato", rev: "Rev 03", scale: "1:20", tolerance: "±1.0mm", status: "review" },
  { code: "F-052", title: "Curtain Wall Mullion Detail", reviewer: "Claire Moreau", rev: "Rev 02", scale: "1:10", tolerance: "±0.8mm", status: "hold" },
  { code: "M-308", title: "Chilled Beam Plenum Routing", reviewer: "Mateo Alvarez", rev: "Rev 04", scale: "1:50", tolerance: "±2.5mm", status: "issued" },
  { code: "S-118", title: "Shear Wall Rebar Schedule", reviewer: "Kenji Sato", rev: "Rev 05", scale: "1:25", tolerance: "±1.5mm", status: "issued" },
  { code: "A-209", title: "North Stair Pressurization", reviewer: "Nadia Petrov", rev: "Rev 02", scale: "1:50", tolerance: "±2.0mm", status: "review" },
  { code: "E-401", title: "Riser Conduit & Datum Ground", reviewer: "Mateo Alvarez", rev: "Rev 01", scale: "1:100", tolerance: "±3.0mm", status: "hold" },
]

const statusBadge: Record<SheetStatus, { label: string; variant: "success" | "warning" | "destructive" }> = {
  issued: { label: "Issued", variant: "success" },
  review: { label: "In review", variant: "warning" },
  hold: { label: "RFI Hold", variant: "destructive" },
}

const nav = [
  { label: "Workbench", href: "/", icon: <Compass /> },
  { label: "Drawing Register", href: "/sheets", icon: <Layers />, count: 14, active: true },
  { label: "RFI Queue", href: "/rfis", icon: <FolderKanban />, count: 5 },
  { label: "Tolerance Audit", href: "/tolerances", icon: <Ruler /> },
  { label: "Compliance AI", href: "/assistant", icon: <MessageSquare /> },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")

/* ---------- page ---------- */

export default function DashboardPage() {
  const [range, setRange] = React.useState<Range>("month")
  const [filter, setFilter] = React.useState<Filter>("all")
  const [query, setQuery] = React.useState("")
  const [sheets, setSheets] = React.useState(seedSheets)
  const [newOpen, setNewOpen] = React.useState(false)
  const [voidOpen, setVoidOpen] = React.useState(false)
  const [draftCode, setDraftCode] = React.useState("A-215")
  const [draftTitle, setDraftTitle] = React.useState("")
  const [draftScale, setDraftScale] = React.useState("1:50")
  const [draftTolerance, setDraftTolerance] = React.useState("±1.5mm")
  const [draftError, setDraftError] = React.useState<string | null>(null)
  const searchRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const rows = sheets.filter((s) => {
    if (filter !== "all" && s.status !== filter) return false
    const q = query.trim().toLowerCase()
    return (
      !q ||
      s.code.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.reviewer.toLowerCase().includes(q)
    )
  })

  function addSheet(e: React.FormEvent) {
    e.preventDefault()
    if (!draftTitle.trim()) {
      setDraftError("Enter a sheet title before logging revision.")
      return
    }
    setSheets((list) => [
      {
        code: draftCode.trim() || `A-${220 + list.length}`,
        title: draftTitle.trim(),
        reviewer: "Hannah Lindholm",
        rev: "Rev 01",
        scale: draftScale,
        tolerance: draftTolerance,
        status: "review",
      },
      ...list,
    ])
    setDraftTitle("")
    setDraftError(null)
    setNewOpen(false)
  }

  function voidOldestHold() {
    setSheets((list) => {
      const idx = list.findIndex((s) => s.status === "hold")
      if (idx === -1) return list
      return list.filter((_, i) => i !== idx)
    })
    setVoidOpen(false)
  }

  const series = revisions[range]
  const donut = donutSegments(disciplines)
  const totalSheets = disciplines.reduce((sum, d) => sum + d.value, 0)

  return (
    <SidebarProvider>
      <div className="hb-grid grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[14px] bg-background p-[10px] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)] md:p-[14px]">
        <Sidebar className="md:sticky md:top-[14px] md:h-[calc(100dvh-28px)]">
          <SidebarHeader name="Kōzō Studio" caption="ISO A1 · 1:50" logo="K" />
          <SidebarContent aria-label="Primary">
            <SidebarGroup>
              <SidebarGroupLabel>Blueprint Bench</SidebarGroupLabel>
              {nav.map((item) => (
                <SidebarItem
                  key={item.label}
                  href={item.href}
                  icon={item.icon}
                  count={item.count}
                  active={item.active}
                >
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Standards</SidebarGroupLabel>
              <SidebarItem href="/settings" icon={<Settings />}>
                Title-block & Scales
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Hannah Lindholm" email="hannah@kozo-struct.io" />
        </Sidebar>

        <main className="min-w-0">
          <div className="hb-board hb-grid flex min-h-[calc(100dvh-28px)] flex-col overflow-hidden bg-background/95">
            <div className="hb-chrome">
              <span>Sheet A-204 · Structural Drawing Control</span>
              <span>Elevation +18.40m · Tol ±1.5mm · Rev 04</span>
            </div>

            <div className="flex flex-1 flex-col gap-[22px] p-[18px] sm:p-[28px]">
              {/* Header with explicit 5-tier flat button hierarchy */}
              <header className="hb-rule flex flex-wrap items-end justify-between gap-[16px] pb-[18px]">
                <div className="flex items-start gap-[12px]">
                  <SidebarTrigger className="mt-[2px]" />
                  <div>
                    <p className="hb-coord mb-[4px] text-(--hb-brand-text)">Project Kōzō Tower · Package CD-04</p>
                    <h1 className="hb-display text-[26px] leading-[1.1] sm:text-[32px]">Drawing Revision Register</h1>
                    <p className="mt-[4px] text-[13.5px] leading-[20px] text-muted-foreground">
                      136 controlled ISO A1 sheets · Structural clearance verified to ±1.5mm
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-[8px]">
                  {/* Tier 4 · Ghost */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFilter("all")
                      setQuery("")
                    }}
                  >
                    Reset view
                  </Button>

                  {/* Tier 3 · Outline */}
                  <Button variant="outline" size="sm">
                    <FileDiff />
                    Compare Rev
                  </Button>

                  {/* Tier 2 · Secondary */}
                  <Button variant="secondary" size="sm">
                    <Download />
                    Export DWG
                  </Button>

                  {/* Tier 5 · Destructive (confirmation dialog) */}
                  <Dialog open={voidOpen} onOpenChange={setVoidOpen}>
                    <DialogTrigger render={<Button variant="destructive" size="sm" />}>
                      <Trash2 />
                      Void hold
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Void held drawing sheet</DialogTitle>
                        <DialogDescription>
                          Remove the earliest RFI Hold sheet from the active CD-04 issue set. Superseded archives remain intact.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                        <Button variant="destructive" onClick={voidOldestHold}>
                          Confirm void
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  {/* Tier 1 · Primary */}
                  <Dialog open={newOpen} onOpenChange={setNewOpen}>
                    <DialogTrigger render={<Button variant="default" size="sm" />}>
                      <Plus />
                      Issue Rev 05
                    </DialogTrigger>
                    <DialogContent>
                      <form onSubmit={addSheet}>
                        <DialogHeader>
                          <DialogTitle>Log new drawing revision</DialogTitle>
                          <DialogDescription>
                            Register a new architectural or structural sheet into the Kōzō CD-04 transmittal ledger.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-[14px] py-[16px]">
                          <div className="grid grid-cols-2 gap-[12px]">
                            <div>
                              <Label htmlFor="sheet-code">Sheet code</Label>
                              <Input
                                id="sheet-code"
                                value={draftCode}
                                onChange={(e) => setDraftCode(e.target.value)}
                                className="font-hb-mono"
                              />
                            </div>
                            <div>
                              <Label htmlFor="sheet-scale">Plot scale</Label>
                              <NativeSelect
                                id="sheet-scale"
                                value={draftScale}
                                onChange={(e) => setDraftScale(e.target.value)}
                              >
                                <NativeSelectOption value="1:10">1:10 · Detail</NativeSelectOption>
                                <NativeSelectOption value="1:20">1:20 · Section</NativeSelectOption>
                                <NativeSelectOption value="1:50">1:50 · Floor Plan</NativeSelectOption>
                                <NativeSelectOption value="1:100">1:100 · Site Datum</NativeSelectOption>
                              </NativeSelect>
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="sheet-title">Drawing title</Label>
                            <Input
                              id="sheet-title"
                              placeholder="Level 07 Perimeter Spandrel Section"
                              value={draftTitle}
                              onChange={(e) => {
                                setDraftTitle(e.target.value)
                                if (draftError) setDraftError(null)
                              }}
                              aria-invalid={Boolean(draftError)}
                            />
                            {draftError && <FieldHelp error>{draftError}</FieldHelp>}
                          </div>
                          <div>
                            <Label htmlFor="sheet-tol">Tolerance band</Label>
                            <Input
                              id="sheet-tol"
                              value={draftTolerance}
                              onChange={(e) => setDraftTolerance(e.target.value)}
                              className="font-hb-mono"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                          <Button type="submit">Register sheet</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </header>

              {/* Two restrained architectural summary plates (breathing room, no crowded 4-box grid) */}
              <section aria-label="Bench summary" className="grid gap-[16px] lg:grid-cols-2">
                <Kpi
                  tone="gold"
                  label="Clearance compliance · CD-04"
                  value="98.4%"
                  delta="±1.5mm verified across 136 sheets · +2.1% vs Rev 03"
                  trend="up"
                />
                <div className="grid grid-cols-2 gap-[14px]">
                  <Kpi label="Active elevation datum" value="+18.40m" delta="Level 06 transfer slab" trend="neutral" />
                  <Kpi label="Open redline RFIs" value="5" delta="2 blocking Rev 05 stamp" trend="down" />
                </div>
              </section>

              {/* Monochrome Cyanotype Charts */}
              <section aria-label="Telemetry" className="grid gap-[16px] xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                <Card className="gap-[14px] p-[20px]">
                  <div className="flex flex-wrap items-center justify-between gap-[12px]">
                    <div>
                      <h2 className="hb-display text-[17px]">Sheet Revisions Cleared</h2>
                      <p className="hb-coord mt-[2px] text-muted-foreground">
                        Stamped deliverables across architectural & structural sets
                      </p>
                    </div>
                    <Segment
                      size="sm"
                      value={[range]}
                      onValueChange={(v) => {
                        const next = v[0] as Range | undefined
                        if (next) setRange(next)
                      }}
                    >
                      <SegmentItem value="week">Week</SegmentItem>
                      <SegmentItem value="month">Month</SegmentItem>
                      <SegmentItem value="phase">Phase</SegmentItem>
                    </Segment>
                  </div>
                  <AreaChart
                    data={series.data}
                    labels={series.labels}
                    formatValue={(v) => `${v} sheets`}
                    aria-label="Cleared drawing revisions"
                  />
                </Card>

                <Card className="gap-[14px] p-[20px]">
                  <div>
                    <h2 className="hb-display text-[17px]">Sheets by Discipline</h2>
                    <p className="hb-coord mt-[2px] text-muted-foreground">
                      ISO A1 transmittal distribution · Monochrome scale
                    </p>
                  </div>
                  <div className="grid flex-1 items-center gap-[14px] sm:grid-cols-[136px_minmax(0,1fr)]">
                    <DonutChart
                      segments={donut}
                      size={132}
                      value={String(totalSheets)}
                      caption="sheets"
                    />
                    <ChartLegend
                      items={donut.map((d) => ({
                        label: d.label,
                        value: `${d.value} (${Math.round(d.percent)}%)`,
                        color: d.color,
                      }))}
                    />
                  </div>
                </Card>
              </section>

              {/* Controlled Drawing Register Table */}
              <Card className="gap-[14px] p-[20px]">
                <div className="flex flex-wrap items-center justify-between gap-[12px]">
                  <div>
                    <h2 className="hb-display text-[17px]">Sheet Transmittal Ledger</h2>
                    <p className="hb-coord mt-[2px] text-muted-foreground">
                      {rows.length} of {sheets.length} controlled drawings shown
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-[10px]">
                    <InputGroup className="w-[240px]">
                      <Search />
                      <input
                        ref={searchRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Filter sheet or engineer…"
                        aria-label="Filter sheets"
                      />
                      <Kbd>/</Kbd>
                    </InputGroup>
                    <Segment
                      size="sm"
                      value={[filter]}
                      onValueChange={(v) => {
                        const next = v[0] as Filter | undefined
                        if (next) setFilter(next)
                      }}
                    >
                      <SegmentItem value="all">All</SegmentItem>
                      <SegmentItem value="review">In review</SegmentItem>
                      <SegmentItem value="hold">RFI Hold</SegmentItem>
                    </Segment>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sheet</TableHead>
                        <TableHead>Title & Scope</TableHead>
                        <TableHead>Lead Reviewer</TableHead>
                        <TableHead>Revision</TableHead>
                        <TableHead>Scale</TableHead>
                        <TableHead>Tolerance</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rows.map((sheet) => {
                        const st = statusBadge[sheet.status]
                        return (
                          <TableRow key={`${sheet.code}-${sheet.rev}`}>
                            <TableCell className="font-hb-mono font-semibold text-(--hb-brand-text) tabular-nums">
                              {sheet.code}
                            </TableCell>
                            <TableCell className="font-medium text-foreground">{sheet.title}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-[8px]">
                                <Avatar className="size-[24px]">
                                  <AvatarFallback className="text-[10px]">{initials(sheet.reviewer)}</AvatarFallback>
                                </Avatar>
                                <span className="text-muted-foreground">{sheet.reviewer}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-hb-mono text-[12px] tabular-nums">{sheet.rev}</TableCell>
                            <TableCell className="font-hb-mono text-[12px] text-muted-foreground tabular-nums">
                              {sheet.scale}
                            </TableCell>
                            <TableCell className="font-hb-mono text-[12px] tabular-nums">{sheet.tolerance}</TableCell>
                            <TableCell className="text-right">
                              <Badge variant={st.variant}>{st.label}</Badge>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
