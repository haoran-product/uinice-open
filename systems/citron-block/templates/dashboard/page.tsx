"use client"

/**
 * Dashboard template · Citron Block
 * Neo-brutal "Orders" back office built from Citron Block's spec-calibrated geometry: a 240px
 * bordered Sidebar and a `.cb-slab` work panel on cream paper (`bg-background`), 12px apart,
 * both framed with 2px solid black edges and 4px hard offset shadows. Features 40px controls,
 * two citron-yellow hero KPIs, a 2px-ruled revenue AreaChart + plan DonutChart, and a square-cut
 * Table with a 48px citron header bar, live search (⌘K), CSV export, and New Order modal.
 *
 * Uses: Sidebar, Button, InputGroup, Kbd, Kpi, Card, Segment, AreaChart, DonutChart + ChartLegend, Table, Badge, Avatar,
 * Dialog, Input, FieldHelp, NativeSelect.
 * Copy to `app/orders/page.tsx` (or any route). Below md the sidebar becomes a drawer opened by <SidebarTrigger />.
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

import { AreaChart } from "@/components/citron/area-chart"
import { Avatar, AvatarFallback } from "@/components/citron/avatar"
import { Badge } from "@/components/citron/badge"
import { Button } from "@/components/citron/button"
import { Card } from "@/components/citron/card"
import { ChartLegend, DonutChart, donutSegments } from "@/components/citron/donut-chart"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/citron/dialog"
import { FieldHelp, Input, InputGroup, Label } from "@/components/citron/input"
import { Kbd } from "@/components/citron/kbd"
import { Kpi } from "@/components/citron/kpi"
import { NativeSelect, NativeSelectOption } from "@/components/citron/native-select"
import { Segment, SegmentItem } from "@/components/citron/segment"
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
} from "@/components/citron/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/citron/data-table"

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
      <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[12px] bg-background text-[14px] text-ink md:grid-cols-[var(--cb-sidebar-w)_minmax(0,1fr)] md:p-[12px]">
        <Sidebar className="md:sticky md:top-[12px] md:h-[calc(100dvh-24px)]">
          <SidebarHeader name="Marlo Market" caption="Pro workspace" logo="M" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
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
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarItem href="/settings" icon={<Settings />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Lena Fischer" email="lena@marlo.shop" />
        </Sidebar>

        <main className="min-w-0 p-[12px] md:p-0">
          <div className="cb-block grid min-h-[calc(100dvh-24px)] grid-cols-[minmax(0,1fr)] content-start gap-[18px] bg-paper p-[16px] sm:px-[28px] sm:py-[24px]">
            {/* header */}
            <header className="flex flex-wrap items-center gap-[12px] border-b-2 border-border pb-[16px]">
              <SidebarTrigger className="-ml-[4px]" />
              <div className="min-w-0">
                <h1 className="text-[28px] leading-[32px] font-extrabold tracking-[-0.03em] text-ink">
                  Orders
                </h1>
                <p className="cb-kicker mt-[4px] text-ink-dim">Last 30 days · updated 3 min ago</p>
              </div>
              <span className="flex-1" />
              <div className="flex w-full items-center gap-[10px] sm:w-auto">
                <InputGroup className="h-(--cb-h-sm) min-w-0 flex-1 sm:w-[228px] sm:flex-none">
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
                <Button
                  variant="secondary"
                  size="sm"
                  className="max-sm:hidden"
                  onClick={() => downloadCsv(rows)}
                >
                  <Download />
                  Export
                </Button>
                <NewOrder
                  nextId={10483 + orders.length - seedOrders.length}
                  onAdd={(o) => setOrders((list) => [o, ...list])}
                />
              </div>
            </header>

            {/* KPIs */}
            <section aria-label="Key numbers" className="grid grid-cols-2 gap-[14px] lg:grid-cols-4">
              <Kpi tone="gold" label="Revenue" value="$128,400" delta="+12% vs Sep" />
              <Kpi tone="gold" label="Orders" value="1,284" delta="+4% vs Sep" />
              <Kpi label="Refund rate" value="1.8%" delta="+0.4% vs Sep" trend="down" />
              <Kpi
                label="Avg. order"
                value={
                  <>
                    $99<span className="cb-cents">.90</span>
                  </>
                }
                delta="+2% vs Sep"
              />
            </section>

            {/* charts */}
            <div className="grid gap-[14px] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <Card className="gap-[14px] p-[20px]">
                <div className="flex flex-wrap items-center gap-[10px]">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[16px] leading-[22px] font-bold tracking-[-0.02em] text-ink">
                      Revenue
                    </h2>
                    <p className="cb-kicker mt-[2px] text-ink-dim">Gross order intake</p>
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
                  height={168}
                />
              </Card>

              <Card className="gap-[14px] p-[20px]">
                <div className="border-b-2 border-border pb-[10px]">
                  <h2 className="text-[16px] leading-[22px] font-bold tracking-[-0.02em] text-ink">
                    By plan
                  </h2>
                  <p className="cb-kicker mt-[2px] text-ink-dim">Active mix</p>
                </div>
                <div className="flex flex-1 items-center gap-[18px]">
                  <DonutChart segments={plans} caption="orders" size={132} thickness={22} />
                  <ChartLegend
                    className="min-w-0 flex-1"
                    items={slices.map((s) => ({
                      label: s.label,
                      color: s.color,
                      value: `${Math.round(s.percent)}%`,
                    }))}
                  />
                </div>
              </Card>
            </div>

            {/* recent orders */}
            <Card className="gap-0 overflow-hidden p-0">
              <div className="flex flex-wrap items-center gap-[12px] border-b-2 border-border bg-paper-alt px-[20px] py-[14px]">
                <div className="min-w-0 flex-1">
                  <h2 className="text-[16px] leading-[22px] font-bold tracking-[-0.02em] whitespace-nowrap text-ink">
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
              <Table className="border-0 shadow-none max-sm:text-[13px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="pr-[6px] pl-[20px] sm:pr-[14px]">Order</TableHead>
                    <TableHead className="px-[6px] sm:px-[14px]">Customer</TableHead>
                    <TableHead className="hidden sm:table-cell">Plan</TableHead>
                    <TableHead className="px-[6px] sm:px-[14px]">Status</TableHead>
                    <TableHead numeric className="pr-[20px] pl-[6px] sm:pl-[14px]">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell mono className="pr-[6px] pl-[20px] font-bold sm:pr-[14px]">
                        {o.id}
                      </TableCell>
                      <TableCell className="px-[6px] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] sm:px-[14px]">
                        <span className="flex items-center gap-[10px]">
                          <Avatar size="sm" className="max-sm:hidden">
                            <AvatarFallback>{initials(o.customer)}</AvatarFallback>
                          </Avatar>
                          <span className="font-bold">{o.customer}</span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden text-ink-dim sm:table-cell">{o.plan}</TableCell>
                      <TableCell className="px-[6px] sm:px-[14px]">
                        <Badge variant={statusBadge[o.status].variant} dot className="max-sm:px-[8px]">
                          {statusBadge[o.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell mono numeric className="pr-[20px] pl-[6px] font-bold sm:pl-[14px]">
                        {o.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                  {rows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="cb-kicker py-[32px] text-center text-ink-dim">
                        No orders match.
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

function downloadCsv(rows: Order[]) {
  const lines = [
    ["Order", "Customer", "Plan", "Status", "Amount"],
    ...rows.map((o) => [o.id, o.customer, o.plan, o.status, o.amount]),
  ]
  const csv = lines
    .map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(","))
    .join("\n")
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
            onAdd({
              id: `#${nextId}`,
              customer: customer.trim(),
              plan,
              status: "pending",
              amount: prices[plan],
            })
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
            <DialogClose render={<Button type="button" variant="secondary" size="sm" />}>
              Cancel
            </DialogClose>
            <Button type="submit" size="sm">
              Add order
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
