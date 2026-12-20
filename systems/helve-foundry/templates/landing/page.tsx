"use client"

/**
 * Landing template · Helve Foundry
 * Contemporary Swiss Independent Type Foundry flagship specimen website: crisp 58px hairline Navbar,
 * modern high-contrast Swiss typographic Hero with restrained five-tier CTA hierarchy (focal cadmium accent,
 * neutral stone secondary, hairline outline), an interactive live Type Specimen Tester (weight/size/tracking
 * sliders + OpenType tnum/liga toggles), a 1px hairline typeface catalogue matrix, commercial licensing tier
 * comparison cards, and a clean hairline footer.
 *
 * Uses: Navbar, Button / buttonVariants, Badge, Card, Segment, Slider, Table, CodeBlock.
 * Copy to `app/page.tsx` (or `app/(marketing)/page.tsx`).
 */

import * as React from "react"
import { ArrowRight, Check, Download, SlidersHorizontal } from "lucide-react"

import { Badge } from "@/components/helve/badge"
import { Button, buttonVariants } from "@/components/helve/button"
import { Card } from "@/components/helve/card"
import { CodeBlock, CodeComment, CodeKeyword, CodeToken } from "@/components/helve/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/helve/data-table"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarMenu,
  NavbarSpacer,
} from "@/components/helve/navbar"
import { Segment, SegmentItem } from "@/components/helve/segment"
import { cn } from "@/lib/utils"

const links = [
  { label: "Families", href: "#catalogue" },
  { label: "Specimen", href: "#specimen" },
  { label: "Licensing", href: "#licensing" },
  { label: "Changelog", href: "/changelog" },
]

const studios = ["Atelier Nord", "Keller & Partner", "Limmat Kunsthalle", "Rhein Mobility", "Voss Press"]

const catalogue = [
  { code: "01", family: "Helve Grotesk", version: "v3.4", styles: "18 styles · VF", axes: "wght · opsz", formats: "WOFF2 · OTF · TTF", price: "CHF 420" },
  { code: "02", family: "Sihl Serif", version: "v1.8", styles: "12 styles", axes: "wght · ital", formats: "WOFF2 · OTF", price: "CHF 380" },
  { code: "03", family: "Helve Mono", version: "v2.1", styles: "8 styles", axes: "wght · tnum", formats: "WOFF2 · TTF", price: "CHF 290" },
  { code: "04", family: "Limmat Sans", version: "v2.6", styles: "14 styles · VF", axes: "wght · wdth", formats: "WOFF2 · OTF · VF", price: "CHF 460" },
  { code: "05", family: "Kanton Display", version: "v1.2", styles: "6 styles", axes: "Condensed", formats: "WOFF2 · OTF", price: "CHF 340" },
]

const tiers = [
  {
    name: "Studio",
    price: "CHF 420",
    scope: "Up to 5 seats · 100k monthly webfont views",
    cta: "Select Studio",
    variant: "outline" as const,
    features: ["Desktop OTF + Webfont WOFF2", "Latin Extended + Cyrillic", "Perpetual commercial license"],
  },
  {
    name: "Company",
    price: "CHF 1,850",
    scope: "Up to 25 seats · 1M monthly webfont views",
    cta: "Buy Company License",
    variant: "accent" as const,
    focal: true,
    features: ["Full Variable Font (VF) masters", "iOS / Android app embedding", "Priority OpenType subsetting"],
  },
  {
    name: "Enterprise OEM",
    price: "CHF 8,400",
    scope: "Unlimited seats · Global product & broadcast",
    cta: "Contact Foundry",
    variant: "default" as const,
    features: ["Custom corporate kerning & glyphs", "Self-hosted CDN + signed hashes", "Dedicated type director review"],
  },
]

export default function LandingPage() {
  const [specimenFamily, setSpecimenFamily] = React.useState<"grotesk" | "mono">("grotesk")
  const [size, setSize] = React.useState(52)
  const [weight, setWeight] = React.useState(700)
  const [tracking, setTracking] = React.useState(-0.03)
  const [tnum, setTnum] = React.useState(true)
  const [liga, setLiga] = React.useState(true)
  const [sample, setSample] = React.useState("Swiss precision typefaces for modern systems 0123456789")

  return (
    <div className="min-h-dvh bg-background text-[14px] text-foreground">
      <Navbar sticky>
        <NavbarBrand href="/" logo="HF">
          Helve Foundry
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
          <a href="#specimen" className={buttonVariants({ variant: "outline", size: "sm", className: "max-md:hidden" })}>
            Trial fonts
          </a>
          <a href="#licensing" className={buttonVariants({ variant: "default", size: "sm" })}>
            Buy license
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
        {/* Contemporary Swiss Foundry Hero */}
        <section className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-[24px] px-[20px] pt-[56px] pb-[44px] md:px-[40px] md:pt-[76px] md:pb-[56px]">
          <div className="flex flex-wrap items-center gap-[10px]">
            <span className="ha-index-focal">HF</span>
            <span className="ha-meta text-muted-foreground">Zurich · Independent Type Foundry · Release 2026</span>
          </div>
          <h1 className="ha-display ha-split-head max-w-[920px] text-[44px] leading-[1.02] text-balance sm:text-[72px]">
            <span data-tone="muted">Precision typefaces </span>
            engineered for modern interfaces.
          </h1>
          <p className="max-w-[580px] text-[16px] leading-[1.6] text-muted-foreground">
            Variable grotesque, editorial serif, and tabular monospace families calibrated for high-density software,
            financial ledgers, and architectural print systems.
          </p>
          <div className="flex flex-wrap items-center gap-[10px] pt-[4px]">
            <a href="#catalogue" className={buttonVariants({ variant: "accent", size: "lg" })}>
              Explore families
              <ArrowRight />
            </a>
            <a href="#specimen" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              <Download />
              Download trial pack
            </a>
            <a href="#licensing" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Licensing tiers
            </a>
          </div>
        </section>

        {/* Studio roster strip */}
        <section aria-label="In production at" className="border-y border-(--ha-hair) bg-card px-[20px] py-[16px] md:px-[40px]">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-[22px] gap-y-[8px]">
            <span className="ha-meta text-muted-foreground">In production at</span>
            {studios.map((name, idx) => (
              <React.Fragment key={name}>
                {idx > 0 && <span aria-hidden className="text-(--ha-hair)">/</span>}
                <span className="font-ha-display text-[14px] font-semibold tracking-[-0.015em] text-foreground">
                  {name}
                </span>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Interactive Type Specimen Tester */}
        <section id="specimen" aria-label="Interactive type specimen" className="mx-auto max-w-[1180px] px-[20px] pt-[44px] md:px-[40px]">
          <Card className="gap-0 py-0">
            <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-(--ha-hair) bg-(--ha-tray)/60 px-[20px] py-[12px]">
              <div className="flex items-center gap-[10px]">
                <SlidersHorizontal className="size-[15px] text-muted-foreground" strokeWidth={1.5} />
                <span className="font-ha-display text-[15px] font-bold tracking-[-0.015em]">Live Specimen Tester</span>
                <Badge variant="outline">OpenType VF</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-[10px]">
                <Segment
                  size="sm"
                  aria-label="Specimen family"
                  value={[specimenFamily]}
                  onValueChange={(v) => v[0] && setSpecimenFamily(v[0] as "grotesk" | "mono")}
                >
                  <SegmentItem value="grotesk">Helve Grotesk</SegmentItem>
                  <SegmentItem value="mono">Helve Mono</SegmentItem>
                </Segment>
                <Button
                  type="button"
                  size="xs"
                  variant={tnum ? "default" : "outline"}
                  onClick={() => setTnum((v) => !v)}
                >
                  tnum
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={liga ? "default" : "outline"}
                  onClick={() => setLiga((v) => !v)}
                >
                  liga
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-[14px] border-b border-(--ha-hair) px-[20px] py-[14px] sm:grid-cols-3">
              <label className="grid gap-[6px]">
                <span className="flex items-center justify-between font-ha-mono text-[11.5px] text-muted-foreground">
                  <span>Size</span>
                  <span className="ha-tnum text-foreground">{size}px</span>
                </span>
                <input
                  type="range"
                  min={24}
                  max={72}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="accent-foreground"
                />
              </label>
              <label className="grid gap-[6px]">
                <span className="flex items-center justify-between font-ha-mono text-[11.5px] text-muted-foreground">
                  <span>Weight</span>
                  <span className="ha-tnum text-foreground">{weight}</span>
                </span>
                <input
                  type="range"
                  min={300}
                  max={800}
                  step={100}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="accent-foreground"
                />
              </label>
              <label className="grid gap-[6px]">
                <span className="flex items-center justify-between font-ha-mono text-[11.5px] text-muted-foreground">
                  <span>Tracking</span>
                  <span className="ha-tnum text-foreground">{tracking.toFixed(3)}em</span>
                </span>
                <input
                  type="range"
                  min={-0.05}
                  max={0.04}
                  step={0.005}
                  value={tracking}
                  onChange={(e) => setTracking(Number(e.target.value))}
                  className="accent-foreground"
                />
              </label>
            </div>

            <div className="px-[20px] py-[28px]">
              <textarea
                aria-label="Editable type specimen"
                rows={2}
                value={sample}
                onChange={(e) => setSample(e.target.value)}
                className={cn(
                  "w-full resize-none bg-transparent text-foreground outline-none",
                  specimenFamily === "mono" ? "font-ha-mono" : "font-ha-display"
                )}
                style={{
                  fontSize: `${size}px`,
                  fontWeight: weight,
                  letterSpacing: `${tracking}em`,
                  lineHeight: 1.08,
                  fontFeatureSettings: `"tnum" ${tnum ? 1 : 0}, "liga" ${liga ? 1 : 0}`,
                }}
              />
              <div className="ha-ruler mt-[16px] h-[5px] w-full" aria-hidden />
              <div className="mt-[10px] flex flex-wrap items-center justify-between gap-[10px] font-ha-mono text-[11.5px] text-muted-foreground">
                <span>UPM 1000 · Cap 720 · x-height 536 · Descender −210</span>
                <span>WOFF2 subset 34.2 kB · SIL / Commercial</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Catalogue Matrix + CLI Integration */}
        <section id="catalogue" aria-label="Typeface catalogue" className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-[16px] px-[20px] py-[40px] md:px-[40px] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <Card className="gap-0 py-0">
            <div className="flex items-center justify-between border-b border-(--ha-hair) px-[20px] py-[14px]">
              <div className="flex items-center gap-[10px]">
                <span className="ha-index">01</span>
                <h2 className="font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em]">Typeface Catalogue</h2>
              </div>
              <span className="ha-meta text-muted-foreground">5 active families</span>
            </div>
            <Table className="border-0 rounded-none">
              <TableHeader>
                <TableRow>
                  <TableHead>No.</TableHead>
                  <TableHead>Family</TableHead>
                  <TableHead className="hidden sm:table-cell">Styles</TableHead>
                  <TableHead className="hidden md:table-cell">Formats</TableHead>
                  <TableHead numeric>From</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {catalogue.map((f) => (
                  <TableRow key={f.code}>
                    <TableCell mono className="text-muted-foreground">{f.code}</TableCell>
                    <TableCell className="font-semibold">
                      {f.family} <span className="ml-[4px] font-ha-mono text-[11.5px] font-normal text-muted-foreground">{f.version}</span>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">{f.styles}</TableCell>
                    <TableCell mono className="hidden text-muted-foreground md:table-cell">{f.formats}</TableCell>
                    <TableCell mono numeric>{f.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <Card className="gap-[14px] p-[20px]">
            <div className="flex items-center gap-[10px]">
              <span className="ha-index">02</span>
              <h2 className="font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em]">Zero-latency WOFF2 install</h2>
            </div>
            <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
              Pull signed variable subsets straight into your repository with automated unicode-range splitting and CSS token generation.
            </p>
            <CodeBlock
              filename="foundry.sh"
              language="sh"
              code={"npx @helve/cli pull helve-grotesk@3.4\n✓ verified SHA-256 manifest\n✓ emitted 34.2 kB WOFF2 subset"}
            >
              <CodeKeyword>npx</CodeKeyword> @helve/cli pull helve-grotesk@3.4{"\n"}
              <CodeToken kind="added">✓ verified SHA-256 manifest</CodeToken>
              {"\n"}
              <CodeComment>✓ emitted 34.2 kB WOFF2 subset</CodeComment>
            </CodeBlock>
          </Card>
        </section>

        {/* Commercial Licensing Tiers */}
        <section id="licensing" aria-label="Commercial licensing" className="mx-auto max-w-[1180px] px-[20px] pb-[64px] md:px-[40px]">
          <div className="mb-[20px] flex flex-wrap items-end justify-between gap-[12px]">
            <div>
              <span className="ha-meta text-muted-foreground">Perpetual commercial terms</span>
              <h2 className="ha-display mt-[4px] text-[26px] text-foreground">Transparent licensing</h2>
            </div>
            <span className="ha-meta text-muted-foreground">No recurring webfont subscriptions</span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-[14px] md:grid-cols-3">
            {tiers.map((t) => (
              <Card key={t.name} className={cn("gap-[16px] p-[22px]", t.focal && "border-(--ha-ink-line)")}>
                <div className="flex items-center justify-between gap-[8px]">
                  <h3 className="font-ha-display text-[18px] font-bold tracking-[-0.02em]">{t.name}</h3>
                  {t.focal ? <Badge variant="ink">Recommended</Badge> : null}
                </div>
                <div>
                  <b className="ha-metric-value text-[30px] leading-none text-foreground">{t.price}</b>
                  <p className="mt-[6px] text-[13px] text-muted-foreground">{t.scope}</p>
                </div>
                <ul className="grid gap-[8px] border-t border-(--ha-hair) pt-[14px] text-[13.5px] text-foreground">
                  {t.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-[8px]">
                      <Check className="size-[14px] shrink-0 text-muted-foreground" strokeWidth={1.75} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-[6px]">
                  <Button variant={t.variant} className="w-full">
                    {t.cta}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-(--ha-hair) bg-card">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-[24px] gap-y-[12px] px-[20px] py-[22px] text-[13px] text-muted-foreground md:px-[40px]">
          <span className="flex items-center gap-[8px] font-ha-display font-bold text-foreground">
            <span className="ha-index-focal">HF</span>
            Helve Foundry
          </span>
          <span className="ha-meta">Zurich · Basel · © 2026 Helve Type GmbH</span>
          <span className="flex-1" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[22px] gap-y-[8px]">
            {["Families", "Specimens", "EULA", "Privacy", "Contact"].map((l) => (
              <a
                key={l}
                href={`/${l.toLowerCase()}`}
                className="ha-focus inline-flex min-h-[28px] items-center rounded-(--ha-ctl-r) font-medium text-muted-foreground transition-colors duration-(--ha-quick) hover:text-foreground"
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
