"use client"

/**
 * Dashboard template · Sage Botanica
 * Botanical Orders back office resting directly on the open `.sb-botanical-canvas` paper: a flat 244px
 * Sidebar, 46px Sage Botanica search bar, two `.sb-canopy-tile` leaf-cut KPIs paired with sage-wash KPIs,
 * a revenue AreaChart with Week/Month/Year segment switch, a plan DonutChart on sage-leaf wash, a flat 14px
 * Recent orders table, and a 28px-rounded `.sb-dock` mobile navigation bar.
 *
 * Uses: Sidebar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend, Table, Badge, Avatar,
 * Dialog, Input, FieldHelp, NativeSelect.
 */

import * as React from "react"
import {
  BarChart3,
  Download,
  House,
  MessageSquare,
  Package,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react"

import { AreaChart } from "@/components/sage/area-chart"
import { Avatar, AvatarFallback } from "@/components/sage/avatar"
import { Badge } from "@/components/sage/badge"
import { Button } from "@/components/sage/button"
import { Card } from "@/components/sage/card"
import { ChartLegend, DonutChart, donutSegments } from "@/components/sage/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/sage/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/sage/input"
import { Kbd } from "@/components/sage/kbd"
import { Kpi } from "@/components/sage/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/sage/native-select"
import { Segment, SegmentItem } from "@/components/sage/segment"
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
} from "@/components/sage/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/sage/data-table"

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

const nav = [
  { label: "Overview", href: "/", icon: <House /> },
  { label: "Orders", href: "/orders", icon: <Package />, count: 12, active: true },
  { label: "Customers", href: "/customers", icon: <Users /> },
  { label: "Reports", href: "/reports", icon: <BarChart3 /> },
  { label: "Assistant", href: "/assistant", icon: <MessageSquare /> },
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
    <SidebarProvider>
      <div className="sb-botanical-canvas grid min-h-dvh grid-cols-[minmax(0,1fr)] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)]">
        <Sidebar className="md:sticky md:top-0 md:h-dvh">
          <SidebarHeader name="Marlo Market" caption="Botanical studio" logo="M" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              {nav.map((item) => (
                <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                  {item.label}
                </SidebarItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarItem href="/settings" icon={<Settings />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Lena Fischer" email="lena@marlo.shop" />
        </Sidebar>

        <main className="min-w-0 px-[19px] pt-[20px] pb-[96px] sm:px-[28px] sm:py-[26px]">
          <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,1fr)] content-start gap-[20px]">
            {/* header */}
            <header className="flex flex-wrap items-center gap-[14px]">
              <SidebarTrigger className="-ml-1" />
              <div className="min-w-0">
                <p className="sb-kicker">Last 30 days · updated 3 min ago</p>
                <h1 className="mt-[4px] font-sb-display text-[26px] leading-[31px] font-semibold tracking-[-0.02em] sm:text-[32px] sm:leading-[38px]">
                  Orders
                </h1>
              </div>
              <span className="flex-1" />
              <div className="flex w-full flex-wrap items-center gap-[10px] sm:w-auto">
                <InputGroup className="min-w-0 flex-1 sm:w-[244px] sm:flex-none">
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

            {/* KPIs */}
            <section aria-label="Key numbers" className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              <Kpi tone="gold" label="Revenue" value="$128,400" delta="+12% vs Sep" />
              <Kpi tone="gold" label="Orders" value="1,284" delta="+4% vs Sep" />
              <Kpi label="Refund rate" value="1.8%" delta="+0.4% vs Sep" trend="down" />
              <Kpi label="Avg. order" value={<>$99<span className="sb-cents">.90</span></>} delta="+2% vs Sep" />
            </section>

            {/* charts */}
            <div className="grid gap-[16px] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
              <Card className="gap-[14px] p-[19px]">
                <div className="flex flex-wrap items-center gap-[12px]">
                  <div className="min-w-0 flex-1">
                    <p className="sb-spec-label">Botanical ledger</p>
                    <h2 className="mt-[2px] font-sb-display text-[17px] leading-[22px] font-semibold tracking-[-0.015em]">
                      Revenue
                    </h2>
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
                  height={172}
                />
              </Card>

              <Card tone="leaf" className="gap-[14px] p-[19px]">
                <div>
                  <p className="sb-spec-label">Plan mix</p>
                  <h2 className="mt-[2px] font-sb-display text-[17px] leading-[22px] font-semibold tracking-[-0.015em]">
                    By plan
                  </h2>
                </div>
                <div className="flex flex-1 flex-wrap items-center gap-[20px]">
                  <DonutChart segments={plans} caption="orders" size={132} thickness={20} />
                  <ChartLegend
                    className="min-w-[140px] flex-1"
                    items={slices.map((s) => ({ label: s.label, color: s.color, value: `${Math.round(s.percent)}%` }))}
                  />
                </div>
              </Card>
            </div>

            {/* recent orders */}
            <Card className="gap-0 overflow-hidden p-0">
              <div className="flex flex-wrap items-center gap-[12px] border-b border-(--sb-vein) px-[19px] py-[16px]">
                <div className="min-w-0 flex-1">
                  <p className="sb-spec-label">Fulfillment queue</p>
                  <h2 className="mt-[2px] font-sb-display text-[17px] leading-[22px] font-semibold tracking-[-0.015em] whitespace-nowrap">
                    Recent orders
                  </h2>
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
                    <TableHead className="pr-[8px] pl-[19px] sm:pr-[12px]">Order</TableHead>
                    <TableHead className="px-[8px] sm:px-[12px]">Customer</TableHead>
                    <TableHead className="hidden sm:table-cell">Plan</TableHead>
                    <TableHead className="px-[8px] sm:px-[12px]">Status</TableHead>
                    <TableHead numeric className="pr-[19px] pl-[8px] sm:pl-[12px]">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell mono className="pr-[8px] pl-[19px] sm:pr-[12px]">
                        {o.id}
                      </TableCell>
                      <TableCell className="px-[8px] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] sm:px-[12px]">
                        <span className="flex items-center gap-[10px]">
                          <Avatar size="sm" className="max-sm:hidden">
                            <AvatarFallback>{initials(o.customer)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{o.customer}</span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden text-(--sb-mist) sm:table-cell">{o.plan}</TableCell>
                      <TableCell className="px-[8px] sm:px-[12px]">
                        <Badge variant={statusBadge[o.status].variant} dot>
                          {statusBadge[o.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell mono numeric className="pr-[19px] pl-[8px] font-semibold sm:pl-[12px]">
                        {o.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                  {rows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="py-[32px] text-center text-(--sb-mist)">
                        No orders match.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </div>
        </main>

        {/* Sage Botanica mobile dock */}
        <nav
          aria-label="Mobile navigation"
          className="sb-dock fixed inset-x-0 bottom-0 z-20 flex h-[68px] items-center justify-around px-[19px] md:hidden"
        >
          {nav.slice(0, 4).map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className="relative grid place-items-center gap-[4px] px-[12px] py-[8px] text-(--sb-mist) aria-[current=page]:text-(--sb-brand-text) [&_svg]:size-[20px] [&_svg]:stroke-[1.5]"
            >
              {item.icon}
              <span className="sr-only">{item.label}</span>
              {item.active && (
                <span aria-hidden className="h-[3px] w-[7px] rounded-full bg-foreground" />
              )}
            </a>
          ))}
        </nav>
      </div>
    </SidebarProvider>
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
