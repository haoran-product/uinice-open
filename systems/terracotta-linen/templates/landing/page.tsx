"use client"

/**
 * Landing template · Terracotta Linen (Alder Press)
 * Independent humanities publishing & subscriber research homepage laid on warm linen (`#f0eee6` / `#faf9f5`)
 * with a flush 64px 0.5px-hairline Navbar, editorial typography, Issue #42 table of contents, author essays,
 * and flat zero-gradient subscription tiers.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, ChatMessage.
 * Copy to `app/page.tsx` (or `app/(marketing)/page.tsx`).
 */

import * as React from "react"
import { ArrowRight, BookOpen, Feather } from "lucide-react"

import { Badge } from "@/components/terracotta/badge"
import { buttonVariants } from "@/components/terracotta/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/terracotta/card"
import { ChatMessage } from "@/components/terracotta/chat-message"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/terracotta/data-table"
import { Kpi } from "@/components/terracotta/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/terracotta/navbar"
import { Sparkline } from "@/components/terracotta/sparkline"
import { Timeline, TimelineItem } from "@/components/terracotta/timeline"
import { cn } from "@/lib/utils"

const links = [
  { label: "Issues", href: "#issue-index" },
  { label: "Essays", href: "/essays" },
  { label: "Archive", href: "/archive" },
  { label: "Membership", href: "#membership" },
]

const libraries = [
  "Bodleian Serials",
  "Kyoto Print Archive",
  "Nordic Humanities Press",
  "Zurich Reading Room",
  "Mercantile Library",
]

const contents: { id: string; essay: string; author: string; desk: string; stage: "Cleared" | "In proof"; words: string }[] = [
  { id: "AL-421", essay: "The Architecture of Quiet Type", author: "Clara Lindholm", desk: "Longform", stage: "Cleared", words: "4,820 w" },
  { id: "AL-422", essay: "Notes on Archival Paper Mills", author: "Kenji Sato", desk: "Field report", stage: "In proof", words: "3,410 w" },
  { id: "AL-424", essay: "Footnotes as Spatial Memory", author: "Tomasz Novak", desk: "Essays", stage: "Cleared", words: "5,120 w" },
]

const tiers = [
  { name: "Reader", price: "$9 / mo", note: "All weekly dispatches and full web archive." },
  { name: "Patron", price: "$18 / mo", note: "Quarterly linen-bound print issues plus citation notebooks." },
  { name: "Library", price: "$42 / mo", note: "Five institutional seats and archival PDF editions." },
]

const stageVariant = { Cleared: "success", "In proof": "warning" } as const

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background text-[14px] leading-[1.4] text-foreground">
      <Navbar>
        <NavbarBrand href="/" logo={<Feather />}>
          Alder Press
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
          <a href="/sign-in" className={buttonVariants({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}>
            Sign in
          </a>
          <a href="#membership" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            Subscribe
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

      <main className="mx-auto max-w-[1200px] px-[16px] sm:px-[32px]">
        {/* Editorial Hero */}
        <section className="grid justify-items-center gap-[20px] pt-[56px] pb-[48px] text-center md:pt-[80px] md:pb-[56px]">
          <Badge variant="ink">Issue #42 · Winter Dispatch</Badge>
          <h1 className="tl-display max-w-[860px] text-[44px] text-balance sm:text-[68px]">
            Longform research and essays, typeset for calm reading.
          </h1>
          <p className="max-w-[560px] text-[18px] leading-[1.45] text-(--tl-ink-2)">
            Alder Editorial pairs independent reporting with verified archival footnotes, published weekly on warm paper
            and supported directly by readers.
          </p>
          <div className="flex flex-wrap justify-center gap-[12px] pt-[4px]">
            <a href="#membership" className={buttonVariants({ size: "lg" })}>
              Start reading
              <ArrowRight />
            </a>
            <a href="#issue-index" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              <BookOpen />
              Browse Issue #42
            </a>
          </div>
        </section>

        {/* Institutional reading rooms strip */}
        <section
          aria-label="Collected by reading rooms"
          className="flex flex-wrap justify-center gap-x-[36px] gap-y-[12px] border-y-[0.5px] border-(--tl-hair) py-[20px]"
        >
          {libraries.map((name) => (
            <span key={name} className="text-[14px] font-semibold text-(--tl-ink-3)">
              {name}
            </span>
          ))}
        </section>

        {/* Editorial Bento of flat 0.5px hairline paper containers */}
        <section
          id="issue-index"
          aria-label="Issue index and editorial desk"
          className="grid grid-cols-[minmax(0,1fr)] gap-[16px] py-[48px] sm:grid-cols-2 lg:grid-cols-6"
        >
          <Bento
            title="Issue #42 · Table of contents"
            description="Every essay ships with primary-source citations and open errata."
            className="sm:col-span-2 lg:col-span-4"
            flush
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-[16px]">Folio</TableHead>
                  <TableHead>Essay</TableHead>
                  <TableHead className="hidden md:table-cell">Author</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead numeric className="pr-[16px]">
                    Length
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contents.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell mono className="pl-[16px]">
                      {item.id}
                    </TableCell>
                    <TableCell className="font-medium">{item.essay}</TableCell>
                    <TableCell className="hidden text-(--tl-ink-2) md:table-cell">{item.author}</TableCell>
                    <TableCell>
                      <Badge variant={stageVariant[item.stage]}>{item.stage}</Badge>
                    </TableCell>
                    <TableCell mono numeric className="pr-[16px]">
                      {item.words}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Bento>

          <Bento
            title="Editorial proof cadence"
            description="Three review passes before every Friday dispatch."
            className="lg:col-span-2"
          >
            <Timeline>
              <TimelineItem active title="Draft filed" meta="Tue · 4,820 words" />
              <TimelineItem active title="Citation check" meta="Thu · 19 primary sources" />
              <TimelineItem title="Press lock" meta="Fri 18:00 UTC" />
            </Timeline>
          </Bento>

          <Bento title="Reader retention" className="lg:col-span-2">
            <Kpi label="Paid readers" value="14,820" delta="+6.4% vs Q3" className="border-0 p-0">
              <Sparkline data={[81, 86, 91, 95, 102, 109, 118, 124, 132, 141, 148]} fill />
            </Kpi>
          </Bento>

          <Bento title="Citation desk" className="lg:col-span-2">
            <div className="grid gap-[12px]">
              <ChatMessage from="user">Check the 1924 Kyoto archive date in footnote 4.</ChatMessage>
              <ChatMessage from="assistant">Confirmed: Ledger Vol. III, folio 48, dated Nov 14, 1924.</ChatMessage>
            </div>
          </Bento>

          <Bento
            id="membership"
            title="Transparent membership"
            description="No ads, no trackers, cancel with one click."
            className="sm:col-span-2 lg:col-span-2"
          >
            <div className="grid divide-y-[0.5px] divide-(--tl-hair)">
              {tiers.map((tier) => (
                <div key={tier.name} className="grid gap-[2px] py-[8px] first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-[8px]">
                    <span className="font-semibold text-foreground">{tier.name}</span>
                    <span className="font-tl-mono text-[13px] font-medium text-(--tl-brand-text) tabular-nums">
                      {tier.price}
                    </span>
                  </div>
                  <span className="tl-meta">{tier.note}</span>
                </div>
              ))}
            </div>
          </Bento>
        </section>
      </main>

      <footer className="border-t-[0.5px] border-(--tl-hair) bg-card">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-[24px] gap-y-[12px] px-[16px] py-[24px] text-[13px] text-(--tl-ink-3) sm:px-[32px]">
          <span className="flex items-center gap-[8px] font-semibold text-foreground">
            <span
              aria-hidden
              className="grid size-[24px] place-items-center rounded-[6px] bg-primary text-primary-foreground [&_svg]:size-[14px] [&_svg]:stroke-[1.5]"
            >
              <Feather />
            </span>
            Alder Press
          </span>
          <span>© 2026 Alder Editorial Press</span>
          <span className="flex-1" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[20px] gap-y-[8px]">
            {["Issues", "Archive", "Colophon", "Privacy", "Terms"].map((l) => (
              <a
                key={l}
                href={`/${l.toLowerCase()}`}
                className="tl-focus inline-flex min-h-[28px] items-center rounded-[6px] outline-none transition-colors hover:text-foreground"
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
  id,
  title,
  description,
  flush = false,
  className,
  children,
}: {
  id?: string
  title: string
  description?: string
  flush?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card id={id} className={cn("min-h-[190px]", className)}>
      <CardHeader>
        <div className="grid gap-[2px]">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
      </CardHeader>
      <CardContent className={cn(flush ? "p-0" : "grid gap-[12px]")}>{children}</CardContent>
    </Card>
  )
}
