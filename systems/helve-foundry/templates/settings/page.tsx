"use client"

/**
 * Settings template · Helve Foundry
 * Foundry Team & Font Distribution Configuration: flush 244px hairline sidebar beside a 48px calibration bar
 * and flat 1px hairline configuration cards for OpenType packaging profiles (WOFF2/OTF/TTF), unicode-range
 * subsetting toggles, authorized webfont domain allowlists, API distribution keys, and danger-zone revocation.
 *
 * Uses: Sidebar, Card, Input, Label, FieldHelp, RadioCards, Switch, Alert, Dialog, Button, Toaster / toast.
 * Copy to `app/settings/page.tsx`.
 */

import * as React from "react"
import { Globe, KeyRound, Layers, Package, Settings, Users } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/helve/alert"
import { Button } from "@/components/helve/button"
import { Card } from "@/components/helve/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/helve/dialog"
import { FieldHelp, Input, Label } from "@/components/helve/input"
import { RadioCardItem, RadioCards } from "@/components/helve/radio-cards"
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
} from "@/components/helve/sidebar"
import { Switch } from "@/components/helve/switch"
import { Toaster, toast } from "@/components/helve/toast"

const nav = [
  { label: "Packaging & CDN", href: "/settings", icon: <Settings />, active: true },
  { label: "Authorized domains", href: "/settings/domains", icon: <Globe />, count: 6 },
  { label: "Distribution keys", href: "/settings/keys", icon: <KeyRound /> },
  { label: "Team roles", href: "/settings/members", icon: <Users />, count: 5 },
]

const FOUNDRY = "Helve Foundry"
const initial = {
  name: FOUNDRY,
  cdnHost: "cdn.helvetype.ch",
  allowlist: "helvetype.ch, atelier-nord.ch, rhein-mobility.ch",
  bundle: "woff2-vf",
  rules: { subset: true, referrer: true, hintStrip: false, signManifest: true },
}

const DOMAIN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i

type FieldErrors = { name?: string; cdnHost?: string }

function validate(name: string, cdnHost: string): FieldErrors {
  return {
    name: name.trim() === "" ? "Enter a foundry workspace name." : undefined,
    cdnHost: DOMAIN.test(cdnHost.trim()) ? undefined : "Enter a valid host such as cdn.helvetype.ch.",
  }
}

export default function SettingsPage() {
  return (
    <Toaster>
      <SidebarProvider>
        <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] text-foreground md:grid-cols-[var(--ha-rail-w)_minmax(0,1fr)]">
          <Sidebar className="md:sticky md:top-0 md:h-dvh">
            <SidebarHeader name={FOUNDRY} caption="Zurich · Type Desk" logo="HF" />
            <SidebarContent aria-label="Settings">
              <SidebarGroup>
                <SidebarGroupLabel>Configuration</SidebarGroupLabel>
                {nav.map((item) => (
                  <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                    {item.label}
                  </SidebarItem>
                ))}
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Catalogue</SidebarGroupLabel>
                <SidebarItem href="/releases" icon={<Layers />}>
                  Back to releases
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter name="Lukas Meier" email="lukas@helvetype.ch" />
          </Sidebar>

          <main className="min-w-0 bg-background">
            <div className="ha-window-bar border-b border-(--ha-hair) bg-card px-[16px] sm:px-[28px]">
              <SidebarTrigger className="-ml-1" />
              <span className="ha-index text-foreground">03</span>
              <span className="ha-meta text-muted-foreground">Font Packaging & Distribution</span>
            </div>
            <div className="px-[16px] py-[24px] sm:px-[28px]">
              <DistributionForm />
            </div>
          </main>
        </div>
      </SidebarProvider>
    </Toaster>
  )
}

function DistributionForm() {
  const [name, setName] = React.useState(initial.name)
  const [cdnHost, setCdnHost] = React.useState(initial.cdnHost)
  const [allowlist, setAllowlist] = React.useState(initial.allowlist)
  const [bundle, setBundle] = React.useState(initial.bundle)
  const [rules, setRules] = React.useState(initial.rules)
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const setRule = (key: keyof typeof initial.rules) => (on: boolean) => setRules((r) => ({ ...r, [key]: on }))

  return (
    <form
      className="mx-auto grid max-w-[880px] grid-cols-[minmax(0,1fr)] gap-[16px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const found = validate(name, cdnHost)
        setErrors(found)
        if (found.name || found.cdnHost) {
          document.getElementById(found.name ? "fd-name" : "fd-cdn")?.focus()
          return
        }
        toast.add({ title: "Distribution saved", description: `${name} · ${cdnHost}`, type: "success" })
      }}
      onReset={() => {
        setName(initial.name)
        setCdnHost(initial.cdnHost)
        setAllowlist(initial.allowlist)
        setBundle(initial.bundle)
        setRules(initial.rules)
        setErrors({})
      }}
    >
      <header className="mb-[4px] border-b border-(--ha-hair) pb-[16px]">
        <span className="ha-meta block text-muted-foreground">Foundry release pipeline · OpenType 1.9</span>
        <h1 className="ha-split-head mt-[6px] text-[30px] leading-none font-bold tracking-[-0.03em] sm:text-[34px]">
          <span data-tone="muted">Distribution </span>Settings
        </h1>
        <p className="mt-[8px] text-[14px] text-muted-foreground">
          Control OpenType build profiles, unicode-range subsetting, and domain referrer verification.
        </p>
      </header>

      <Section index="01" title="Foundry CDN" description="Origin host and signed license domain allowlist.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
          <Label htmlFor="fd-name">Foundry name</Label>
          <Input
            id="fd-name"
            value={name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "fd-name-error" : undefined}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((all) => ({ ...all, name: undefined }))
            }}
          />
          {errors.name && (
            <FieldHelp id="fd-name-error" error>
              {errors.name}
            </FieldHelp>
          )}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
          <Label htmlFor="fd-cdn">Webfont CDN host</Label>
          <Input
            id="fd-cdn"
            value={cdnHost}
            aria-invalid={errors.cdnHost ? true : undefined}
            aria-describedby="fd-cdn-help"
            onChange={(e) => {
              setCdnHost(e.target.value)
              setErrors((all) => ({ ...all, cdnHost: undefined }))
            }}
          />
          <FieldHelp id="fd-cdn-help" error={Boolean(errors.cdnHost)}>
            {errors.cdnHost ?? "DNS CNAME verification is required when rotating edge hosts."}
          </FieldHelp>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
          <Label htmlFor="fd-allow">Authorized domains</Label>
          <Input id="fd-allow" value={allowlist} onChange={(e) => setAllowlist(e.target.value)} />
          <FieldHelp>Comma-separated origins permitted to request self-hosted WOFF2 subsets.</FieldHelp>
        </div>
      </Section>

      <Section index="02" title="OpenType output" description="Default formats emitted on every tagged release.">
        <RadioCards value={bundle} onValueChange={(value) => setBundle(String(value))} aria-label="OpenType package profile">
          <RadioCardItem value="woff2-vf" meta="34 kB" description="Variable wght/opsz axes + Latin Extended unicode ranges">
            Webfont WOFF2 + Variable master
          </RadioCardItem>
          <RadioCardItem value="desktop-otf" meta="480 kB" description="Hinted PostScript CFF outlines for print & desktop apps">
            Desktop OTF + Static TTF
          </RadioCardItem>
          <RadioCardItem value="oem-full" meta="1.4 MB" description="Full glyph repertoire, CJK fallback metrics & SHA-256 manifest">
            Enterprise OEM + Broadcast archive
          </RadioCardItem>
        </RadioCards>
      </Section>

      <Section index="03" title="Subsetting & verification" description="Applied automatically before publishing to edge.">
        <SwitchRow label="Split Latin / Cyrillic by unicode-range" checked={rules.subset} onCheckedChange={setRule("subset")} />
        <SwitchRow label="Enforce HTTP Origin allowlist on WOFF2" checked={rules.referrer} onCheckedChange={setRule("referrer")} />
        <SwitchRow label="Strip legacy TrueType hinting tables" checked={rules.hintStrip} onCheckedChange={setRule("hintStrip")} />
        <SwitchRow label="Sign SHA-256 release manifests" checked={rules.signManifest} onCheckedChange={setRule("signManifest")} />
      </Section>

      <Section index="04" title="Signing key" description="Rotate or revoke the active release signing key.">
        <Alert variant="destructive" role="note">
          <AlertTitle>Revoke CDN signing key</AlertTitle>
          <AlertDescription>
            Immediately invalidates active CLI pull tokens and requires studios to re-authenticate.
          </AlertDescription>
          <AlertAction>
            <RevokeKeyDialog />
          </AlertAction>
        </Alert>
      </Section>

      <footer className="flex flex-wrap items-center justify-end gap-[8px] border-t border-(--ha-hair) pt-[16px]">
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.add({ title: "Manifest exported", description: "helve-distribution.json copied", type: "info" })}
        >
          <Package />
          Export JSON
        </Button>
        <Button type="submit" variant="default">
          Save configuration
        </Button>
      </footer>
    </form>
  )
}

function Section({
  index,
  title,
  description,
  children,
}: {
  index: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card className="grid grid-cols-[minmax(0,1fr)] gap-[16px] p-[20px] md:grid-cols-[224px_minmax(0,1fr)] md:gap-[24px]">
      <div>
        <span className="ha-index">{index}</span>
        <h2 className="mt-[6px] font-ha-display text-[17px] leading-none font-bold tracking-[-0.02em]">{title}</h2>
        <p className="mt-[6px] text-[13px] leading-[1.48] text-muted-foreground">{description}</p>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[14px]">{children}</div>
    </Card>
  )
}

function SwitchRow({
  label,
  checked,
  onCheckedChange,
}: {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <label className="flex min-h-[34px] cursor-pointer items-center justify-between gap-[16px] border-b border-(--ha-hair) pb-[10px] last:border-b-0 last:pb-0">
      <span className="text-[14px] font-medium text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}

function RevokeKeyDialog() {
  const [open, setOpen] = React.useState(false)
  const [typed, setTyped] = React.useState("")

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setTyped("")
      }}
    >
      <DialogTrigger render={<Button type="button" variant="destructive" size="sm" />}>Revoke key</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Revoke signing key?</DialogTitle>
          <DialogDescription>
            All CLI pull tokens tied to {FOUNDRY} will stop authenticating until a replacement key is issued.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-[6px]">
          <Label htmlFor="confirm-revoke">
            Type <span className="font-semibold text-foreground">{FOUNDRY}</span> to confirm
          </Label>
          <Input id="confirm-revoke" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
          <Button
            variant="destructive"
            size="sm"
            disabled={typed !== FOUNDRY}
            onClick={() => {
              setOpen(false)
              setTyped("")
              toast.add({ title: "Signing key revoked", description: "Issue a fresh key before the next build.", type: "warning" })
            }}
          >
            Confirm revoke
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
