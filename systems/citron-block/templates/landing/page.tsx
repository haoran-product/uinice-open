"use client"

/**
 * Landing template · Citron Block
 * Neo-brutal marketing page for "Marlo" inside a single `.cb-slab` framed panel on cream paper:
 * solid 2px-ruled Navbar, uppercase `.cb-display` poster hero with 44px lg sink buttons, a
 * signature citron-yellow `.cb-marquee` customer ticker bar (border-y-2 border-border), a 6-column
 * bento of live 2px-bordered components (citron-headed Table, square-node Timeline, citron KPI +
 * Sparkline, ChatMessage exchange, CodeBlock), and a bold 2px-ruled footer.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, ChatMessage, CodeBlock.
 * Copy to `app/page.tsx` (or `app/(marketing)/page.tsx`).
 */

import * as React from "react"
import { ArrowRight, Eye, Grid2x2 } from "lucide-react"

import { Badge } from "@/components/citron/badge"
import { buttonVariants } from "@/components/citron/button"
import { Card } from "@/components/citron/card"
import { ChatMessage } from "@/components/citron/chat-message"
import { CodeBlock, CodeComment, CodeKeyword, CodeToken } from "@/components/citron/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/citron/data-table"
import { Kpi } from "@/components/citron/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/citron/navbar"
import { Sparkline } from "@/components/citron/sparkline"
import { Timeline, TimelineItem } from "@/components/citron/timeline"
import { cn } from "@/lib/utils"

const links = [
  { label: "Product", href: "#product" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Changelog", href: "/changelog" },
]

const customers = ["Fernway Goods", "Oak & Ember", "Little Harbor", "Juniper Row", "Sundry Supply"]

const payments: {
  id: string
  customer: string
  channel: string
  status: "Paid" | "Pending" | "Refunded"
  amount: string
}[] = [
  { id: "#10482", customer: "Lena Fischer", channel: "Card", status: "Paid", amount: "$129.00" },
  { id: "#10481", customer: "Ken Watanabe", channel: "Bank transfer", status: "Pending", amount: "$79.00" },
  { id: "#10480", customer: "Ana Souza", channel: "Wallet", status: "Refunded", amount: "$9.99" },
]

const statusVariant = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background p-[12px] text-[14px] text-ink">
      <div className="cb-block min-h-[calc(100dvh-24px)] overflow-hidden bg-paper">
        <Navbar>
          <NavbarBrand href="/" logo={<Grid2x2 />}>
            Marlo
          </NavbarBrand>
          <NavbarLinks>
            {links.map((l) => (
              <NavbarLink key={l.label} href={l.href}>
                {l.label}
              </NavbarLink>
            ))}
          </NavbarLinks>
          <NavbarSpacer />
          <NavbarActions>
            <a
              href="/sign-in"
              className={buttonVariants({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}
            >
              Sign in
            </a>
            <a href="/sign-up" className={buttonVariants({ variant: "secondary", size: "sm" })}>
              Start free
            </a>
          </NavbarActions>
          <NavbarMenu>
            {links.map((l) => (
              <NavbarLink key={l.label} href={l.href}>
                {l.label}
              </NavbarLink>
            ))}
            <NavbarLink href="/sign-in">Sign in</NavbarLink>
          </NavbarMenu>
        </Navbar>

        <main>
          {/* hero */}
          <section className="grid justify-items-center gap-[20px] px-[20px] pt-[56px] pb-[56px] text-center md:px-[44px] md:pt-[76px] md:pb-[64px]">
            <Badge variant="ink">New · Automatic refunds</Badge>
            <h1 className="cb-display max-w-[920px] text-[48px] text-balance sm:text-[78px]">
              Orders, refunds and revenue in one place.
            </h1>
            <p className="max-w-[540px] text-[18px] leading-[28px] font-medium text-ink-dim">
              Marlo pulls every order into one table, runs your refund rules for you, and an assistant explains each payment.
            </p>
            <div className="flex flex-wrap justify-center gap-[12px] pt-[4px]">
              <a href="/sign-up" className={buttonVariants({ size: "lg" })}>
                Start free
                <ArrowRight />
              </a>
              <a href="#product" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                <Eye />
                Live demo
              </a>
            </div>
          </section>

          {/* signature neo-brutal marquee band */}
          <section aria-label="Used by" className="cb-marquee bg-primary py-[14px] text-primary-foreground">
            <div className="flex flex-wrap items-center justify-center gap-x-[32px] gap-y-[10px] px-[20px]">
              {customers.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-[10px] font-cb-mono text-[13px] font-bold tracking-[0.08em] uppercase text-primary-foreground"
                >
                  <span aria-hidden className="size-[8px] border-2 border-border bg-card" />
                  {name}
                </span>
              ))}
            </div>
          </section>

          {/* bento */}
          <section
            id="product"
            aria-label="Product"
            className="grid grid-cols-[minmax(0,1fr)] gap-[16px] px-[20px] py-[48px] sm:grid-cols-2 md:px-[44px] lg:grid-cols-6"
          >
            <Bento
              kicker="01 · Ledger"
              title="One table for every payment"
              className="sm:col-span-2 lg:col-span-4"
            >
              <p>Card, bank transfer and wallet orders side by side. Filter by plan or channel.</p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="hidden sm:table-cell">Customer</TableHead>
                    <TableHead className="hidden md:table-cell">Channel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead numeric>Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell mono className="font-bold">
                        {p.id}
                      </TableCell>
                      <TableCell className="hidden font-bold sm:table-cell">{p.customer}</TableCell>
                      <TableCell className="hidden text-ink-dim md:table-cell">{p.channel}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[p.status]} dot>
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell mono numeric className="font-bold">
                        {p.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Bento>

            <Bento kicker="02 · Rules" title="Refund rules" className="lg:col-span-2">
              <p>Within 7 days and never used: refunded in full, automatically.</p>
              <Timeline className="mt-[4px]">
                <TimelineItem active title="Bought" meta="Oct 20 · $9.99" />
                <TimelineItem active title="Not used" meta="Checked Oct 24" />
                <TimelineItem title="Refunded" meta="Automatic" />
              </Timeline>
            </Bento>

            <Bento kicker="03 · Metric" title="Revenue at a glance" className="lg:col-span-2">
              <Kpi
                tone="gold"
                label="This month"
                value="$128,400"
                delta="+12% vs September"
                className="shadow-cb-tight"
              >
                <Sparkline
                  data={[62, 68, 64, 79, 84, 82, 94, 98, 105, 115, 128]}
                  color="var(--cb-on-citron)"
                  className="h-[38px] w-full"
                />
              </Kpi>
            </Bento>

            <Bento kicker="04 · Copilot" title="Ask the assistant" className="lg:col-span-2">
              <div className="grid gap-[10px]">
                <ChatMessage from="user">Why are refunds up?</ChatMessage>
                <ChatMessage from="assistant">
                  11 more than last week, mostly monthly plans.
                </ChatMessage>
              </div>
            </Bento>

            <Bento
              kicker="05 · CLI"
              title="Ship in minutes"
              className="sm:col-span-2 lg:col-span-2"
            >
              <p>One command connects your payment providers.</p>
              <CodeBlock
                filename="terminal"
                code={"npx marlo init\n✓ connected cards\n✓ connected wallets"}
              >
                <CodeKeyword>npx</CodeKeyword> marlo init{"\n"}
                <CodeToken kind="added">✓ connected cards</CodeToken>
                {"\n"}
                <CodeComment>✓ connected wallets</CodeComment>
              </CodeBlock>
            </Bento>
          </section>
        </main>

        <footer className="border-t-2 border-border bg-paper-alt">
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[12px] px-[20px] py-[22px] text-[13px] font-medium text-ink-dim md:px-[44px]">
            <span className="flex items-center gap-[10px] font-extrabold text-ink">
              <span
                aria-hidden
                className="cb-frame grid size-[28px] place-items-center bg-primary text-primary-foreground [&_svg]:size-[15px]"
              >
                <Grid2x2 strokeWidth={2.4} />
              </span>
              Marlo
            </span>
            <span className="font-cb-mono text-[11px] uppercase">© 2026 Marlo Labs</span>
            <span className="flex-1" />
            <nav aria-label="Footer" className="flex flex-wrap gap-x-[20px] gap-y-[8px]">
              {["Docs", "Pricing", "Changelog", "Privacy", "Terms"].map((l) => (
                <a
                  key={l}
                  href={`/${l.toLowerCase()}`}
                  className="inline-flex min-h-[28px] items-center rounded-(--cb-radius) px-[4px] font-bold text-ink-dim transition-colors outline-none hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {l}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </div>
  )
}

function Bento({
  kicker,
  title,
  className,
  children,
}: {
  kicker: string
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card
      className={cn(
        "min-h-[180px] content-start gap-[12px] p-[22px] [&>p]:text-[13px] [&>p]:leading-[20px] [&>p]:text-ink-dim",
        className
      )}
    >
      <div className="grid gap-[2px]">
        <span className="cb-kicker text-ink-dim">{kicker}</span>
        <h2 className="text-[17px] leading-[22px] font-extrabold tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </div>
      {children}
    </Card>
  )
}
