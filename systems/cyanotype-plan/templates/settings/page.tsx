"use client"

/**
 * Settings template · Cyanotype Plan
 * Studio drawing standards & title-block settings: 28px Prussian coordinate grid (.hb-grid),
 * flat 244px sidebar rail, flat 6px .hb-board form sheet with .hb-chrome title block,
 * 38px .hb-field inputs, .hb-node RadioCards, Switches, and a full-perimeter Destructive Zone Alert.
 *
 * Uses: Sidebar, Card, Input, Label, FieldHelp, RadioCards, Switch, Alert, Dialog, Button, Toaster / toast.
 */

import * as React from "react"
import { KeyRound, Layers, Ruler, Settings, Stamp } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/cyanotype/alert"
import { Button } from "@/components/cyanotype/button"
import { Card } from "@/components/cyanotype/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/cyanotype/dialog"
import { FieldHelp, Input, Label } from "@/components/cyanotype/input"
import { RadioCardItem, RadioCards } from "@/components/cyanotype/radio-cards"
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
} from "@/components/cyanotype/sidebar"
import { Switch } from "@/components/cyanotype/switch"
import { Toaster, toast } from "@/components/cyanotype/toast"

const nav = [
  { label: "Drawing standards", href: "/settings", icon: <Settings />, active: true },
  { label: "Stamp signers", href: "/settings/signers", icon: <Stamp />, count: 4 },
  { label: "Plot scales", href: "/settings/scales", icon: <Ruler /> },
  { label: "CAD connectors", href: "/settings/connectors", icon: <KeyRound /> },
]

const STUDIO = "Kōzō Structural Studio"
const initial = {
  name: STUDIO,
  domain: "review.kozo-struct.io",
  format: "iso-a1",
  rules: { clashFlag: true, peStamp: true, archivePdf: false },
}

const DOMAIN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i

type FieldErrors = { name?: string; domain?: string }

function validate(name: string, domain: string): FieldErrors {
  return {
    name: name.trim() === "" ? "Enter a studio name for the title block." : undefined,
    domain: DOMAIN.test(domain.trim()) ? undefined : "Enter a valid host like review.kozo-struct.io.",
  }
}

export default function SettingsPage() {
  return (
    <Toaster>
      <SidebarProvider>
        <div className="hb-grid grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[14px] bg-background p-[10px] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)] md:p-[14px]">
          <Sidebar className="md:sticky md:top-[14px] md:h-[calc(100dvh-28px)]">
            <SidebarHeader name={STUDIO} caption="Spec · ISO A1" logo="K" />
            <SidebarContent aria-label="Standards">
              <SidebarGroup>
                <SidebarGroupLabel>Standards</SidebarGroupLabel>
                {nav.map((item) => (
                  <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                    {item.label}
                  </SidebarItem>
                ))}
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Workbench</SidebarGroupLabel>
                <SidebarItem href="/sheets" icon={<Layers />}>
                  Back to register
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter name="Hannah Lindholm" email="hannah@kozo-struct.io" />
          </Sidebar>

          <main className="min-w-0">
            <div className="hb-board hb-grid flex min-h-[calc(100dvh-28px)] flex-col overflow-hidden bg-background/95">
              <div className="hb-chrome">
                <span>Sheet Spec · Title-Block Configuration</span>
                <span>ISO 128 · Tolerance ±1.5mm</span>
              </div>
              <div className="p-[18px] sm:p-[28px]">
                <SettingsForm />
              </div>
            </div>
          </main>
        </div>
      </SidebarProvider>
    </Toaster>
  )
}

function SettingsForm() {
  const [name, setName] = React.useState(initial.name)
  const [domain, setDomain] = React.useState(initial.domain)
  const [format, setFormat] = React.useState(initial.format)
  const [rules, setRules] = React.useState(initial.rules)
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [saved, setSaved] = React.useState(initial)
  const [archiveOpen, setArchiveOpen] = React.useState(false)
  const [confirmText, setConfirmText] = React.useState("")

  const dirty =
    name !== saved.name ||
    domain !== saved.domain ||
    format !== saved.format ||
    rules.clashFlag !== saved.rules.clashFlag ||
    rules.peStamp !== saved.rules.peStamp ||
    rules.archivePdf !== saved.rules.archivePdf

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(name, domain)
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.domain) return
    setSaved({ name, domain, format, rules })
    toast.add({
      title: "Drawing standards updated",
      description: `Title block synced for ${name.trim()} (${format.toUpperCase()}).`,
      type: "success",
    })
  }

  function handleDiscard() {
    setName(saved.name)
    setDomain(saved.domain)
    setFormat(saved.format)
    setRules(saved.rules)
    setErrors({})
  }

  return (
    <form onSubmit={handleSave} className="mx-auto flex max-w-[760px] flex-col gap-[24px]">
      <header className="hb-rule flex flex-wrap items-end justify-between gap-[14px] pb-[18px]">
        <div className="flex items-start gap-[12px]">
          <SidebarTrigger className="mt-[2px]" />
          <div>
            <p className="hb-coord mb-[4px] text-(--hb-brand-text)">Spec 03 · Studio Configuration</p>
            <h1 className="hb-display text-[26px] leading-[1.1] sm:text-[30px]">Drawing Standards</h1>
            <p className="mt-[4px] text-[13.5px] text-muted-foreground">
              Control default title-block metadata, ISO sheet scale, and structural stamp gates.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-[8px]">
          <Button type="button" variant="ghost" size="sm" disabled={!dirty} onClick={handleDiscard}>
            Discard
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={() => toast.add({ title: "Spec JSON exported", type: "info" })}>
            Export spec
          </Button>
          <Button type="submit" size="sm" disabled={!dirty}>
            Save standards
          </Button>
        </div>
      </header>

      {/* 01 · Title-block identity */}
      <Card className="gap-[16px] p-[20px]">
        <div>
          <span className="hb-coord text-(--hb-brand-text)">01 · Title Block</span>
          <h2 className="hb-display mt-[4px] text-[17px]">Practice identity</h2>
        </div>
        <div className="grid gap-[16px] sm:grid-cols-2">
          <div>
            <Label htmlFor="studio-name">Studio name</Label>
            <Input
              id="studio-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? (
              <FieldHelp error>{errors.name}</FieldHelp>
            ) : (
              <FieldHelp>Printed in the lower-right title block of every issued sheet.</FieldHelp>
            )}
          </div>
          <div>
            <Label htmlFor="studio-domain">Transmittal host</Label>
            <Input
              id="studio-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              aria-invalid={Boolean(errors.domain)}
              className="font-hb-mono"
            />
            {errors.domain ? (
              <FieldHelp error>{errors.domain}</FieldHelp>
            ) : (
              <FieldHelp>Used for QR sheet verification links on plotted sets.</FieldHelp>
            )}
          </div>
        </div>
      </Card>

      {/* 02 · Sheet format */}
      <Card className="gap-[16px] p-[20px]">
        <div>
          <span className="hb-coord text-(--hb-brand-text)">02 · Sheet Format</span>
          <h2 className="hb-display mt-[4px] text-[17px]">Default plot size & grid ratio</h2>
        </div>
        <RadioCards value={format} onValueChange={(v) => setFormat(String(v))} className="sm:grid-cols-3">
          <RadioCardItem value="iso-a1" meta="1:50" description="841 × 594mm · Floor & structural plans">
            ISO A1
          </RadioCardItem>
          <RadioCardItem value="iso-a0" meta="1:100" description="1189 × 841mm · Master site datums">
            ISO A0
          </RadioCardItem>
          <RadioCardItem value="arch-d" meta='1/4"' description="36 × 24 in · North American permit sets">
            ARCH D
          </RadioCardItem>
        </RadioCards>
      </Card>

      {/* 03 · Review gates */}
      <Card className="gap-[14px] p-[20px]">
        <div>
          <span className="hb-coord text-(--hb-brand-text)">03 · Tolerance & Sign-Off Gates</span>
          <h2 className="hb-display mt-[4px] text-[17px]">Automated QA checks</h2>
        </div>
        <div className="divide-y divide-(--hb-hair)">
          <div className="flex items-center justify-between gap-[16px] py-[12px]">
            <div>
              <p className="font-medium text-foreground">Auto-flag ±1.5mm structural clashes</p>
              <p className="text-[13px] text-muted-foreground">Block transmittal if beam soffit or duct clearance drifts beyond tolerance.</p>
            </div>
            <Switch
              checked={rules.clashFlag}
              onCheckedChange={(checked) => setRules((r) => ({ ...r, clashFlag: checked }))}
              aria-label="Auto-flag structural clashes"
            />
          </div>
          <div className="flex items-center justify-between gap-[16px] py-[12px]">
            <div>
              <p className="font-medium text-foreground">Require PE stamp before Rev bump</p>
              <p className="text-[13px] text-muted-foreground">Lock Rev 05 issuance until structural engineer cryptographic sign-off.</p>
            </div>
            <Switch
              checked={rules.peStamp}
              onCheckedChange={(checked) => setRules((r) => ({ ...r, peStamp: checked }))}
              aria-label="Require PE stamp"
            />
          </div>
          <div className="flex items-center justify-between gap-[16px] pt-[12px]">
            <div>
              <p className="font-medium text-foreground">Watermark superseded PDF plots</p>
              <p className="text-[13px] text-muted-foreground">Stamp prior revisions automatically when a newer sheet enters IFC.</p>
            </div>
            <Switch
              checked={rules.archivePdf}
              onCheckedChange={(checked) => setRules((r) => ({ ...r, archivePdf: checked }))}
              aria-label="Watermark superseded PDF plots"
            />
          </div>
        </div>
      </Card>

      {/* 04 · Destructive zone */}
      <Alert variant="destructive">
        <AlertTitle>Archive CD-04 drawing set</AlertTitle>
        <AlertDescription>
          Freezing this drawing package locks all 136 ISO A1 sheets to read-only archival status. Active RFIs must be closed first.
        </AlertDescription>
        <AlertAction>
          <Dialog open={archiveOpen} onOpenChange={setArchiveOpen}>
            <DialogTrigger render={<Button variant="destructive" size="sm" />}>Archive set</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm archival freeze</DialogTitle>
                <DialogDescription>
                  Type <span className="font-hb-mono text-foreground">CD-04</span> to lock the package and revoke draft write tokens.
                </DialogDescription>
              </DialogHeader>
              <div className="py-[14px]">
                <Label htmlFor="confirm-pkg">Package code</Label>
                <Input
                  id="confirm-pkg"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="CD-04"
                  className="font-hb-mono"
                />
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                <Button
                  variant="destructive"
                  disabled={confirmText.trim() !== "CD-04"}
                  onClick={() => {
                    setArchiveOpen(false)
                    setConfirmText("")
                    toast.add({ title: "Package CD-04 archived", type: "warning" })
                  }}
                >
                  Freeze package
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </AlertAction>
      </Alert>
    </form>
  )
}
