"use client"

/**
 * Dashboard template · Helve Foundry
 * Commercial Type Foundry Release & Licensing Workbench: flush 244px hairline sidebar beside a 48px Swiss
 * calibration bar, crisp Archivo two-tone header, five-tier flat button hierarchy (outline Export, secondary
 * Specimen PDF, focal cadmium accent Issue license), four flat pure-card KPI tiles with tabular-nums,
 * interactive variable-axis specimen preview bar, monochrome licensing revenue & tier charts, and a 42px
 * commercial licenses ledger table. Search, status filter, CSV export, and Issue License dialog all work live.
 *
 * Uses: Sidebar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend, Table,
 * Badge, Avatar, Dialog, Input, FieldHelp, NativeSelect.
 * Copy to `app/releases/page.tsx` (or any route). Below md the sidebar becomes a drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import {
  BookOpen,
  Download,
  FileText,
  Layers,
  MessageSquare,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Type,
} from "lucide-react"

import { AreaChart } from "@/components/helve/area-chart"
import { Avatar, AvatarFallback } from "@/components/helve/avatar"
import { Badge } from "@/components/helve/badge"
import { Button } from "@/components/helve/button"
import { Card } from "@/components/helve/card"
import { ChartLegend, DonutChart, donutSegments } from "@/components/helve/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/helve/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/helve/input"
import { Kbd } from "@/components/helve/kbd"
import { Kpi } from "@/components/helve/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/helve/native-select"
import { Segment, SegmentItem } from "@/components/helve/segment"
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
} from "@/components/helve/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helve/data-table"

/* ---------- foundry workbench data ---------- */

type Range = "week" | "month" | "year"
type Status = "active" | "review" | "pending"
type Filter = "all" | Exclude<Status, "active">

const revenue: Record<Range, { labels: string[]; data: number[] }> = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [4200, 5600, 4950, 6800, 6120, 7900, 7450],
  },
  month: {
    labels: ["Oct 1", "Oct 5", "Oct 9", "Oct 13", "Oct 17", "Oct 21", "Oct 25", "Oct 29"],
    data: [14200, 18900, 17400, 22600, 21100, 26800, 25400, 31200],
  },
  year: {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    data: [74000, 82500, 79200, 88400, 96100, 102800, 108400, 118900, 124600, 132100, 139800, 148600],
  },
}

const licenseTiers = [
  { label: "Desktop", value: 482 },
  { label: "Webfont", value: 364 },
  { label: "App / OEM", value: 196 },
  { label: "Broadcast", value: 112 },
  { label: "Enterprise", value: 68 },
]

const specimenCuts = [
  { name: "Helve Grotesk v3.4", wght: "100–900", opsz: "8–144", glyphs: "1,184", formats: "WOFF2 · OTF · VF" },
  { name: "Sihl Serif v1.8", wght: "300–700", opsz: "10–72", glyphs: "920", formats: "WOFF2 · OTF" },
  { name: "Helve Mono v2.1", wght: "400–600", opsz: "Fixed", glyphs: "864", formats: "WOFF2 · TTF" },
]

type LicenseRow = {
  id: string
  studio: string
  family: string
  tier: string
  status: Status
  amount: string
}

const seedLicenses: LicenseRow[] = [
  { id: "HF-2048", studio: "Atelier Nord Zürich", family: "Helve Grotesk VF", tier: "Webfont · 500k", status: "active", amount: "CHF 4,200" },
  { id: "HF-2047", studio: "Keller & Partner", family: "Sihl Serif Complete", tier: "Desktop · 25 seats", status: "review", amount: "CHF 2,850" },
  { id: "HF-2046", studio: "Rhein Mobility AG", family: "Helve Grotesk + Mono", tier: "App / OEM", status: "active", amount: "CHF 12,400" },
  { id: "HF-2045", studio: "Büro Basel Press", family: "Kanton Display", tier: "Desktop · 10 seats", status: "pending", amount: "CHF 1,450" },
  { id: "HF-2044", studio: "Voss Editorial", family: "Sihl Serif Text", tier: "Webfont · 250k", status: "active", amount: "CHF 1,980" },
  { id: "HF-2043", studio: "Sora Instruments", family: "Limmat Sans VF", tier: "Enterprise · Global", status: "review", amount: "CHF 18,000" },
  { id: "HF-2042", studio: "Limmat Kunsthalle", family: "Helve Grotesk Display", tier: "Broadcast · Exhibition", status: "active", amount: "CHF 3,100" },
]

const statusBadge: Record<Status, { label: string; variant: "success" | "warning" | "outline" }> = {
  active: { label: "Active", variant: "success" },
  review: { label: "In review", variant: "warning" },
  pending: { label: "Pending", variant: "outline" },
}

const nav = [
  { label: "Releases", href: "/releases", icon: <Layers />, count: 14, active: true },
  { label: "Families", href: "/families", icon: <Type /> },
  { label: "Specimens", href: "/specimens", icon: <BookOpen /> },
  { label: "OpenType QA", href: "/assistant", icon: <MessageSquare /> },
  { label: "Metrics", href: "/metrics", icon: <SlidersHorizontal /> },
]

const chf = (v: number) => (v >= 1000 ? `CHF ${Number((v / 1000).toFixed(1))}k` : `CHF ${v}`)
const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w))
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()

/* ---------- page ---------- */

export default function FoundryDashboard() {
  const [range, setRange] = React.useState<Range>("month")
  const [filter, setFilter] = React.useState<Filter>("all")
  const [licenses, setLicenses] = React.useState(seedLicenses)
  const [query, setQuery] = React.useState("")
  const [selectedCut, setSelectedCut] = React.useState(0)
  const search = React.useRef<HTMLInputElement>(null)
  const needle = query.trim().toLowerCase()
  const rows = licenses.filter(
    (l) =>
      (filter === "all" || l.status === filter) &&
      (needle === "" || `${l.id} ${l.studio} ${l.family} ${l.tier}`.toLowerCase().includes(needle))
  )
  const slices = donutSegments(licenseTiers)
  const cut = specimenCuts[selectedCut]

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        search.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <SidebarProvider>
      <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] text-foreground md:grid-cols-[var(--ha-rail-w)_minmax(0,1fr)]">
        <Sidebar className="md:sticky md:top-0 md:h-dvh">
          <SidebarHeader name="Helve Foundry" caption="Zurich · Type Desk" logo="HF" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Catalogue</SidebarGroupLabel>
              {nav.map((item) => (
                <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Distribution</SidebarGroupLabel>
              <SidebarItem href="/settings" icon={<Settings />}>
                Packaging & CDN
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Lukas Meier" email="lukas@helvetype.ch" />
        </Sidebar>

        <main className="min-w-0 bg-background">
          {/* 48px hairline foundry bar */}
          <div className="ha-window-bar border-b border-(--ha-hair) bg-card px-[16px] sm:px-[28px]">
            <SidebarTrigger className="-ml-1" />
            <span className="ha-index text-foreground">01</span>
            <span className="ha-meta text-muted-foreground max-sm:hidden">Release & Licensing Ledger · Q4 2026</span>
            <span className="flex-1" />
            <Badge variant="ink">Build v3.4.2 verified</Badge>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-[20px] p-[16px] sm:px-[28px] sm:py-[24px]">
            {/* header with clear button hierarchy */}
            <header className="flex flex-wrap items-end gap-[16px] border-b border-(--ha-hair) pb-[16px]">
              <div className="min-w-0">
                <span className="ha-meta block text-muted-foreground">Commercial licensing · Updated 2 min ago</span>
                <h1 className="ha-split-head mt-[6px] text-[30px] leading-none font-bold tracking-[-0.03em] sm:text-[34px]">
                  <span data-tone="muted">Helve </span>Releases
                </h1>
              </div>
              <span className="flex-1" />
              <div className="flex w-full flex-wrap items-center gap-[8px] sm:w-auto">
                <InputGroup className="min-w-0 flex-1 sm:w-[224px] sm:flex-none">
                  <Search aria-hidden />
                  <input
                    ref={search}
                    placeholder="Search studios, families"
                    aria-label="Search licenses"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Kbd>⌘K</Kbd>
                </InputGroup>
                <Button variant="outline" size="sm" className="max-sm:hidden" onClick={() => downloadCsv(rows)}>
                  <Download />
                  Export CSV
                </Button>
                <Button variant="secondary" size="sm" className="max-lg:hidden" onClick={() => setSelectedCut((c) => (c + 1) % specimenCuts.length)}>
                  <FileText />
                  Next cut
                </Button>
                <IssueLicense
                  nextId={2049 + licenses.length - seedLicenses.length}
                  onAdd={(row) => setLicenses((list) => [row, ...list])}
                />
              </div>
            </header>

            {/* KPIs — flat pure white specimen tiles */}
            <section aria-label="Foundry metrics" className="grid grid-cols-2 gap-[14px] lg:grid-cols-4">
              <Kpi tone="gold" label="Licensing revenue" value="CHF 148,600" delta="+14.2% vs Sep" />
              <Kpi label="Active seats" value="4,820" delta="+310 this month" />
              <Kpi label="Webfont hits" value="18.4M" delta="+6.8% monthly" />
              <Kpi label="Variable builds" value={<>14<span className="ha-cents"> / 14</span></>} delta="WOFF2 · OTF synced" trend="neutral" />
            </section>

            {/* Variable font specimen calibration strip */}
            <Card className="gap-[14px] p-[14px] sm:p-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-[10px] border-b border-(--ha-hair) pb-[12px]">
                <div className="flex min-w-0 items-center gap-[10px]">
                  <span className="ha-index-focal shrink-0">VF</span>
                  <h2 className="font-ha-display text-[15px] leading-snug font-bold tracking-[-0.02em] sm:text-[16px] sm:leading-none">
                    Active Master Specimen · {cut.name}
                  </h2>
                </div>
                <Segment
                  size="sm"
                  aria-label="Select master family"
                  value={[String(selectedCut)]}
                  onValueChange={(v) => v[0] && setSelectedCut(Number(v[0]))}
                >
                  <SegmentItem value="0">Grotesk</SegmentItem>
                  <SegmentItem value="1">Serif</SegmentItem>
                  <SegmentItem value="2">Mono</SegmentItem>
                </Segment>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-[14px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center">
                <div className="min-w-0 rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray)/50 px-[14px] py-[12px] sm:px-[18px] sm:py-[14px]">
                  <p className="ha-display flex flex-wrap items-baseline gap-x-[10px] gap-y-[2px] text-[22px] leading-[1.18] text-foreground sm:text-[32px]">
                    <span>Hamburgefonstiv</span>
                    <span className="ha-tnum text-muted-foreground">0123456789</span>
                  </p>
                  <div className="ha-ruler mt-[10px] h-[5px] w-full" aria-hidden />
                </div>
                <dl className="grid min-w-0 grid-cols-2 gap-[8px] font-ha-mono text-[11px] sm:gap-[10px] sm:text-[12px]">
                  <div className="min-w-0 rounded-(--ha-ctl-r) border border-(--ha-hair) px-[10px] py-[8px]">
                    <dt className="text-muted-foreground">Weight axis</dt>
                    <dd className="ha-tnum mt-[2px] leading-[1.35] font-semibold text-foreground">{cut.wght}</dd>
                  </div>
                  <div className="min-w-0 rounded-(--ha-ctl-r) border border-(--ha-hair) px-[10px] py-[8px]">
                    <dt className="text-muted-foreground">Optical size</dt>
                    <dd className="ha-tnum mt-[2px] leading-[1.35] font-semibold text-foreground">{cut.opsz}</dd>
                  </div>
                  <div className="min-w-0 rounded-(--ha-ctl-r) border border-(--ha-hair) px-[10px] py-[8px]">
                    <dt className="text-muted-foreground">Glyph set</dt>
                    <dd className="ha-tnum mt-[2px] leading-[1.35] font-semibold text-foreground">{cut.glyphs} glyphs</dd>
                  </div>
                  <div className="min-w-0 rounded-(--ha-ctl-r) border border-(--ha-hair) px-[10px] py-[8px]">
                    <dt className="text-muted-foreground">Distribution</dt>
                    <dd className="ha-tnum mt-[2px] leading-[1.35] break-words font-semibold text-foreground">{cut.formats}</dd>
                  </div>
                </dl>
              </div>
            </Card>

            {/* monochrome charts */}
            <div className="grid grid-cols-[minmax(0,1fr)] gap-[14px] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
              <Card className="gap-[16px] p-[20px]">
                <div className="flex flex-wrap items-center gap-[10px] border-b border-(--ha-hair) pb-[12px]">
                  <span className="ha-index">01</span>
                  <h2 className="flex-1 font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em]">
                    Licensing revenue
                  </h2>
                  <Segment
                    size="sm"
                    aria-label="Revenue range"
                    value={[range]}
                    onValueChange={(value) => value[0] && setRange(value[0] as Range)}
                  >
                    <SegmentItem value="week">Week</SegmentItem>
                    <SegmentItem value="month">Month</SegmentItem>
                    <SegmentItem value="year">Year</SegmentItem>
                  </Segment>
                </div>
                <AreaChart
                  label="Licensing revenue"
                  data={revenue[range].data}
                  labels={revenue[range].labels}
                  formatValue={chf}
                  yAxis
                  ticks={3}
                  height={164}
                />
              </Card>

              <Card className="gap-[16px] p-[20px]">
                <div className="flex h-[30px] items-center gap-[10px] border-b border-(--ha-hair) pb-[12px]">
                  <span className="ha-index">02</span>
                  <h2 className="font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em]">
                    License mix
                  </h2>
                </div>
                <div className="flex flex-1 items-center gap-[20px]">
                  <DonutChart segments={licenseTiers} caption="grants" size={128} thickness={18} />
                  <ChartLegend
                    className="min-w-0 flex-1"
                    items={slices.map((s) => ({ label: s.label, color: s.color, value: `${Math.round(s.percent)}%` }))}
                  />
                </div>
              </Card>
            </div>

            {/* commercial licenses ledger */}
            <Card className="gap-0 py-0">
              <div className="flex flex-wrap items-center gap-[10px] border-b border-(--ha-hair) px-[20px] py-[14px]">
                <span className="ha-index">03</span>
                <h2 className="flex-1 font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em] whitespace-nowrap">
                  Commercial licenses
                </h2>
                <Segment
                  size="sm"
                  aria-label="Filter licenses"
                  value={[filter]}
                  onValueChange={(value) => value[0] && setFilter(value[0] as Filter)}
                >
                  <SegmentItem value="all">All</SegmentItem>
                  <SegmentItem value="review">In review</SegmentItem>
                  <SegmentItem value="pending">Pending</SegmentItem>
                </Segment>
              </div>
              <Table className="border-0 rounded-none max-sm:text-[13px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="pr-[8px] pl-[20px] sm:pr-[14px]">License</TableHead>
                    <TableHead className="px-[8px] sm:px-[14px]">Licensee</TableHead>
                    <TableHead className="hidden md:table-cell">Typeface</TableHead>
                    <TableHead className="hidden sm:table-cell">Scope</TableHead>
                    <TableHead className="px-[8px] sm:px-[14px]">Status</TableHead>
                    <TableHead numeric className="pr-[20px] pl-[8px] sm:pl-[14px]">
                      Fee
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((l) => (
                    <TableRow key={l.id}>
                      <TableCell mono className="pr-[8px] pl-[20px] sm:pr-[14px]">
                        {l.id}
                      </TableCell>
                      <TableCell className="px-[8px] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] sm:px-[14px]">
                        <span className="flex items-center gap-[10px]">
                          <Avatar size="sm" className="max-sm:hidden">
                            <AvatarFallback>{initials(l.studio)}</AvatarFallback>
                          </Avatar>
                          {l.studio}
                        </span>
                      </TableCell>
                      <TableCell className="hidden font-medium md:table-cell">{l.family}</TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">{l.tier}</TableCell>
                      <TableCell className="px-[8px] sm:px-[14px]">
                        <Badge variant={statusBadge[l.status].variant}>{statusBadge[l.status].label}</Badge>
                      </TableCell>
                      <TableCell mono numeric className="pr-[20px] pl-[8px] sm:pl-[14px]">
                        {l.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                  {rows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-[32px] text-center text-muted-foreground">
                        No licenses match this filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}

function downloadCsv(rows: LicenseRow[]) {
  const lines = [
    ["License", "Licensee", "Typeface", "Scope", "Status", "Fee"],
    ...rows.map((l) => [l.id, l.studio, l.family, l.tier, l.status, l.amount]),
  ]
  const csv = lines.map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "helve-foundry-licenses.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function IssueLicense({ nextId, onAdd }: { nextId: number; onAdd: (row: LicenseRow) => void }) {
  const [open, setOpen] = React.useState(false)
  const [studio, setStudio] = React.useState("")
  const [family, setFamily] = React.useState("Helve Grotesk VF")
  const [tier, setTier] = React.useState("Webfont · 500k")
  const [error, setError] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const fees: Record<string, string> = {
    "Webfont · 500k": "CHF 4,200",
    "Desktop · 25 seats": "CHF 2,850",
    "App / OEM": "CHF 12,400",
    "Enterprise · Global": "CHF 18,000",
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setError("")
      }}
    >
      <DialogTrigger render={<Button variant="accent" size="sm" />}>
        <Plus />
        Issue license
      </DialogTrigger>
      <DialogContent size="sm">
        <form
          className="grid grid-cols-[minmax(0,1fr)] gap-[16px]"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (studio.trim() === "") {
              setError("Enter the licensee studio or company name.")
              field.current?.focus()
              return
            }
            onAdd({
              id: `HF-${nextId}`,
              studio: studio.trim(),
              family,
              tier,
              status: "pending",
              amount: fees[tier] ?? "CHF 2,850",
            })
            setStudio("")
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>Issue commercial license</DialogTitle>
            <DialogDescription>Generates a signed WOFF2/OTF manifest and sends the invoice.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
            <Label htmlFor="lic-studio">Licensee studio</Label>
            <Input
              ref={field}
              id="lic-studio"
              required
              placeholder="e.g. Atelier Nord Zürich"
              value={studio}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "lic-studio-error" : undefined}
              onChange={(e) => {
                setStudio(e.target.value)
                setError("")
              }}
            />
            {error && (
              <FieldHelp id="lic-studio-error" error>
                {error}
              </FieldHelp>
            )}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
            <Label htmlFor="lic-family">Typeface family</Label>
            <NativeSelect id="lic-family" value={family} onChange={(e) => setFamily(e.target.value)}>
              {["Helve Grotesk VF", "Sihl Serif Complete", "Helve Mono", "Limmat Sans VF", "Kanton Display"].map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
            <Label htmlFor="lic-tier">License tier</Label>
            <NativeSelect id="lic-tier" value={tier} onChange={(e) => setTier(e.target.value)}>
              {Object.keys(fees).map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name} ({fees[name]})
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="ghost" size="sm" />}>Cancel</DialogClose>
            <Button type="submit" variant="default" size="sm">
              Create license
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
