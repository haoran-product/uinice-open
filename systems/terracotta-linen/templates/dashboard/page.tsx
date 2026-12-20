"use client"

/**
 * Dashboard template · Terracotta Linen (Alder Editorial)
 * Issue desk & subscriber retention workspace built on the flat warm-linen editorial shell: a flush 256px linen
 * sidebar divided by a 0.5px charcoal hairline beside a 12px linen bed wrapping a 16px-radius `.tl-page-sheet`.
 * Inside: a 64px top header (⌘K search, CSV export, New draft dialog), four flat neutral paper KPI tiles (zero
 * solid-colored stat fills), monochrome terracotta-to-charcoal chart frames, and a 36px-row manuscript schedule.
 *
 * Uses: Sidebar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend, Table, Badge,
 * Avatar, Dialog, Input, FieldHelp, NativeSelect.
 * Copy to `app/issues/page.tsx`. Below md the sidebar becomes a drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import {
  BarChart3,
  BookOpen,
  Download,
  FileText,
  House,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react"

import { AreaChart } from "@/components/terracotta/area-chart"
import { Avatar, AvatarFallback } from "@/components/terracotta/avatar"
import { Badge } from "@/components/terracotta/badge"
import { Button } from "@/components/terracotta/button"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/terracotta/card"
import { ChartLegend, DonutChart, donutSegments } from "@/components/terracotta/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/terracotta/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/terracotta/input"
import { Kbd } from "@/components/terracotta/kbd"
import { Kpi } from "@/components/terracotta/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/terracotta/native-select"
import { Segment, SegmentItem } from "@/components/terracotta/segment"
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
} from "@/components/terracotta/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/terracotta/data-table"

/* ---------- editorial demo data ---------- */

type Range = "week" | "month" | "quarter"
type Stage = "cleared" | "proof" | "hold"
type Filter = "all" | Exclude<Stage, "cleared">

const readership: Record<Range, { labels: string[]; data: number[] }> = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [1240, 1490, 1380, 1710, 1640, 1920, 2110],
  },
  month: {
    labels: ["Nov 2", "Nov 6", "Nov 10", "Nov 14", "Nov 18", "Nov 22", "Nov 26", "Nov 30"],
    data: [9420, 10180, 10840, 11590, 12460, 13210, 14050, 14820],
  },
  quarter: {
    labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    data: [8140, 8920, 9650, 10410, 11280, 12190, 13420, 14820],
  },
}

const readerTiers = [
  { label: "Annual", value: 628 },
  { label: "Patron", value: 412 },
  { label: "Monthly", value: 318 },
  { label: "Library", value: 164 },
  { label: "Fellow", value: 94 },
]

type Manuscript = { id: string; title: string; author: string; desk: string; stage: Stage; words: string }

const seedManuscripts: Manuscript[] = [
  { id: "AL-421", title: "The Architecture of Quiet Type", author: "Clara Lindholm", desk: "Longform", stage: "cleared", words: "4,820 w" },
  { id: "AL-422", title: "Notes on Archival Paper Mills", author: "Kenji Sato", desk: "Field report", stage: "proof", words: "3,410 w" },
  { id: "AL-423", title: "Subsidy Models for Small Presses", author: "Nadia Okafor", desk: "Economics", stage: "hold", words: "2,950 w" },
  { id: "AL-424", title: "Footnotes as Spatial Memory", author: "Tomasz Novak", desk: "Essays", stage: "cleared", words: "5,120 w" },
  { id: "AL-425", title: "Letterpress in Kyoto, 1968–2026", author: "Mei-Ling Zhou", desk: "Monograph", stage: "cleared", words: "6,340 w" },
  { id: "AL-426", title: "Independent Syndication Ledger", author: "David Morales", desk: "Dispatch", stage: "proof", words: "2,180 w" },
  { id: "AL-427", title: "Why Print Subscribers Stay", author: "Hannah Meyer", desk: "Research", stage: "hold", words: "3,760 w" },
]

const stageBadge: Record<Stage, { label: string; variant: "success" | "warning" | "destructive" }> = {
  cleared: { label: "Cleared", variant: "success" },
  proof: { label: "In proof", variant: "warning" },
  hold: { label: "Hold", variant: "destructive" },
}

const nav = [
  { label: "Overview", href: "/", icon: <House /> },
  { label: "Issue #42", href: "/issues", icon: <BookOpen />, count: 14, active: true },
  { label: "Subscribers", href: "/subscribers", icon: <Users /> },
  { label: "Readership", href: "/readership", icon: <BarChart3 /> },
  { label: "Copy desk", href: "/editor", icon: <MessageSquare /> },
]

const fmtReaders = (v: number) => (v >= 1000 ? `${Number((v / 1000).toFixed(1))}k` : `${v}`)
const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")

/* ---------- page ---------- */

export default function EditorialDashboard() {
  const [range, setRange] = React.useState<Range>("month")
  const [filter, setFilter] = React.useState<Filter>("all")
  const [manuscripts, setManuscripts] = React.useState(seedManuscripts)
  const [query, setQuery] = React.useState("")
  const search = React.useRef<HTMLInputElement>(null)
  const needle = query.trim().toLowerCase()
  const rows = manuscripts.filter(
    (m) =>
      (filter === "all" || m.stage === filter) &&
      (needle === "" || `${m.id} ${m.title} ${m.author} ${m.desk}`.toLowerCase().includes(needle))
  )
  const slices = donutSegments(readerTiers)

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
      <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-(--tl-linen) text-[14px] leading-[1.4] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
        <Sidebar className="md:sticky md:top-0 md:h-dvh">
          <SidebarHeader name="Alder Editorial" caption="Issue desk" logo="A" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Publication</SidebarGroupLabel>
              {nav.map((item) => (
                <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Studio</SidebarGroupLabel>
              <SidebarItem href="/archive" icon={<FileText />}>
                Back issues
              </SidebarItem>
              <SidebarItem href="/settings" icon={<Settings />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Clara Lindholm" email="clara@alderpress.co" />
        </Sidebar>

        <main className="min-w-0 p-[12px]">
          <div className="tl-page-sheet flex min-h-[calc(100dvh-24px)] flex-col overflow-hidden">
            <header className="flex min-h-[64px] flex-wrap items-center gap-[12px] border-b-[0.5px] border-(--tl-hair) px-[16px] py-[12px] sm:px-[24px]">
              <SidebarTrigger className="-ml-[4px]" />
              <div className="min-w-0">
                <h1 className="text-[20px] leading-[1.25] font-semibold text-foreground">Issue #42 · Winter Dispatch</h1>
                <p className="tl-meta text-(--tl-ink-3)">14 manuscripts · press lock Friday 18:00 UTC</p>
              </div>
              <span className="flex-1" />
              <div className="flex w-full items-center gap-[8px] sm:w-auto">
                <InputGroup className="min-w-0 flex-1 sm:w-[232px] sm:flex-none">
                  <Search aria-hidden />
                  <input
                    ref={search}
                    placeholder="Search manuscripts"
                    aria-label="Search manuscripts"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Kbd>⌘K</Kbd>
                </InputGroup>
                <Button variant="secondary" size="sm" className="max-sm:hidden" onClick={() => downloadCsv(rows)}>
                  <Download />
                  Export
                </Button>
                <NewDraft
                  nextId={428 + manuscripts.length - seedManuscripts.length}
                  onAdd={(m) => setManuscripts((list) => [m, ...list])}
                />
              </div>
            </header>

            <div className="grid content-start gap-[24px] p-[16px] sm:p-[24px]">
              {/* KPIs: 4 flat neutral editorial paper tiles (zero solid-colored stat fills) */}
              <section aria-label="Editorial metrics" className="grid grid-cols-2 gap-[16px] lg:grid-cols-4">
                <Kpi label="Paid readers" value="14,820" delta="+6.4% vs Q3" />
                <Kpi label="90-day retention" value="94.2%" delta="+1.8% vs Q3" />
                <Kpi
                  label="Avg. completion"
                  value={
                    <>
                      78<span className="tl-cents">.6%</span>
                    </>
                  }
                  delta="+4.1% vs Q3"
                />
                <Kpi label="Proofs cleared" value="18 / 22" delta="4 in copyedit" trend="neutral" />
              </section>

              {/* Charts: monochrome terracotta-to-charcoal scale on flat paper frames */}
              <div className="grid gap-[16px] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                <Card>
                  <CardHeader>
                    <CardTitle>Paid readership &amp; completion</CardTitle>
                    <CardAction>
                      <Segment
                        size="sm"
                        aria-label="Readership range"
                        value={[range]}
                        onValueChange={(value) => value[0] && setRange(value[0] as Range)}
                      >
                        <SegmentItem value="week">Week</SegmentItem>
                        <SegmentItem value="month">Month</SegmentItem>
                        <SegmentItem value="quarter">Quarter</SegmentItem>
                      </Segment>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <AreaChart
                      label="Paid readers"
                      data={readership[range].data}
                      labels={readership[range].labels}
                      formatValue={fmtReaders}
                      yAxis
                      ticks={3}
                      height={168}
                      className="border-0 bg-transparent p-0"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Reader tiers</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 items-center gap-[20px]">
                    <DonutChart segments={readerTiers} caption="readers" size={124} thickness={16} />
                    <ChartLegend
                      className="min-w-0 flex-1"
                      items={slices.map((s) => ({ label: s.label, color: s.color, value: `${Math.round(s.percent)}%` }))}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Issue #42 manuscript review ledger */}
              <Card>
                <CardHeader>
                  <CardTitle>Manuscript schedule</CardTitle>
                  <CardAction>
                    <Segment
                      size="sm"
                      aria-label="Filter manuscripts"
                      value={[filter]}
                      onValueChange={(value) => value[0] && setFilter(value[0] as Filter)}
                    >
                      <SegmentItem value="all">All</SegmentItem>
                      <SegmentItem value="proof">In proof</SegmentItem>
                      <SegmentItem value="hold">Hold</SegmentItem>
                    </Segment>
                  </CardAction>
                </CardHeader>
                <CardContent className="p-0">
                  <Table className="max-sm:text-[13px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pr-[8px] pl-[16px] sm:pr-[12px]">Folio</TableHead>
                        <TableHead className="px-[8px] sm:px-[12px]">Manuscript &amp; author</TableHead>
                        <TableHead className="hidden sm:table-cell">Desk</TableHead>
                        <TableHead className="px-[8px] sm:px-[12px]">Stage</TableHead>
                        <TableHead numeric className="pr-[16px] pl-[8px] sm:pl-[12px]">
                          Length
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rows.map((m) => (
                        <TableRow key={m.id}>
                          <TableCell mono className="pr-[8px] pl-[16px] sm:pr-[12px]">
                            {m.id}
                          </TableCell>
                          <TableCell className="px-[8px] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] sm:px-[12px]">
                            <span className="flex items-center gap-[10px]">
                              <Avatar size="sm" className="max-sm:hidden">
                                <AvatarFallback>{initials(m.author)}</AvatarFallback>
                              </Avatar>
                              <span className="grid min-w-0">
                                <span className="truncate font-medium text-foreground">{m.title}</span>
                                <span className="tl-meta truncate">{m.author}</span>
                              </span>
                            </span>
                          </TableCell>
                          <TableCell className="hidden text-(--tl-ink-2) sm:table-cell">{m.desk}</TableCell>
                          <TableCell className="px-[8px] sm:px-[12px]">
                            <Badge variant={stageBadge[m.stage].variant}>{stageBadge[m.stage].label}</Badge>
                          </TableCell>
                          <TableCell mono numeric className="pr-[16px] pl-[8px] sm:pl-[12px]">
                            {m.words}
                          </TableCell>
                        </TableRow>
                      ))}
                      {rows.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="py-[32px] text-center text-(--tl-ink-3)">
                            No manuscripts match this filter.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter>
                  <span>
                    Showing <b className="font-tl-mono font-medium text-foreground tabular-nums">{rows.length}</b> of{" "}
                    <b className="font-tl-mono font-medium text-foreground tabular-nums">{manuscripts.length}</b> manuscripts
                  </span>
                </CardFooter>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}

function downloadCsv(rows: Manuscript[]) {
  const lines = [["Folio", "Title", "Author", "Desk", "Stage", "Length"], ...rows.map((m) => [m.id, m.title, m.author, m.desk, m.stage, m.words])]
  const csv = lines.map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "issue-42-manuscripts.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function NewDraft({ nextId, onAdd }: { nextId: number; onAdd: (item: Manuscript) => void }) {
  const [open, setOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [author, setAuthor] = React.useState("Clara Lindholm")
  const [desk, setDesk] = React.useState("Longform")
  const [error, setError] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const desks = ["Longform", "Field report", "Essays", "Research", "Dispatch"]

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
        New draft
      </DialogTrigger>
      <DialogContent size="sm">
        <form
          className="grid gap-[16px]"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (title.trim() === "") {
              setError("Enter a working manuscript title.")
              field.current?.focus()
              return
            }
            onAdd({
              id: `AL-${nextId}`,
              title: title.trim(),
              author: author.trim() || "Guest Desk",
              desk,
              stage: "proof",
              words: "2,400 w",
            })
            setTitle("")
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>New manuscript draft</DialogTitle>
            <DialogDescription>Enters the Issue #42 queue in proof review until citations clear.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-[14px]">
            <div>
              <Label htmlFor="draft-title">Working title</Label>
              <Input
                ref={field}
                id="draft-title"
                required
                placeholder="e.g. Field Notes from Kyoto Paper Mills"
                value={title}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "draft-title-error" : undefined}
                onChange={(e) => {
                  setTitle(e.target.value)
                  setError("")
                }}
              />
              {error && (
                <FieldHelp id="draft-title-error" error>
                  {error}
                </FieldHelp>
              )}
            </div>
            <div>
              <Label htmlFor="draft-author">Author</Label>
              <Input id="draft-author" value={author} onChange={(e) => setAuthor(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="draft-desk">Editorial desk</Label>
              <NativeSelect id="draft-desk" value={desk} onChange={(e) => setDesk(e.target.value)}>
                {desks.map((name) => (
                  <NativeSelectOption key={name} value={name}>
                    {name}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="ghost" size="sm" />}>Cancel</DialogClose>
            <Button type="submit" size="sm">
              Add to issue
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
