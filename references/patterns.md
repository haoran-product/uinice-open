# Page patterns

Five patterns that come up in almost every product. Every UINice system ships the same component names, so the code works with any of them.
Copy the code, rename the data, keep the structure. For whole pages, also look at `systems/<slug>/templates/`.

Imports are written `@/components/<dir>/`. Replace `<dir>` with the folder name in `systems/<slug>/README.md`. Change the `@/` alias if the project uses another.

---

## 1 · Sign-in

A centred card on the grey background. One primary button. Errors sit under the field, in words.

```tsx
import { Button } from "@/components/<dir>/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/<dir>/card"
import { FieldHelp, Input, Label } from "@/components/<dir>/input"

export function SignIn({ error }: { error?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-4">
      <Card className="w-full max-w-[380px]">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use your work email.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3.5">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" placeholder="lena@atelier.studio" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" placeholder="At least 8 characters"
                aria-invalid={!!error} aria-describedby={error ? "password-help" : undefined} />
              {error && <FieldHelp id="password-help">{error}</FieldHelp>}
            </div>
            <Button type="submit" className="w-full">Sign in</Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center text-xs text-muted-foreground">
          No account?&nbsp;<Button variant="link" size="xs">Create one</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
```

Rules this follows: one primary; inputs keep the system's own height and radius; no logo gradient, no coloured header.

---

## 2 · Empty state

When a list has no rows yet. One icon, one line, one action — not a sad illustration.

```tsx
import { Package } from "lucide-react"
import { Button } from "@/components/<dir>/button"
import { EmptyState } from "@/components/<dir>/empty-state"

<EmptyState
  icon={<Package />}
  title="No orders yet"
  description="New orders show up here as soon as a customer pays."
  action={<Button size="sm">Import orders</Button>}
/>
```

Use the same `EmptyState` for "no search results" with a `secondary` action like "Clear filters".

---

## 3 · Filtered table

The most common workbench screen: title, search, a Segment for status, a table with mono numbers and status badges, and one primary action in the header.

```tsx
"use client"
import * as React from "react"
import { Plus, Search } from "lucide-react"
import { Badge } from "@/components/<dir>/badge"
import { Button } from "@/components/<dir>/button"
import { Card } from "@/components/<dir>/card"
import { DataGrid, type DataGridColumn } from "@/components/<dir>/data-grid"
import { EmptyState } from "@/components/<dir>/empty-state"
import { InputGroup } from "@/components/<dir>/input"
import { Segment, SegmentItem } from "@/components/<dir>/segment"

type Status = "paid" | "pending" | "refunded"
type Order = { id: string; customer: string; status: Status; amount: number; date: string }

const status: Record<Status, { label: string; variant: "success" | "warning" | "destructive" }> = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  refunded: { label: "Refunded", variant: "destructive" },
}

const columns: DataGridColumn<Order>[] = [
  { id: "id", header: "Order", accessor: (o) => o.id, mono: true, sortable: true },
  { id: "customer", header: "Customer", accessor: (o) => o.customer, sortable: true },
  { id: "status", header: "Status", cell: (o) => <Badge variant={status[o.status].variant} dot>{status[o.status].label}</Badge> },
  { id: "amount", header: "Amount", accessor: (o) => o.amount, cell: (o) => `$${o.amount.toFixed(2)}`, mono: true, numeric: true, sortable: true },
  { id: "date", header: "Date", accessor: (o) => o.date, mono: true, sortable: true },
]

export function Orders({ orders }: { orders: Order[] }) {
  const [filter, setFilter] = React.useState<"all" | Status>("all")
  const [q, setQ] = React.useState("")
  const rows = orders.filter((o) => (filter === "all" || o.status === filter) && o.customer.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="grid gap-5">
      <header className="flex items-start gap-3">
        <div className="flex-1">
          <h1 className="text-[22px] leading-[30px] font-semibold tracking-tight">Orders</h1>
          <p className="text-[12.5px] text-muted-foreground">{orders.length} orders this month</p>
        </div>
        <Button><Plus />New order</Button>
      </header>
      <Card className="gap-0 py-0">
        <div className="flex flex-wrap items-center gap-2.5 px-4 py-3">
          <InputGroup className="max-w-[260px]">
            <Search aria-hidden />
            <input aria-label="Search customers" placeholder="Search customers" value={q} onChange={(e) => setQ(e.target.value)} />
          </InputGroup>
          <span className="flex-1" />
          <Segment size="sm" aria-label="Filter by status" value={[filter]} onValueChange={(v) => v[0] && setFilter(v[0] as typeof filter)}>
            <SegmentItem value="all">All</SegmentItem>
            <SegmentItem value="paid">Paid</SegmentItem>
            <SegmentItem value="pending">Pending</SegmentItem>
            <SegmentItem value="refunded">Refunded</SegmentItem>
          </Segment>
        </div>
        <DataGrid columns={columns} rows={rows} getRowId={(o) => o.id} selectable pageSize={10}
          empty={<EmptyState icon={<Search />} title="No matching orders" description="Try another status or name."
            action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setFilter("all") }}>Clear filters</Button>} />} />
      </Card>
    </div>
  )
}
```

Opening a row's details: put them in a `Sheet` (`side="right"`), not a new page. Bulk actions on selected rows: `ActionBar`.

---

## 4 · Settings form

Sections with a 240px description column on the left, fields on the right, a Cancel / Save footer. Do not rebuild it — copy `systems/<slug>/templates/settings/page.tsx` and keep its `Section` helper:

```tsx
<Section title="Workspace" description="Shown on invites and invoices.">
  <div>
    <Label htmlFor="ws-name">Name</Label>
    <Input id="ws-name" value={name} onChange={(e) => setName(e.target.value)} />
  </div>
</Section>
```

- Choices with a price or explanation → `RadioCards`. On/off → `Switch` in a label row. Long lists of on/off rows → `CellGroup` + `CellSwitch`.
- Save is the one primary. Cancel is `ghost`. Saving shows a `toast`, not an alert.

---

## 5 · Confirm delete

Never a big red button in the middle of a form. A danger zone at the bottom, and a dialog that makes the user type the name.
The full working version is `DeleteWorkspace` in `systems/<slug>/templates/settings/page.tsx`. The shape:

```tsx
<Alert variant="destructive">
  <AlertTitle>Delete workspace</AlertTitle>
  <AlertDescription>All orders and settings go with it.</AlertDescription>
  <AlertAction>
    <Dialog>
      <DialogTrigger render={<Button type="button" variant="destructive" size="sm" />}>Delete</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Delete Atelier Shop?</DialogTitle>
          <DialogDescription>You can restore it within 30 days.</DialogDescription>
        </DialogHeader>
        {/* a Label + Input: "Type Atelier Shop to confirm" */}
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
          <Button variant="destructive" size="sm" disabled={typed !== "Atelier Shop"}>Delete workspace</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </AlertAction>
</Alert>
```

Small, reversible deletes (one row in a list) skip the dialog: delete at once and offer Undo in a `toast`.
