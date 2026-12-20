"use client"

/**
 * Dashboard template · Carbon Edge
 * Meridian Clearing multi-currency settlement console: flush 256px left panel (.ce-shell-nav) beside a 48px-rhythm
 * clearing workspace featuring live batch search, CSV export, batch release dialog, four neutral Carbon KPI tiles,
 * monochrome IBM Blue to Graphite T+0 throughput chart and currency share donut, plus a 48px-header settlement ledger
 * with checkbox batch review/release toolbar (.ce-table-batch) and text-only status tags.
 *
 * Uses: Sidebar, Button, Checkbox, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend, Table, Badge,
 * Dialog, Input, FieldHelp, NativeSelect.
 * Copy to `app/settlements/page.tsx` (or any route). Below md the sidebar becomes a 0px edge drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import {
  ArrowLeftRight,
  BarChart3,
  CheckCheck,
  Download,
  Landmark,
  MessageSquare,
  Plus,
  Search,
  Settings,
  TableProperties,
} from "lucide-react"

import { AreaChart } from "@/components/carbon/area-chart"
import { Badge } from "@/components/carbon/badge"
import { Button } from "@/components/carbon/button"
import { Card } from "@/components/carbon/card"
import { Checkbox } from "@/components/carbon/checkbox"
import { ChartLegend, DonutChart, donutSegments } from "@/components/carbon/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/carbon/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/carbon/input"
import { Kbd } from "@/components/carbon/kbd"
import { Kpi } from "@/components/carbon/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/carbon/native-select"
import { Segment, SegmentItem } from "@/components/carbon/segment"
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
} from "@/components/carbon/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/carbon/data-table"

/* ---------- clearing data ---------- */

type WindowRange = "24h" | "7d" | "30d"
type BatchStatus = "settled" | "review" | "exception"
type Filter = "all" | Exclude<BatchStatus, "settled">

const throughput: Record<WindowRange, { labels: string[]; data: number[] }> = {
  "24h": {
    labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "23:00"],
    data: [4120, 5680, 7940, 9120, 8460, 7290, 6010],
  },
  "7d": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [34200, 41800, 39600, 46900, 48620, 29400, 31800],
  },
  "30d": {
    labels: ["Nov 15", "Nov 19", "Nov 23", "Nov 27", "Dec 01", "Dec 05", "Dec 09", "Dec 14"],
    data: [28400, 33100, 36500, 39200, 42700, 44900, 46300, 48620],
  },
}

const currencyMix = [
  { label: "USD · Fedwire", value: 44 },
  { label: "EUR · SEPA", value: 27 },
  { label: "SGD · FAST", value: 16 },
  { label: "JPY · BOJ-NET", value: 9 },
  { label: "GBP · FPS", value: 4 },
]

type SettlementBatch = {
  id: string
  counterparty: string
  rail: string
  window: string
  status: BatchStatus
  amount: string
}

const seedBatches: SettlementBatch[] = [
  {
    id: "STL-20261214-SG09",
    counterparty: "Straits Trade Holdings",
    rail: "FAST · SGD",
    window: "16:00 SGT",
    status: "exception",
    amount: "SGD 4,820,400.00",
  },
  {
    id: "STL-20261214-US14",
    counterparty: "Pacific Treasury Desk",
    rail: "Fedwire · USD",
    window: "14:30 EST",
    status: "settled",
    amount: "USD 12,450,000.00",
  },
  {
    id: "STL-20261214-EU07",
    counterparty: "Nordic Freight GmbH",
    rail: "SEPA Instant · EUR",
    window: "15:00 CET",
    status: "review",
    amount: "EUR 6,310,250.00",
  },
  {
    id: "STL-20261214-JP03",
    counterparty: "Kanto Logistics KK",
    rail: "BOJ-NET · JPY",
    window: "17:00 JST",
    status: "settled",
    amount: "JPY 418,000,000",
  },
  {
    id: "STL-20261214-SG08",
    counterparty: "Helvetia Custody AG",
    rail: "FAST · SGD",
    window: "14:00 SGT",
    status: "settled",
    amount: "SGD 2,940,120.00",
  },
  {
    id: "STL-20261214-US13",
    counterparty: "Harborline Imports",
    rail: "Fedwire · USD",
    window: "13:00 EST",
    status: "review",
    amount: "USD 8,195,600.00",
  },
  {
    id: "STL-20261214-EU06",
    counterparty: "Rhine Industrial SE",
    rail: "SEPA Instant · EUR",
    window: "12:00 CET",
    status: "settled",
    amount: "EUR 3,780,000.00",
  },
]

const statusBadge: Record<BatchStatus, { label: string; variant: "success" | "warning" | "destructive" }> = {
  settled: { label: "Settled", variant: "success" },
  review: { label: "In review", variant: "warning" },
  exception: { label: "Exception", variant: "destructive" },
}

const nav = [
  { label: "Settlements", href: "/settlements", icon: <ArrowLeftRight />, count: 14, active: true },
  { label: "Netting", href: "/netting", icon: <TableProperties /> },
  { label: "Bank rails", href: "/rails", icon: <Landmark /> },
  { label: "Liquidity", href: "/liquidity", icon: <BarChart3 /> },
  { label: "Copilot", href: "/copilot", icon: <MessageSquare /> },
]

const formatUsdM = (v: number) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}M` : `$${v}k`)

/* ---------- page ---------- */

export default function SettlementsDashboard() {
  const [range, setRange] = React.useState<WindowRange>("7d")
  const [filter, setFilter] = React.useState<Filter>("all")
  const [batches, setBatches] = React.useState(seedBatches)
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["STL-20261214-EU07"])
  const [query, setQuery] = React.useState("")
  const search = React.useRef<HTMLInputElement>(null)
  const needle = query.trim().toLowerCase()
  const rows = batches.filter(
    (b) =>
      (filter === "all" || b.status === filter) &&
      (needle === "" || `${b.id} ${b.counterparty} ${b.rail}`.toLowerCase().includes(needle))
  )
  const slices = donutSegments(currencyMix)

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

  const toggleRow = (id: string, checked: boolean) => {
    setSelectedIds((prev) => (checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)))
  }

  const releaseSelected = () => {
    setBatches((list) => list.map((b) => (selectedIds.includes(b.id) ? { ...b, status: "settled" } : b)))
    setSelectedIds([])
  }

  return (
    <SidebarProvider>
      <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
        <Sidebar className="md:sticky md:top-0 md:h-dvh">
          <SidebarHeader name="Meridian Clearing" caption="Settlement console" logo="MC" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Clearing</SidebarGroupLabel>
              {nav.map((item) => (
                <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Operations</SidebarGroupLabel>
              <SidebarItem href="/settings" icon={<Settings />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Claire Tan" email="c.tan@meridianclear.io" />
        </Sidebar>

        <main className="min-w-0 bg-background">
          <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] content-start gap-4 p-4 sm:px-8 sm:py-6">
            {/* header */}
            <header className="flex flex-wrap items-end gap-3 border-b border-(--ce-rule) pb-4">
              <SidebarTrigger className="-ml-1 self-center" />
              <div className="min-w-0">
                <p className="ce-meta text-muted-foreground">Clearing / Multi-currency / T+0 window</p>
                <h1 className="mt-1 text-[28px] leading-[36px] font-normal tracking-normal text-foreground">Settlement batches</h1>
              </div>
              <span className="flex-1" />
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <InputGroup className="h-(--ce-ctl-sm) min-w-0 flex-1 sm:w-[248px] sm:flex-none">
                  <Search aria-hidden />
                  <input
                    ref={search}
                    placeholder="Search batch ID, rail"
                    aria-label="Search settlement batches"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Kbd>⌘K</Kbd>
                </InputGroup>
                <Button variant="secondary" size="sm" className="max-sm:hidden" onClick={() => downloadCsv(rows)}>
                  <Download />
                  Export CSV
                </Button>
                <QueueBatch
                  nextSeq={15 + batches.length - seedBatches.length}
                  onAdd={(b) => setBatches((list) => [b, ...list])}
                />
              </div>
            </header>

            {/* KPIs — stepped neutral tiles, IBM Blue figure emphasis on primary metric only */}
            <section aria-label="Clearing metrics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <Kpi tone="gold" label="Net cleared (T+0)" value="$48.6M" delta="+6.4% vs prior window" />
              <Kpi label="Settled batches" value="1,428" delta="99.86% straight-through" trend="up" />
              <Kpi label="Open exceptions" value="3" delta="SGD 481.80 max delta" trend="neutral" />
              <Kpi label="Median finality" value={<>42<span className="ce-cents">ms</span></>} delta="4 rails nominal" trend="neutral" />
            </section>

            {/* charts — monochrome IBM Blue to Carbon Graphite */}
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <Card className="gap-4 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="flex-1 text-[16px] leading-[22px] font-semibold tracking-normal">T+0 rail throughput</h2>
                  <Segment
                    size="sm"
                    aria-label="Throughput window"
                    value={[range]}
                    onValueChange={(value) => value[0] && setRange(value[0] as WindowRange)}
                  >
                    <SegmentItem value="24h">24h</SegmentItem>
                    <SegmentItem value="7d">7d</SegmentItem>
                    <SegmentItem value="30d">30d</SegmentItem>
                  </Segment>
                </div>
                <AreaChart
                  label="Cleared volume"
                  data={throughput[range].data}
                  labels={throughput[range].labels}
                  formatValue={formatUsdM}
                  yAxis
                  ticks={3}
                  height={168}
                />
              </Card>

              <Card className="gap-4 p-4">
                <h2 className="flex h-8 items-center text-[16px] leading-[22px] font-semibold tracking-normal">Net volume by rail</h2>
                <div className="flex flex-1 items-center gap-5">
                  <DonutChart segments={currencyMix} caption="% share" size={132} thickness={20} />
                  <ChartLegend
                    className="min-w-0 flex-1"
                    items={slices.map((s) => ({ label: s.label, color: s.color, value: `${Math.round(s.percent)}%` }))}
                  />
                </div>
              </Card>
            </div>

            {/* settlement ledger */}
            <Card className="gap-0 p-0">
              <div className="flex flex-wrap items-center gap-3 border-b border-(--ce-rule) px-4 py-3">
                <h2 className="flex-1 text-[16px] leading-[22px] font-semibold tracking-normal whitespace-nowrap">
                  Clearing ledger
                </h2>
                <Segment
                  size="sm"
                  aria-label="Filter settlement batches"
                  value={[filter]}
                  onValueChange={(value) => value[0] && setFilter(value[0] as Filter)}
                >
                  <SegmentItem value="all">All</SegmentItem>
                  <SegmentItem value="review">In review</SegmentItem>
                  <SegmentItem value="exception">Exception</SegmentItem>
                </Segment>
              </div>
              {selectedIds.length > 0 && (
                <div className="ce-table-batch flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[14px]">
                  <span className="ce-num font-semibold">
                    {selectedIds.length} {selectedIds.length === 1 ? "batch" : "batches"} selected for dual-control release
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-primary-foreground hover:bg-(--ce-brand-hover)"
                      onClick={releaseSelected}
                    >
                      <CheckCheck />
                      Approve &amp; release
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-primary-foreground hover:bg-(--ce-brand-hover)"
                      onClick={() => setSelectedIds([])}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              )}
              <Table className="max-sm:text-[13px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10 pr-1 pl-4">
                      <span className="sr-only">Select</span>
                    </TableHead>
                    <TableHead className="px-2 sm:px-3">Batch ID</TableHead>
                    <TableHead className="hidden px-2 sm:table-cell sm:px-3">Counterparty</TableHead>
                    <TableHead className="hidden md:table-cell">Rail</TableHead>
                    <TableHead className="px-2 sm:px-3">Status</TableHead>
                    <TableHead numeric className="pr-4 pl-2 sm:pl-3">
                      Net amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((b) => {
                    const checked = selectedIds.includes(b.id)
                    return (
                      <TableRow key={b.id} data-selected={checked || undefined}>
                        <TableCell className="w-10 pr-1 pl-4">
                          <Checkbox
                            aria-label={`Select ${b.id}`}
                            checked={checked}
                            onCheckedChange={(v) => toggleRow(b.id, Boolean(v))}
                          />
                        </TableCell>
                        <TableCell mono className="px-2 sm:px-3">
                          {b.id}
                        </TableCell>
                        <TableCell className="hidden px-2 sm:table-cell sm:px-3">{b.counterparty}</TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">
                          {b.rail} · {b.window}
                        </TableCell>
                        <TableCell className="px-2 sm:px-3">
                          <Badge variant={statusBadge[b.status].variant}>{statusBadge[b.status].label}</Badge>
                        </TableCell>
                        <TableCell mono numeric className="pr-4 pl-2 sm:pl-3">
                          {b.amount}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                  {rows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                        No settlement batches match.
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

function downloadCsv(rows: SettlementBatch[]) {
  const lines = [
    ["Batch ID", "Counterparty", "Rail", "Window", "Status", "Net Amount"],
    ...rows.map((b) => [b.id, b.counterparty, b.rail, b.window, b.status, b.amount]),
  ]
  const csv = lines.map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "meridian-settlements.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function QueueBatch({ nextSeq, onAdd }: { nextSeq: number; onAdd: (batch: SettlementBatch) => void }) {
  const [open, setOpen] = React.useState(false)
  const [counterparty, setCounterparty] = React.useState("")
  const [rail, setRail] = React.useState("Fedwire · USD")
  const [error, setError] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const railDefaults: Record<string, { code: string; window: string; amount: string }> = {
    "Fedwire · USD": { code: "US", window: "16:30 EST", amount: "USD 3,450,000.00" },
    "SEPA Instant · EUR": { code: "EU", window: "17:00 CET", amount: "EUR 2,180,000.00" },
    "FAST · SGD": { code: "SG", window: "18:00 SGT", amount: "SGD 1,640,000.00" },
    "BOJ-NET · JPY": { code: "JP", window: "18:30 JST", amount: "JPY 245,000,000" },
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setError("")
      }}
    >
      <DialogTrigger render={<Button size="sm" />}>
        <Plus />
        Queue batch
      </DialogTrigger>
      <DialogContent size="sm">
        <form
          className="grid gap-4"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (counterparty.trim() === "") {
              setError("Enter the counterparty legal name.")
              field.current?.focus()
              return
            }
            const spec = railDefaults[rail]
            onAdd({
              id: `STL-20261214-${spec.code}${String(nextSeq).padStart(2, "0")}`,
              counterparty: counterparty.trim(),
              rail,
              window: spec.window,
              status: "review",
              amount: spec.amount,
            })
            setCounterparty("")
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>Queue settlement batch</DialogTitle>
            <DialogDescription>Enters dual-control review prior to domestic rail dispatch.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="batch-counterparty">Counterparty</Label>
            <Input
              ref={field}
              id="batch-counterparty"
              required
              placeholder="e.g. Baltic Maritime Clearing"
              value={counterparty}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "batch-counterparty-error" : undefined}
              onChange={(e) => {
                setCounterparty(e.target.value)
                setError("")
              }}
            />
            {error && (
              <FieldHelp id="batch-counterparty-error" error>
                {error}
              </FieldHelp>
            )}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="batch-rail">Settlement rail</Label>
            <NativeSelect id="batch-rail" value={rail} onChange={(e) => setRail(e.target.value)}>
              {Object.keys(railDefaults).map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="secondary" />}>Cancel</DialogClose>
            <Button type="submit">Stage batch</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
