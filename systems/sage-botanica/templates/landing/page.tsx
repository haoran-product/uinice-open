"use client"

/**
 * Landing template · Sage Botanica
 * Botanical marketing showcase on `.sb-botanical-canvas`: Navbar with 32×2px active stem indicator,
 * asymmetric 41px leaf-cut hero banner (`.sb-leaf-cut`) pairing Outfit display headlines with a 3-column
 * botanical spec triad and 54px primary CTA bar, a warm-clay promo strip (`.sb-clay-banner`), customer strip,
 * 6-column flat 14px component bento, and clean `--sb-vein` footer.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, ChatMessage, CodeBlock.
 */

import * as React from "react"
import { ArrowRight, Clock3, Eye, Leaf, ShieldCheck, Sparkles } from "lucide-react"

import { Badge } from "@/components/sage/badge"
import { buttonVariants } from "@/components/sage/button"
import { Card } from "@/components/sage/card"
import { ChatMessage } from "@/components/sage/chat-message"
import { CodeBlock, CodeComment, CodeKeyword, CodeToken } from "@/components/sage/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/sage/data-table"
import { Kpi } from "@/components/sage/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/sage/navbar"
import { Sparkline } from "@/components/sage/sparkline"
import { Timeline, TimelineItem } from "@/components/sage/timeline"
import { cn } from "@/lib/utils"

const links = [
  { label: "Product", href: "#product", active: true },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Changelog", href: "/changelog" },
]

const customers = ["Fernway Goods", "Oak & Ember", "Little Harbor", "Juniper Row", "Sundry Supply"]

const specs = [
  { icon: <Clock3 />, label: "SETTLEMENT", value: "Under 2 min" },
  { icon: <ShieldCheck />, label: "REFUND RULES", value: "Automatic 7d" },
  { icon: <Sparkles />, label: "ASSISTANT", value: "Live SQL" },
]

const payments: { id: string; customer: string; channel: string; status: "Paid" | "Pending" | "Refunded"; amount: string }[] = [
  { id: "#10482", customer: "Lena Fischer", channel: "Card", status: "Paid", amount: "$129.00" },
  { id: "#10481", customer: "Ken Watanabe", channel: "Bank transfer", status: "Pending", amount: "$79.00" },
  { id: "#10480", customer: "Ana Souza", channel: "Wallet", status: "Refunded", amount: "$9.99" },
]

const statusVariant = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const

export default function LandingPage() {
  return (
    <div className="sb-botanical-canvas min-h-dvh text-[14px] text-foreground">
      <Navbar>
        <NavbarBrand href="/" logo={<Leaf />}>
          Marlo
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
          <a href="/sign-up" className={buttonVariants({ size: "sm" })}>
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

      <main className="mx-auto grid max-w-[1200px] gap-[28px] px-[19px] pt-[24px] pb-[48px] sm:px-[28px] md:pt-[34px]">
        {/* asymmetric leaf-cut hero */}
        <section className="sb-leaf-cut relative overflow-hidden bg-(--sb-leaf) px-[22px] py-[34px] sm:px-[44px] sm:py-[52px]">
          <div className="relative z-10 grid gap-[24px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
            <div className="grid content-start gap-[18px]">
              <Badge variant="ink">New · Automatic refunds</Badge>
              <h1 className="sb-display max-w-[740px] text-[35px] leading-[42px] text-balance sm:text-[56px] sm:leading-[62px]">
                Orders, refunds and revenue in one calm ledger.
              </h1>
              <p className="max-w-[520px] text-[15px] leading-[24px] text-(--sb-leaf-ink)/80">
                Marlo pulls every order into one flat table, executes your refund policy automatically, and explains each payout in plain English.
              </p>
              <div className="flex flex-wrap items-center gap-[12px] pt-[4px]">
                <a href="/sign-up" className={buttonVariants({ size: "lg" })}>
                  Start free
                  <ArrowRight />
                </a>
                <a href="#product" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  <Eye />
                  Live demo
                </a>
              </div>
            </div>

            {/* Sage Botanica botanical spec triad + canopy metric card */}
            <div className="grid gap-[14px]">
              <Kpi
                tone="gold"
                label="Monthly settled"
                value="$128,400"
                delta="+12% vs September"
              />
              <div className="grid grid-cols-3 gap-[10px] rounded-[14px] bg-card/90 px-[16px] py-[14px]">
                {specs.map((spec) => (
                  <div key={spec.label} className="grid gap-[4px]">
                    <span className="text-(--sb-brand-text) [&_svg]:size-[18px] [&_svg]:stroke-[1.5]">
                      {spec.icon}
                    </span>
                    <span className="sb-spec-label">{spec.label}</span>
                    <span className="font-sb-display text-[13px] font-semibold leading-none text-(--sb-brand-text)">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* warm clay promo banner (echoes Sage Botanica's terracotta strip) */}
        <section
          aria-label="Workspace offer"
          className="sb-clay-banner flex flex-wrap items-center justify-between gap-[16px] px-[22px] py-[18px] sm:px-[28px]"
        >
          <div className="grid gap-[4px]">
            <p className="sb-kicker text-(--sb-clay-ink)">Zero-config refund guard</p>
            <p className="font-sb-display text-[17px] leading-[22px] font-semibold text-(--sb-clay-ink)">
              Connect cards, bank transfers and wallets with one CLI command — free for your first 1,000 orders.
            </p>
          </div>
          <a href="#product" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            Explore components
            <ArrowRight />
          </a>
        </section>

        {/* customers */}
        <section aria-label="Used by" className="flex flex-wrap items-center justify-center gap-x-[36px] gap-y-[12px] py-[4px]">
          {customers.map((name) => (
            <span key={name} className="font-sb-display text-[15px] font-semibold tracking-[-0.01em] text-(--sb-mist)">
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
            <div className="overflow-hidden rounded-[14px] border border-(--sb-vein) bg-card">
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
                      <TableCell className="hidden text-(--sb-mist) md:table-cell">{p.channel}</TableCell>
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

          <Bento title="Refund rules" tone="leaf" className="lg:col-span-2">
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
              className="border-0 bg-transparent p-0"
            >
              <Sparkline data={[62, 68, 64, 79, 84, 82, 94, 98, 105, 115, 128]} fill />
            </Kpi>
          </Bento>

          <Bento title="Ask the assistant" className="lg:col-span-2">
            <div className="grid gap-[10px]">
              <ChatMessage from="user">Why are refunds up?</ChatMessage>
              <ChatMessage from="assistant">11 more than last week, mostly monthly plans.</ChatMessage>
            </div>
          </Bento>

          <Bento title="Ship in minutes" className="sm:col-span-2 lg:col-span-2">
            <p>One command connects your payment providers.</p>
            <CodeBlock code={"npx marlo init\n✓ connected cards\n✓ connected wallets"}>
              <CodeKeyword>npx</CodeKeyword> marlo init{"\n"}
              <CodeToken kind="added">✓ connected cards</CodeToken>
              {"\n"}
              <CodeComment>✓ connected wallets</CodeComment>
            </CodeBlock>
          </Bento>
        </section>
      </main>

      <footer className="border-t border-(--sb-vein) bg-card/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-[24px] gap-y-[12px] px-[19px] py-[24px] text-[13px] text-(--sb-mist) sm:px-[28px]">
          <span className="flex items-center gap-[10px] font-sb-display font-semibold text-foreground">
            <span
              aria-hidden
              className="sb-squircle-mini grid size-[30px] place-items-center rounded-[10px] bg-primary text-primary-foreground [&_svg]:size-[15px] [&_svg]:stroke-[1.75]"
            >
              <Leaf />
            </span>
            Marlo
          </span>
          <span>© 2026 Marlo Labs</span>
          <span className="flex-1" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[20px] gap-y-[8px]">
            {["Docs", "Pricing", "Changelog", "Privacy", "Terms"].map((l) => (
              <a
                key={l}
                href={`/${l.toLowerCase()}`}
                className="inline-flex min-h-[28px] items-center rounded-[8px] outline-none transition-colors duration-[180ms] hover:text-(--sb-brand-text) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}

function Bento({
  title,
  tone = "card",
  className,
  children,
}: {
  title: string
  tone?: "card" | "leaf"
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card
      tone={tone}
      className={cn(
        "min-h-[180px] content-start gap-[12px] p-[19px] [&>p]:text-[13px] [&>p]:leading-[20px] [&>p]:text-(--sb-mist)",
        className
      )}
    >
      <h2 className="font-sb-display text-[16px] leading-[22px] font-semibold tracking-[-0.015em]">{title}</h2>
      {children}
    </Card>
  )
}
