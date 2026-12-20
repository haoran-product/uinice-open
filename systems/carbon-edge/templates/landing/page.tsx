"use client"

/**
 * Landing template · Carbon Edge
 * Meridian Clearing institutional infrastructure site: 48px Carbon Gray 100 UI Shell Navbar (#161616),
 * 0px steel-grid architectural hero in IBM Plex Light (zero gradients, zero glassmorphism), 99.995% SLA / 42ms latency band,
 * 1px-ruled 6-column clearing matrix (multi-currency Table, deterministic Timeline, neutral KPI + monochrome Sparkline,
 * Reconciliation Copilot exchange, idempotent Webhook CodeBlock), multi-region compliance node table, and Gray 100 footer.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, ChatMessage, CodeBlock.
 * Copy to `app/page.tsx` (or `app/(marketing)/page.tsx`).
 */

import * as React from "react"
import { ArrowRight, Landmark, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/carbon/badge"
import { buttonVariants } from "@/components/carbon/button"
import { Card } from "@/components/carbon/card"
import { ChatMessage } from "@/components/carbon/chat-message"
import { CodeBlock, CodeComment, CodeKeyword, CodeString } from "@/components/carbon/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/carbon/data-table"
import { Kpi } from "@/components/carbon/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/carbon/navbar"
import { Sparkline } from "@/components/carbon/sparkline"
import { Timeline, TimelineItem } from "@/components/carbon/timeline"
import { cn } from "@/lib/utils"

const links = [
  { label: "Architecture", href: "#architecture" },
  { label: "Rails", href: "#nodes" },
  { label: "Security", href: "/security" },
  { label: "API Docs", href: "/docs" },
]

const slaMetrics = [
  { figure: "99.995%", label: "Clearing availability SLA", detail: "Active-active multi-region" },
  { figure: "42ms", label: "Median webhook finality", detail: "p99 under 110ms" },
  { figure: "4 rails", label: "Direct domestic clearing", detail: "Fedwire · SEPA · FAST · BOJ-NET" },
  { figure: "0", label: "Duplicate postings", detail: "24h idempotency lock" },
]

const sampleBatches: {
  id: string
  rail: string
  ccy: string
  status: "Settled" | "In review" | "Exception"
  amount: string
}[] = [
  { id: "STL-20261214-US14", rail: "Fedwire", ccy: "USD", status: "Settled", amount: "USD 12,450,000.00" },
  { id: "STL-20261214-EU07", rail: "SEPA Instant", ccy: "EUR", status: "In review", amount: "EUR 6,310,250.00" },
  { id: "STL-20261214-SG09", rail: "FAST", ccy: "SGD", status: "Exception", amount: "SGD 4,820,400.00" },
]

const statusVariant = { Settled: "success", "In review": "warning", Exception: "destructive" } as const

const clearingNodes = [
  { region: "SG · ap-southeast-1", rail: "MAS FAST / MEPS+", latency: "29ms", cert: "MAS MPI · ISO 20022" },
  { region: "US-East · us-east-1", rail: "Fedwire / RTP", latency: "38ms", cert: "SOC 2 Type II · NACHA" },
  { region: "EU-Central · eu-central-1", rail: "SEPA Instant / TARGET2", latency: "41ms", cert: "PSD2 · ISO 20022" },
  { region: "JP · ap-northeast-1", rail: "BOJ-NET / Zengin", latency: "46ms", cert: "FISC · ISO 27001" },
]

const webhookSnippet = `POST /v2/settlements/release HTTP/1.1
Idempotency-Key: stl-20261214-sg09
X-Meridian-Sig: ed25519=9f4e2a...8c11
{"batch":"STL-20261214-SG09","rail":"FAST"}`

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground">
      <Navbar sticky>
        <NavbarBrand href="/" logo={<Landmark />}>
          Meridian Clearing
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
            href="/settlements"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "max-sm:hidden text-(--ce-shell-fg) hover:bg-(--ce-shell-hover)",
            })}
          >
            Console
          </a>
          <a href="/settings" className={buttonVariants({ size: "sm" })}>
            Request access
          </a>
        </NavbarActions>
        <NavbarMenu>
          {links.map((l) => (
            <NavbarLink key={l.label} href={l.href}>
              {l.label}
            </NavbarLink>
          ))}
          <NavbarLink href="/settlements">Console</NavbarLink>
        </NavbarMenu>
      </Navbar>

      <main>
        {/* 0px steel-grid hero */}
        <section className="border-b border-(--ce-rule) bg-background">
          <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-14 sm:px-8 md:py-20">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="ink">ISO 20022 · T+0 Netting</Badge>
              <span className="ce-meta text-muted-foreground">Meridian Core v4.2 · Multi-currency settlement rail</span>
            </div>
            <h1 className="ce-display max-w-[840px] text-[40px] leading-[48px] font-light tracking-normal text-foreground sm:text-[54px] sm:leading-[64px]">
              Deterministic clearing across every settlement rail.
            </h1>
            <p className="max-w-[600px] text-[16px] leading-[24px] text-muted-foreground">
              Meridian Clearing nets USD, EUR, SGD, and JPY obligations in real time, dispatches directly to domestic clearing
              houses, and delivers signed idempotent webhooks in under 50 milliseconds.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="/settlements" className={buttonVariants({ size: "lg" })}>
                Open clearing console
                <ArrowRight />
              </a>
              <a href="#architecture" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                <ShieldCheck />
                Inspect protocol
              </a>
            </div>
          </div>
        </section>

        {/* SLA & latency band */}
        <section aria-label="Service level guarantees" className="border-b border-(--ce-rule) bg-(--ce-layer-01)">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-y divide-(--ce-rule) sm:grid-cols-4 sm:divide-y-0">
            {slaMetrics.map((m) => (
              <div key={m.label} className="grid gap-1 px-4 py-5 sm:px-8">
                <b className="ce-display ce-num text-[28px] leading-[36px] text-foreground">{m.figure}</b>
                <span className="text-[14px] leading-[18px] font-semibold text-foreground">{m.label}</span>
                <span className="ce-meta text-muted-foreground">{m.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* architectural clearing matrix */}
        <section id="architecture" aria-label="Clearing architecture" className="mx-auto max-w-[1280px] px-4 py-12 sm:px-8">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-px border border-(--ce-rule) bg-(--ce-rule) sm:grid-cols-2 lg:grid-cols-6">
            <Bento index="01" title="Multi-currency clearing ledger" className="sm:col-span-2 lg:col-span-4">
              <p>Unified T+0 netting across Fedwire, SEPA Instant, FAST, and BOJ-NET with tabular reconciliation.</p>
              <div className="overflow-hidden border border-(--ce-rule)">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Batch ID</TableHead>
                      <TableHead className="hidden sm:table-cell">Rail</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead numeric>Net amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleBatches.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell mono>{b.id}</TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">{b.rail}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant[b.status]}>{b.status}</Badge>
                        </TableCell>
                        <TableCell mono numeric>
                          {b.amount}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Bento>

            <Bento index="02" title="Deterministic clearing sequence" className="lg:col-span-2">
              <p>Every outbound release passes pre-funding, dual control, and rail signature checks.</p>
              <Timeline className="mt-1">
                <TimelineItem active title="Netting locked" meta="15:58:02 UTC · 18 legs" />
                <TimelineItem active title="Dual-control signed" meta="Ed25519 · 2 of 2 keys" />
                <TimelineItem title="FAST finality" meta="42ms settlement receipt" />
              </Timeline>
            </Bento>

            <Bento index="03" title="T+0 liquidity velocity" className="lg:col-span-2">
              <Kpi
                tone="gold"
                label="Net cleared · 24h"
                value="$48.6M"
                delta="+6.4% vs prior window"
                className="border-0 p-0"
              >
                <Sparkline data={[31, 35, 34, 39, 41, 40, 44, 45, 46, 47, 48.6]} className="h-9 w-full" />
              </Kpi>
            </Bento>

            <Bento index="04" title="Reconciliation copilot" className="lg:col-span-2">
              <div className="grid gap-2.5">
                <ChatMessage from="user">Explain the SGD variance on STL-20261214-SG09.</ChatMessage>
                <ChatMessage from="assistant">
                  Leg 14 incurred a SGD 481.80 correspondent fee. Adjustment ADJ-8841 is ready for sign-off.
                </ChatMessage>
              </div>
            </Bento>

            <Bento index="05" title="Idempotent webhook protocol" className="sm:col-span-2 lg:col-span-2">
              <p>Signed Ed25519 delivery with deterministic 24-hour replay protection.</p>
              <CodeBlock code={webhookSnippet}>
                <CodeKeyword>POST</CodeKeyword> /v2/settlements/release{"\n"}
                <CodeComment>Idempotency-Key:</CodeComment> <CodeString>stl-20261214-sg09</CodeString>
                {"\n"}
                <CodeComment>X-Meridian-Sig:</CodeComment> ed25519=9f4e2a...8c11
              </CodeBlock>
            </Bento>
          </div>
        </section>

        {/* compliance & multi-region node matrix */}
        <section id="nodes" aria-label="Regional clearing nodes" className="border-t border-(--ce-rule) bg-(--ce-layer-01)">
          <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-12 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="ce-meta text-muted-foreground">Compliance &amp; topology</p>
                <h2 className="mt-1 text-[24px] leading-[32px] font-normal text-foreground">Regional clearing nodes</h2>
              </div>
              <span className="ce-meta text-muted-foreground">ISO 20022 native · Zero cross-border hop</span>
            </div>
            <div className="grid grid-cols-1 gap-px border border-(--ce-rule) bg-(--ce-rule) sm:grid-cols-2 lg:grid-cols-4">
              {clearingNodes.map((n) => (
                <div key={n.region} className="grid gap-2 bg-background p-5">
                  <span className="ce-meta font-semibold text-(--ce-brand-text)">{n.region}</span>
                  <b className="text-[16px] leading-[22px] font-semibold text-foreground">{n.rail}</b>
                  <div className="flex items-center justify-between border-t border-(--ce-rule) pt-2 text-[12px] text-muted-foreground">
                    <span className="ce-meta">{n.cert}</span>
                    <span className="ce-meta ce-num text-foreground">{n.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--ce-shell-border) bg-(--ce-shell-bg) text-(--ce-shell-muted)">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-6 text-[12px] leading-[16px] tracking-[0.32px] sm:px-8">
          <span className="flex items-center gap-2 font-semibold text-(--ce-shell-fg)">
            <span
              aria-hidden
              className="grid size-6 place-items-center rounded-none bg-primary text-primary-foreground [&_svg]:size-3.5"
            >
              <Landmark />
            </span>
            Meridian Clearing
          </span>
          <span className="ce-meta">© 2026 Meridian Clearing Pte. Ltd.</span>
          <span className="flex-1" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {["API Docs", "Rails", "Compliance", "Status", "Security"].map((l) => (
              <a
                key={l}
                href={`/${l.toLowerCase().replace(" ", "-")}`}
                className="ce-focus inline-flex min-h-6 items-center rounded-none text-(--ce-shell-muted) transition-colors duration-100 ease-ce hover:text-(--ce-shell-fg)"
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
  index,
  title,
  className,
  children,
}: {
  index: string
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card
      className={cn(
        "min-h-[180px] content-start gap-3 border-0 p-5 [&>p]:text-[14px] [&>p]:leading-[20px] [&>p]:text-muted-foreground",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[16px] leading-[22px] font-semibold tracking-normal text-foreground">{title}</h2>
        <span className="ce-meta text-muted-foreground">{index}</span>
      </div>
      {children}
    </Card>
  )
}
