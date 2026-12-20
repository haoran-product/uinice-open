"use client"

/**
 * Landing template · Cerulean Air
 * An open sky-mist marketing page styled in Cerulean Air's airy geometry: a transparent Navbar with a centered 52px floating
 * white .ca-nav-rail capsule, a 64px Outfit Light .ca-display hero with pill CTAs, a quiet customer row, a 6-column
 * borderless 24px white bento grid paired with a luminous 28px .ca-atmos telemetry highlight card, an atmospheric CTA
 * banner, and a calm footer.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, BarChart, ChatMessage, CodeBlock.
 * Copy to `app/page.tsx` (or `app/(marketing)/page.tsx`).
 */

import * as React from "react"
import { ArrowRight, Eye, Grid2x2, Sparkles } from "lucide-react"

import { Badge } from "@/components/cerulean/badge"
import { BarChart } from "@/components/cerulean/bar-chart"
import { buttonVariants } from "@/components/cerulean/button"
import { Card } from "@/components/cerulean/card"
import { ChatMessage } from "@/components/cerulean/chat-message"
import { CodeBlock, CodeComment, CodeKeyword, CodeToken } from "@/components/cerulean/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/cerulean/data-table"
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
import { Sparkline } from "@/components/cerulean/sparkline"
import { Timeline, TimelineItem } from "@/components/cerulean/timeline"
import { cn } from "@/lib/utils"

const links = [
  { label: "Product", href: "#product", active: true },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Changelog", href: "/changelog" },
]

const customers = ["Fernway Goods", "Oak & Ember", "Little Harbor", "Juniper Row", "Sundry Supply"]

const payments: { id: string; customer: string; channel: string; status: "Paid" | "Pending" | "Refunded"; amount: string }[] = [
  { id: "#10482", customer: "Lena Fischer", channel: "Card", status: "Paid", amount: "$129.00" },
  { id: "#10481", customer: "Ken Watanabe", channel: "Bank transfer", status: "Pending", amount: "$79.00" },
  { id: "#10480", customer: "Ana Souza", channel: "Wallet", status: "Refunded", amount: "$9.99" },
]

const liveSpectrum = [38, 52, 46, 61, 58, 72, 69, 76, 84, 71, 88, 92, 79, 86, 95, 81, 89, 98]

const statusVariant = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background text-[14px] text-foreground">
      <div className="mx-auto max-w-[1280px] px-[16px] sm:px-[28px]">
        <Navbar className="px-0">
          <NavbarBrand href="/" logo={<Grid2x2 />}>
            Cirrus
          </NavbarBrand>
          <NavbarLinks>
            {links.map((l) => (
              <NavbarLink key={l.label} href={l.href} active={l.active}>
                {l.label}
              </NavbarLink>
            ))}
          </NavbarLinks>
          <NavbarSpacer />
          <NavbarActions>
            <a href="/sign-in" className={buttonVariants({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}>
              Sign in
            </a>
            <a href="/sign-up" className={buttonVariants({ variant: "ink", size: "sm" })}>
              Start free
            </a>
          </NavbarActions>
          <NavbarMenu>
            {links.map((l) => (
              <NavbarLink key={l.label} href={l.href} active={l.active}>
                {l.label}
              </NavbarLink>
            ))}
            <NavbarLink href="/sign-in">Sign in</NavbarLink>
          </NavbarMenu>
        </Navbar>

        <main className="grid gap-[40px] pb-[48px]">
          {/* hero */}
          <section className="grid justify-items-center gap-[18px] pt-[40px] pb-[12px] text-center md:pt-[64px]">
            <Badge variant="ink" dot>
              New · Automatic refunds
            </Badge>
            <h1 className="ca-display max-w-[820px] text-balance text-foreground">
              Orders, refunds and revenue in one airy workspace.
            </h1>
            <p className="max-w-[540px] text-[16px] leading-[1.55] text-muted-foreground">
              Cirrus pulls every payment into one calm table, runs your refund rules automatically, and explains each cohort with cited AI answers.
            </p>
            <div className="mt-[4px] flex flex-wrap justify-center gap-[12px]">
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

          {/* customers */}
          <section aria-label="Used by" className="flex flex-wrap justify-center gap-x-[36px] gap-y-[12px]">
            {customers.map((name) => (
              <span key={name} className="font-ca-display text-[15px] font-medium text-(--ca-muted-2)">
                {name}
              </span>
            ))}
          </section>

          {/* bento */}
          <section
            id="product"
            aria-label="Product"
            className="grid grid-cols-[minmax(0,1fr)] gap-[16px] sm:grid-cols-2 lg:grid-cols-6"
          >
            <Bento title="One table for every payment" className="sm:col-span-2 lg:col-span-4">
              <p>Card, bank transfer and wallet orders side by side. Filter by plan or channel.</p>
              <div className="overflow-hidden rounded-[16px] bg-(--ca-sunken)/55">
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
                        <TableCell mono>{p.id}</TableCell>
                        <TableCell className="hidden sm:table-cell">{p.customer}</TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">{p.channel}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant[p.status]} dot>
                            {p.status}
                          </Badge>
                        </TableCell>
                        <TableCell mono numeric>
                          {p.amount}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Bento>

            {/* atmospheric cerulean telemetry tile */}
            <Card tone="atmos" className="justify-between gap-[14px] px-[24px] sm:col-span-2 lg:col-span-2">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="inline-flex items-center gap-[5px] rounded-full bg-white/16 px-[9px] py-[3px] text-[10px] font-medium tracking-[0.06em] text-white uppercase">
                  <Sparkles className="size-[11px]" />
                  Live pulse
                </span>
                <span className="font-ca-mono text-[11px] text-white/75">99.94%</span>
              </div>
              <div>
                <span className="block text-[12px] text-white/75">Settled this month</span>
                <span className="ca-num-lg block text-white">$128.4k</span>
              </div>
              <BarChart
                surface="atmos"
                variant="spectrum"
                data={liveSpectrum}
                height={64}
                highlight="last"
                aria-label="Live settlement spectrum"
              />
            </Card>

            <Bento title="Refund rules" className="lg:col-span-2">
              <p>Within 7 days and never used: refunded in full, automatically.</p>
              <Timeline className="mt-[4px]">
                <TimelineItem active title="Bought" meta="Oct 20 · $9.99" />
                <TimelineItem active title="Not used" meta="Checked Oct 24" />
                <TimelineItem title="Refunded" meta="Automatic" />
              </Timeline>
            </Bento>

            <Bento title="Revenue at a glance" className="lg:col-span-2">
              <Kpi
                label="This month"
                value="$128,400"
                delta="+12% vs September"
                className="p-0"
              >
                <Sparkline data={[62, 68, 64, 79, 84, 82, 94, 98, 105, 115, 128]} className="h-[36px] w-full" />
              </Kpi>
            </Bento>

            <Bento title="Ask the assistant" className="lg:col-span-2">
              <div className="grid gap-[10px]">
                <ChatMessage from="user">Why are refunds up?</ChatMessage>
                <ChatMessage from="assistant">11 more than last week, mostly monthly plans.</ChatMessage>
              </div>
            </Bento>

            <Bento title="Ship in minutes" className="sm:col-span-2 lg:col-span-6">
              <div className="grid items-center gap-[16px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                <div className="grid gap-[6px]">
                  <p>One command connects your payment providers and streams every order straight into your workspace.</p>
                </div>
                <CodeBlock code={"npx cirrus init\n✓ connected cards\n✓ connected wallets"} filename="terminal" language="sh">
                  <CodeKeyword>npx</CodeKeyword> cirrus init{"\n"}
                  <CodeToken kind="added">✓ connected cards</CodeToken>
                  {"\n"}
                  <CodeComment>✓ connected wallets</CodeComment>
                </CodeBlock>
              </div>
            </Bento>
          </section>

          {/* closing atmospheric CTA banner */}
          <Card tone="atmos" className="ca-atmos-banner flex flex-col items-start justify-between gap-[18px] px-[24px] sm:flex-row sm:items-center">
            <div className="grid gap-[4px]">
              <span className="text-[10px] font-medium tracking-[0.06em] text-white/75 uppercase">Ready in two minutes</span>
              <h2 className="font-ca-display text-[26px] leading-[1.2] font-light text-white">
                Bring calm clarity to every order.
              </h2>
            </div>
            <a
              href="/sign-up"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className: "border-transparent bg-white text-foreground hover:bg-white/90 dark:text-background",
              })}
            >
              Create workspace
              <ArrowRight />
            </a>
          </Card>
        </main>

        <footer className="border-t border-border/80">
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[12px] py-[24px] text-[13px] text-muted-foreground">
            <span className="flex items-center gap-[8px] font-ca-display font-medium text-foreground">
              <span aria-hidden className="grid size-[26px] place-items-center rounded-full bg-primary text-primary-foreground [&_svg]:size-[14px]">
                <Grid2x2 />
              </span>
              Cirrus
            </span>
            <span>© 2026 Cirrus Labs</span>
            <span className="flex-1" />
            <nav aria-label="Footer" className="flex flex-wrap gap-x-[20px] gap-y-[8px]">
              {["Docs", "Pricing", "Changelog", "Privacy", "Terms"].map((l) => (
                <a
                  key={l}
                  href={`/${l.toLowerCase()}`}
                  className="inline-flex min-h-[26px] items-center rounded-full px-[6px] outline-none transition-colors hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-ring"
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

function Bento({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <Card
      className={cn(
        "min-h-[176px] content-start gap-[12px] px-[22px] [&>p]:text-[13px] [&>p]:leading-[1.45] [&>p]:text-muted-foreground",
        className
      )}
    >
      <h2 className="ca-title-l">{title}</h2>
      {children}
    </Card>
  )
}
