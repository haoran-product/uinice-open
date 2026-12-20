"use client"

/**
 * Dashboard template · Cerulean Air
 * An open sky-mist "Orders" workspace styled in Cerulean Air's airy geometry: a centered 52px floating white .ca-nav-rail
 * header with 44px .ca-orb utility buttons, a 44px Outfit Light page heading, four borderless 24px white KPI cards,
 * a luminous 28px .ca-atmos cerulean-to-teal Real-time Throughput panel (white semicircular gauge + 56px Outfit Light
 * numeral + white micro-bar spectrum), Revenue area + Plan donut cards, and a searchable/filterable Recent orders table
 * with live CSV export and a New order dialog.
 *
 * Uses: Navbar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, BarChart, RadialChart, DonutChart + ChartLegend,
 * Table, Badge, Avatar, Dialog, Input, FieldHelp, NativeSelect.
 * Copy to `app/orders/page.tsx` (or any route). Swap the demo arrays at the top for your data.
 */

import * as React from "react"
import {
  Bell,
  Download,
  Grid2x2,
  Plus,
  Search,
  Sparkles,
} from "lucide-react"

import { AreaChart } from "@/components/cerulean/area-chart"
import { Avatar, AvatarFallback } from "@/components/cerulean/avatar"
import { Badge } from "@/components/cerulean/badge"
import { BarChart } from "@/components/cerulean/bar-chart"
import { Button } from "@/components/cerulean/button"
import { Card } from "@/components/cerulean/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/cerulean/data-table"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cerulean/dialog"
import { ChartLegend, DonutChart, donutSegments } from "@/components/cerulean/donut-chart"
import { FieldHelp, Input, InputGroup, Label } from "@/components/cerulean/input"
import { Kbd } from "@/components/cerulean/kbd"
import { Kpi } from "@/components/cerulean/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/cerulean/navbar"
import { NativeSelect, NativeSelectOption } from "@/components/cerulean/native-select"
import { RadialChart } from "@/components/cerulean/radial-chart"
import { Segment, SegmentItem } from "@/components/cerulean/segment"

/* ---------- demo data ---------- */

type Range = "week" | "month" | "year"
type Status = "paid" | "pending" | "refunded"
type Filter = "all" | Exclude<Status, "paid">

const revenue: Record<Range, { labels: string[]; data: number[] }> = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [3820, 4410, 4060, 5230, 4880, 6120, 5740],
  },
  month: {
    labels: ["Oct 1", "Oct 5", "Oct 9", "Oct 13", "Oct 17", "Oct 21", "Oct 25", "Oct 29"],
    data: [9800, 12600, 11400, 16200, 14900, 19800, 18300, 25400],
  },
  year: {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    data: [61200, 68400, 64100, 72800, 79500, 84200, 81900, 93600, 98100, 104700, 114500, 128400],
  },
}

const throughputBars = [
  42, 58, 49, 64, 71, 62, 78, 84, 68, 74, 88, 92, 79, 86, 94, 72, 66, 81, 90, 96, 84, 77, 89, 98,
]

const plans = [
  { label: "Lifetime", value: 526 },
  { label: "Yearly", value: 347 },
  { label: "Monthly", value: 205 },
  { label: "Team", value: 128 },
  { label: "Other", value: 78 },
]

type Order = { id: string; customer: string; plan: string; status: Status; amount: string }

const seedOrders: Order[] = [
  { id: "#10482", customer: "Lena Fischer", plan: "Lifetime", status: "paid", amount: "$129.00" },
  { id: "#10481", customer: "Ken Watanabe", plan: "Yearly", status: "pending", amount: "$79.00" },
  { id: "#10480", customer: "Ana Souza", plan: "Monthly", status: "refunded", amount: "$9.99" },
  { id: "#10479", customer: "Omar Haddad", plan: "Yearly", status: "paid", amount: "$39.00" },
  { id: "#10478", customer: "Mia Chen", plan: "Lifetime", status: "paid", amount: "$99.00" },
  { id: "#10477", customer: "Jonas Weber", plan: "Monthly", status: "pending", amount: "$9.99" },
  { id: "#10476", customer: "Priya Nair", plan: "Yearly", status: "refunded", amount: "$79.00" },
]

const statusBadge: Record<Status, { label: string; variant: "success" | "warning" | "destructive" }> = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  refunded: { label: "Refunded", variant: "destructive" },
}

const navLinks = [
  { label: "Overview", href: "/" },
  { label: "Orders", href: "/orders", active: true },
  { label: "Customers", href: "/customers" },
  { label: "Assistant", href: "/assistant" },
  { label: "Settings", href: "/settings" },
]

const usd = (v: number) => (v >= 1000 ? `$${Number((v / 1000).toFixed(1))}k` : `$${v}`)
const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")

/* ---------- page ---------- */

export default function OrdersDashboard() {
  const [range, setRange] = React.useState<Range>("month")
  const [filter, setFilter] = React.useState<Filter>("all")
  const [orders, setOrders] = React.useState(seedOrders)
  const [query, setQuery] = React.useState("")
  const search = React.useRef<HTMLInputElement>(null)
  const needle = query.trim().toLowerCase()
  const rows = orders.filter(
    (o) =>
      (filter === "all" || o.status === filter) &&
      (needle === "" || `${o.id} ${o.customer} ${o.plan}`.toLowerCase().includes(needle))
  )
  const slices = donutSegments(plans)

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
    <div className="min-h-dvh bg-background text-[14px] text-foreground">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-[22px] px-[16px] pb-[36px] sm:px-[28px]">
        {/* floating capsule navigation */}
        <Navbar className="px-0">
          <NavbarBrand href="/" logo={<Grid2x2 />}>
            Cirrus Market
          </NavbarBrand>
          <NavbarLinks>
            {navLinks.map((item) => (
              <NavbarLink key={item.label} href={item.href} active={item.active}>
                {item.label}
              </NavbarLink>
            ))}
          </NavbarLinks>
          <NavbarSpacer />
          <NavbarActions>
            <Button variant="outline" size="icon" aria-label="Notifications" className="max-sm:hidden">
              <Bell />
            </Button>
            <Avatar className="size-[42px] max-sm:hidden">
              <AvatarFallback>LF</AvatarFallback>
            </Avatar>
          </NavbarActions>
          <NavbarMenu>
            {navLinks.map((item) => (
              <NavbarLink key={item.label} href={item.href} active={item.active}>
                {item.label}
              </NavbarLink>
            ))}
          </NavbarMenu>
        </Navbar>

        {/* page header */}
        <header className="flex flex-wrap items-end justify-between gap-[16px]">
          <div className="min-w-0">
            <span className="ca-micro uppercase">Workspace overview</span>
            <h1 className="ca-h1 mt-[4px] text-foreground">Orders</h1>
            <p className="mt-[4px] text-[13px] text-muted-foreground">Last 30 days · synced 3 min ago</p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-[10px] sm:w-auto">
            <InputGroup className="min-w-0 flex-1 sm:w-[240px] sm:flex-none">
              <Search aria-hidden />
              <input
                ref={search}
                placeholder="Search orders"
                aria-label="Search orders"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Kbd>⌘K</Kbd>
            </InputGroup>
            <Button variant="secondary" size="sm" className="max-sm:hidden" onClick={() => downloadCsv(rows)}>
              <Download />
              Export
            </Button>
            <NewOrder nextId={10483 + orders.length - seedOrders.length} onAdd={(o) => setOrders((list) => [o, ...list])} />
          </div>
        </header>

        {/* KPI row */}
        <section aria-label="Key numbers" className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          <Kpi label="Revenue" value="$128,400" delta="+12% vs Sep" />
          <Kpi label="Orders" value="1,284" delta="+4% vs Sep" />
          <Kpi label="Refund rate" value="1.8%" delta="+0.4% vs Sep" trend="down" />
          <Kpi label="Avg. order" value="$99.90" delta="+2% vs Sep" />
        </section>

        {/* primary bento: revenue + plan on left, atmospheric real-time telemetry panel on right */}
        <section aria-label="Performance" className="grid gap-[16px] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="grid gap-[16px]">
            <Card className="px-[22px]">
              <div className="flex flex-wrap items-center justify-between gap-[10px]">
                <div>
                  <h2 className="ca-title-l">Revenue</h2>
                  <p className="text-[12px] text-(--ca-muted-2)">Gross settled volume across all channels</p>
                </div>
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
                label="Revenue"
                data={revenue[range].data}
                labels={revenue[range].labels}
                formatValue={usd}
                yAxis
                ticks={3}
                height={180}
              />
            </Card>

            <Card className="px-[22px]">
              <div className="flex items-center justify-between gap-[10px]">
                <h2 className="ca-title-l">Orders by plan</h2>
                <Badge variant="ink">5 tiers</Badge>
              </div>
              <div className="flex flex-col items-center gap-[22px] sm:flex-row">
                <DonutChart segments={plans} caption="orders" size={132} thickness={13} />
                <ChartLegend
                  className="w-full min-w-0 flex-1"
                  items={slices.map((s) => ({ label: s.label, color: s.color, value: `${Math.round(s.percent)}%` }))}
                />
              </div>
            </Card>
          </div>

          {/* Cerulean Air signature atmospheric gradient telemetry card */}
          <Card tone="atmos" className="flex flex-col justify-between gap-[18px] px-[24px]">
            <div className="flex items-start justify-between gap-[12px]">
              <div>
                <span className="inline-flex items-center gap-[6px] rounded-full bg-white/16 px-[10px] py-[4px] text-[10px] font-medium tracking-[0.06em] text-white uppercase">
                  <Sparkles className="size-[12px]" strokeWidth={1.5} />
                  Live stream
                </span>
                <h2 className="mt-[10px] font-ca-display text-[22px] leading-[1.2] font-normal text-white">
                  Real-time throughput
                </h2>
              </div>
              <span className="font-ca-mono text-[11px] text-white/75">99.94% SLA</span>
            </div>

            <div className="flex justify-center py-[4px]">
              <RadialChart
                variant="gauge"
                surface="atmos"
                size={212}
                thickness={11}
                data={[{ label: "Settlement capacity", value: 84 }]}
                value="84%"
                caption="capacity"
              />
            </div>

            <div className="grid gap-[12px]">
              <div className="flex items-baseline justify-between gap-[12px]">
                <div>
                  <span className="block text-[12px] text-white/75">Settled / hour</span>
                  <span className="ca-num-lg block text-white">1,428</span>
                </div>
                <span className="rounded-full bg-white/16 px-[10px] py-[4px] text-[12px] text-white tabular-nums">
                  +18.4%
                </span>
              </div>
              <BarChart
                surface="atmos"
                variant="spectrum"
                data={throughputBars}
                height={68}
                highlight="last"
                aria-label="Hourly throughput micro-bar spectrum"
              />
            </div>
          </Card>
        </section>

        {/* recent orders table */}
        <Card className="gap-0 px-0 py-0">
          <div className="flex flex-wrap items-center justify-between gap-[12px] px-[22px] pt-[20px] pb-[12px]">
            <div>
              <h2 className="ca-title-l">Recent orders</h2>
              <p className="text-[12px] text-(--ca-muted-2)">{rows.length} matching records</p>
            </div>
            <Segment
              size="sm"
              aria-label="Filter orders"
              value={[filter]}
              onValueChange={(value) => value[0] && setFilter(value[0] as Filter)}
            >
              <SegmentItem value="all">All</SegmentItem>
              <SegmentItem value="pending">Pending</SegmentItem>
              <SegmentItem value="refunded">Refunded</SegmentItem>
            </Segment>
          </div>
          <Table className="max-sm:text-[13px]">
            <TableHeader>
              <TableRow>
                <TableHead className="pr-[8px] pl-[22px] sm:pr-[12px]">Order</TableHead>
                <TableHead className="px-[8px] sm:px-[12px]">Customer</TableHead>
                <TableHead className="hidden sm:table-cell">Plan</TableHead>
                <TableHead className="px-[8px] sm:px-[12px]">Status</TableHead>
                <TableHead numeric className="pr-[22px] pl-[8px] sm:pl-[12px]">
                  Amount
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((o) => (
                <TableRow key={o.id}>
                  <TableCell mono className="pr-[8px] pl-[22px] sm:pr-[12px]">
                    {o.id}
                  </TableCell>
                  <TableCell className="px-[8px] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] sm:px-[12px]">
                    <span className="flex items-center gap-[10px]">
                      <Avatar size="sm" className="max-sm:hidden">
                        <AvatarFallback>{initials(o.customer)}</AvatarFallback>
                      </Avatar>
                      {o.customer}
                    </span>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">{o.plan}</TableCell>
                  <TableCell className="px-[8px] sm:px-[12px]">
                    <Badge variant={statusBadge[o.status].variant} dot className="max-sm:px-[8px]">
                      {statusBadge[o.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell mono numeric className="pr-[22px] pl-[8px] sm:pl-[12px]">
                    {o.amount}
                  </TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-[32px] text-center text-muted-foreground">
                    No orders match.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  )
}

function downloadCsv(rows: Order[]) {
  const lines = [["Order", "Customer", "Plan", "Status", "Amount"], ...rows.map((o) => [o.id, o.customer, o.plan, o.status, o.amount])]
  const csv = lines.map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "orders.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function NewOrder({ nextId, onAdd }: { nextId: number; onAdd: (order: Order) => void }) {
  const [open, setOpen] = React.useState(false)
  const [customer, setCustomer] = React.useState("")
  const [plan, setPlan] = React.useState("Monthly")
  const [error, setError] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const prices: Record<string, string> = { Lifetime: "$129.00", Yearly: "$79.00", Monthly: "$9.99" }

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
        New order
      </DialogTrigger>
      <DialogContent size="sm">
        <form
          className="grid gap-[14px]"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (customer.trim() === "") {
              setError("Enter the customer's name.")
              field.current?.focus()
              return
            }
            onAdd({ id: `#${nextId}`, customer: customer.trim(), plan, status: "pending", amount: prices[plan] })
            setCustomer("")
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>New order</DialogTitle>
            <DialogDescription>It starts as pending until the payment clears.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-[6px]">
            <Label htmlFor="order-customer">Customer</Label>
            <Input
              ref={field}
              id="order-customer"
              required
              value={customer}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "order-customer-error" : undefined}
              onChange={(e) => {
                setCustomer(e.target.value)
                setError("")
              }}
            />
            {error && (
              <FieldHelp id="order-customer-error" error>
                {error}
              </FieldHelp>
            )}
          </div>
          <div className="grid gap-[6px]">
            <Label htmlFor="order-plan">Plan</Label>
            <NativeSelect id="order-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
              {Object.keys(prices).map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="ghost" size="sm" />}>Cancel</DialogClose>
            <Button type="submit" size="sm">
              Add order
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
