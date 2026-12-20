"use client"

/**
 * Landing template · Cyanotype Plan
 * Architectural & structural blueprint control product sheet: dual-tier 28px/140px Prussian grid
 * (.hb-grid-major) inside a flat 6px .hb-board frame with a 28px .hb-chrome title block,
 * flat opaque 68px Navbar, Space Grotesk hero with crisp flat button hierarchy, studio roster strip,
 * 6-column blueprint workbench bento, and ruled colophon footer.
 *
 * Uses: Navbar, buttonVariants, Badge, Card, Table, Timeline, Kpi, Sparkline, ChatMessage, CodeBlock.
 */

import * as React from "react"
import { ArrowRight, Compass, Layers } from "lucide-react"

import { Badge } from "@/components/cyanotype/badge"
import { buttonVariants } from "@/components/cyanotype/button"
import { Card } from "@/components/cyanotype/card"
import { ChatMessage } from "@/components/cyanotype/chat-message"
import { CodeBlock, CodeComment, CodeKeyword, CodeToken } from "@/components/cyanotype/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/cyanotype/data-table"
import { Kpi } from "@/components/cyanotype/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/cyanotype/navbar"
import { Sparkline } from "@/components/cyanotype/sparkline"
import { Timeline, TimelineItem } from "@/components/cyanotype/timeline"

const links = [
  { label: "Workbench", href: "#workbench" },
  { label: "Spec Rules", href: "/docs" },
  { label: "Tolerances", href: "/tolerances" },
  { label: "Changelog", href: "/changelog" },
]

const studios = [
  "Nordic Frame Architects",
  "Tadao Structural",
  "Rheinbau Engineering",
  "Solstice Facade Lab",
  "Kestrel Civic Works",
]

const sheets: {
  code: string
  discipline: string
  scale: string
  status: "Issued" | "In review" | "RFI Hold"
  tol: string
}[] = [
  { code: "A-204", discipline: "Core & Slab Plan", scale: "1:50", status: "Issued", tol: "±1.5mm" },
  { code: "S-112", discipline: "Transfer Beam +18.40m", scale: "1:20", status: "In review", tol: "±1.0mm" },
  { code: "F-052", discipline: "Curtain Wall Mullion", scale: "1:10", status: "RFI Hold", tol: "±0.8mm" },
]

const statusVariant = { Issued: "success", "In review": "warning", "RFI Hold": "destructive" } as const

export default function LandingPage() {
  return (
    <div className="hb-grid min-h-dvh bg-background p-[10px] text-[14px] text-foreground md:p-[14px]">
      <div className="hb-board hb-grid-major flex min-h-[calc(100dvh-28px)] flex-col overflow-hidden bg-background/95">
        <div className="hb-chrome">
          <span>Sheet 00 · Kōzō Blueprint Control</span>
          <span>ISO A1 · Rev 04 · Grid 28px</span>
        </div>

        <Navbar>
          <NavbarBrand href="/" logo={<Compass />}>
            Kōzō Plan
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
            <a href="/workbench" className={buttonVariants({ variant: "secondary", size: "sm" })}>
              Request seat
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

        <main className="flex-1">
          {/* Hero */}
          <section className="grid justify-items-center gap-[20px] px-[18px] pt-[56px] pb-[48px] text-center md:px-(--hb-pad-nav) md:pt-[76px] md:pb-[64px]">
            <Badge variant="ink">CD-04 Release · Automated DWG & IBC Tolerance Diff</Badge>
            <h1 className="hb-display max-w-[860px] text-[38px] leading-[1.04] text-balance sm:text-[62px]">
              Precision blueprint control from schematic to issue.
            </h1>
            <p className="max-w-[560px] text-[16px] leading-[26px] text-muted-foreground sm:text-[17.5px] sm:leading-[28px]">
              Kōzō Plan unifies architectural drawing sets, ±1.5mm structural tolerance audits, and code-compliance review in one Prussian cyanotype workbench.
            </p>
            <div className="flex flex-wrap justify-center gap-[10px] pt-[4px]">
              <a href="/workbench" className={buttonVariants({ variant: "default", size: "lg" })}>
                Open workbench
                <ArrowRight />
              </a>
              <a href="#workbench" className={buttonVariants({ variant: "outline", size: "lg" })}>
                <Layers />
                Inspect sheet A-204
              </a>
            </div>
          </section>

          {/* Practice roster */}
          <section aria-label="Used by engineering practices" className="px-[18px] pb-[40px] md:px-(--hb-pad-nav)">
            <div className="hb-zone flex flex-wrap items-center justify-center gap-x-[32px] gap-y-[10px] px-[20px] py-[14px]">
              {studios.map((s) => (
                <span key={s} className="hb-coord text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          </section>

          {/* 6-column blueprint workbench bento */}
          <section id="workbench" className="grid gap-[16px] px-[18px] pb-[56px] md:grid-cols-6 md:px-(--hb-pad-nav)">
            {/* Transmittal register preview */}
            <Card className="gap-[14px] p-[20px] md:col-span-4">
              <div className="flex items-center justify-between gap-[12px]">
                <div>
                  <span className="hb-coord text-(--hb-brand-text)">01 · Controlled Register</span>
                  <h2 className="hb-display mt-[4px] text-[19px]">Every sheet revision and tolerance in one grid</h2>
                </div>
                <Badge variant="outline">136 sheets</Badge>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sheet</TableHead>
                      <TableHead>Scope</TableHead>
                      <TableHead>Scale</TableHead>
                      <TableHead>Tolerance</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sheets.map((s) => (
                      <TableRow key={s.code}>
                        <TableCell className="font-hb-mono font-semibold text-(--hb-brand-text) tabular-nums">
                          {s.code}
                        </TableCell>
                        <TableCell className="font-medium">{s.discipline}</TableCell>
                        <TableCell className="font-hb-mono text-[12px] text-muted-foreground tabular-nums">
                          {s.scale}
                        </TableCell>
                        <TableCell className="font-hb-mono text-[12px] tabular-nums">{s.tol}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={statusVariant[s.status]}>{s.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            {/* Sign-off chain */}
            <Card className="gap-[14px] p-[20px] md:col-span-2">
              <div>
                <span className="hb-coord text-(--hb-brand-text)">02 · Issue Chain</span>
                <h2 className="hb-display mt-[4px] text-[19px]">PE stamp traceability</h2>
              </div>
              <Timeline className="mt-[4px]">
                <TimelineItem active title="DWG geometry diffed" meta="09:14 · Sheet A-204 Rev 04" />
                <TimelineItem active title="Slab tolerance verified" meta="09:42 · +18.40m · ±1.5mm" />
                <TimelineItem title="Structural PE stamp" meta="Queued · Kenji Sato" />
              </Timeline>
            </Card>

            {/* Datum metric plate */}
            <div className="md:col-span-2">
              <Kpi
                tone="gold"
                label="Datum clearance · CD-04"
                value="98.4%"
                delta="+18.40m slab verified to ±1.5mm"
                trend="up"
                className="h-full justify-between"
              >
                <Sparkline data={[91, 93, 92, 95, 96, 97, 98.4]} aria-label="Clearance rate trend" />
              </Kpi>
            </div>

            {/* Code compliance AI snippet */}
            <Card className="gap-[12px] p-[20px] md:col-span-2">
              <div>
                <span className="hb-coord text-(--hb-brand-text)">03 · Compliance AI</span>
                <h2 className="hb-display mt-[4px] text-[19px]">Cite IBC clauses live</h2>
              </div>
              <ChatMessage from="assistant">
                Sheet A-204 Rev 04 shifts core stair landing +12mm. Riser height stays 176mm (within IBC 1011.5.2 max 178mm).
              </ChatMessage>
            </Card>

            {/* CLI drawing diff */}
            <Card className="gap-[12px] p-[20px] md:col-span-2">
              <div>
                <span className="hb-coord text-(--hb-brand-text)">04 · CAD CLI</span>
                <h2 className="hb-display mt-[4px] text-[19px]">Diff sheets in CI</h2>
              </div>
              <CodeBlock language="bash" filename="kozo-diff.sh">
                <CodeComment># Compare Rev 03 against Rev 04 tolerances</CodeComment>
                {"\n"}
                <CodeKeyword>kozo</CodeKeyword> diff <CodeToken kind="string">A-204.dwg</CodeToken> --tol{" "}
                <CodeToken kind="string">1.5mm</CodeToken>
                {"\n"}
                <CodeComment># Pass · 0 clashes · elevation +18.40m</CodeComment>
              </CodeBlock>
            </Card>
          </section>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-[12px] border-t border-(--hb-hair) bg-(--hb-well) px-[18px] py-[16px] md:px-(--hb-pad-nav)">
          <span className="hb-coord text-muted-foreground">Kōzō Structural Studio · Cyanotype Plan Workbench</span>
          <span className="hb-coord text-(--hb-ink-dim)">ISO 128 · Scale 1:50 · Datum +18.40m</span>
        </footer>
      </div>
    </div>
  )
}
