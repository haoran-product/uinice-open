"use client"

/**
 * Settings template · Carbon Edge
 * Meridian Clearing operations & security console: flush 256px left panel (.ce-shell-nav) beside flat 0px Carbon Tiles
 * for bank rail routing (Fedwire / SEPA Instant / FAST / BOJ-NET), HMAC & Ed25519 API key rotation, IP allowlist &
 * dual-control risk switches, and a 3px top-bar Carbon Red Danger Alert with a 64px split-footer emergency rail freeze Dialog.
 *
 * Uses: Sidebar, Card, Input, Label, FieldHelp, RadioCards, Switch, Alert, Dialog, Button, Badge, Toaster / toast.
 * Copy to `app/settings/page.tsx`. If your root layout already mounts <Toaster>, drop the one in this file.
 */

import * as React from "react"
import { ArrowLeftRight, KeyRound, Landmark, Network, RefreshCw, ShieldCheck } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/carbon/alert"
import { Badge } from "@/components/carbon/badge"
import { Button } from "@/components/carbon/button"
import { Card } from "@/components/carbon/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/carbon/dialog"
import { FieldHelp, Input, Label } from "@/components/carbon/input"
import { RadioCardItem, RadioCards } from "@/components/carbon/radio-cards"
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
} from "@/components/carbon/sidebar"
import { Switch } from "@/components/carbon/switch"
import { Toaster, toast } from "@/components/carbon/toast"

const nav = [
  { label: "Rail routing", href: "/settings", icon: <Landmark />, active: true },
  { label: "Signing keys", href: "/settings/keys", icon: <KeyRound />, count: 2 },
  { label: "IP allowlist", href: "/settings/network", icon: <Network /> },
  { label: "Dual-control", href: "/settings/policy", icon: <ShieldCheck /> },
]

const ENTITY = "Meridian Clearing"
const initial = {
  entity: "Meridian Clearing SG",
  webhookHost: "console.meridianclear.io",
  allowlist: "203.116.42.0/24, 198.51.100.14/32",
  rail: "fast",
  keyScheme: "ed25519",
  policies: { dualControl: true, hardwareFailover: true, fxDriftHold: true },
}

const HOST_RE = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i

type FieldErrors = { entity?: string; webhookHost?: string }

function validate(entity: string, webhookHost: string): FieldErrors {
  return {
    entity: entity.trim() === "" ? "Enter a clearing entity name." : undefined,
    webhookHost: HOST_RE.test(webhookHost.trim()) ? undefined : "Enter a valid hostname such as console.meridianclear.io.",
  }
}

export default function SettingsPage() {
  return (
    <Toaster>
      <SidebarProvider>
        <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
          <Sidebar className="md:sticky md:top-0 md:h-dvh">
            <SidebarHeader name={ENTITY} caption="Settlement console" logo="MC" />
            <SidebarContent aria-label="Settings">
              <SidebarGroup>
                <SidebarGroupLabel>Security &amp; rails</SidebarGroupLabel>
                {nav.map((item) => (
                  <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                    {item.label}
                  </SidebarItem>
                ))}
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Clearing</SidebarGroupLabel>
                <SidebarItem href="/settlements" icon={<ArrowLeftRight />}>
                  Back to settlements
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter name="Claire Tan" email="c.tan@meridianclear.io" />
          </Sidebar>

          <main className="min-w-0 bg-background">
            <div className="min-h-dvh p-4 sm:px-8 sm:py-6">
              <SettingsForm />
            </div>
          </main>
        </div>
      </SidebarProvider>
    </Toaster>
  )
}

function SettingsForm() {
  const [entity, setEntity] = React.useState(initial.entity)
  const [webhookHost, setWebhookHost] = React.useState(initial.webhookHost)
  const [allowlist, setAllowlist] = React.useState(initial.allowlist)
  const [rail, setRail] = React.useState(initial.rail)
  const [keyScheme, setKeyScheme] = React.useState(initial.keyScheme)
  const [keyVersion, setKeyVersion] = React.useState(9)
  const [policies, setPolicies] = React.useState(initial.policies)
  const [errors, setErrors] = React.useState<FieldErrors>({})

  const setPolicy = (key: keyof typeof initial.policies) => (on: boolean) =>
    setPolicies((p) => ({ ...p, [key]: on }))

  return (
    <form
      className="mx-auto grid max-w-[880px] grid-cols-[minmax(0,1fr)] gap-4"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const found = validate(entity, webhookHost)
        setErrors(found)
        if (found.entity || found.webhookHost) {
          document.getElementById(found.entity ? "cl-entity" : "cl-host")?.focus()
          return
        }
        toast.add({ title: "Clearing policy saved", description: `${entity} · ${webhookHost}`, type: "success" })
      }}
      onReset={() => {
        setEntity(initial.entity)
        setWebhookHost(initial.webhookHost)
        setAllowlist(initial.allowlist)
        setRail(initial.rail)
        setKeyScheme(initial.keyScheme)
        setPolicies(initial.policies)
        setErrors({})
      }}
    >
      <header className="flex items-center gap-3 border-b border-(--ce-rule) pb-4">
        <SidebarTrigger className="-ml-1" />
        <div className="min-w-0">
          <p className="ce-meta text-muted-foreground">Operations / Clearing policy</p>
          <h1 className="mt-1 text-[28px] leading-[36px] font-normal tracking-normal text-foreground">
            Rail routing &amp; security
          </h1>
        </div>
      </header>

      <Section title="Clearing entity" description="Identity stamped on ISO 20022 instructions and signed webhooks.">
        <div className="grid gap-1.5">
          <Label htmlFor="cl-entity">Entity name</Label>
          <Input
            id="cl-entity"
            value={entity}
            aria-invalid={errors.entity ? true : undefined}
            aria-describedby={errors.entity ? "cl-entity-error" : undefined}
            onChange={(e) => {
              setEntity(e.target.value)
              setErrors((all) => ({ ...all, entity: undefined }))
            }}
          />
          {errors.entity && (
            <FieldHelp id="cl-entity-error" error>
              {errors.entity}
            </FieldHelp>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="cl-host">Webhook callback host</Label>
          <Input
            id="cl-host"
            value={webhookHost}
            aria-invalid={errors.webhookHost ? true : undefined}
            aria-describedby="cl-host-help"
            onChange={(e) => {
              setWebhookHost(e.target.value)
              setErrors((all) => ({ ...all, webhookHost: undefined }))
            }}
          />
          <FieldHelp id="cl-host-help" error={Boolean(errors.webhookHost)}>
            {errors.webhookHost ?? "TLS 1.3 mutual authentication is verified on every callback change."}
          </FieldHelp>
        </div>
      </Section>

      <Section title="Primary rail routing" description="Default domestic settlement rail for T+0 liquidity dispatch.">
        <RadioCards value={rail} onValueChange={(value) => setRail(String(value))} aria-label="Bank rail routing">
          <RadioCardItem value="fedwire" meta="T+0 · USD · 38ms">
            Fedwire · US-East
          </RadioCardItem>
          <RadioCardItem value="sepa" meta="T+0 · EUR · 41ms">
            SEPA Instant · EU-Central
          </RadioCardItem>
          <RadioCardItem value="fast" meta="T+0 · SGD · 29ms">
            FAST · Singapore
          </RadioCardItem>
          <RadioCardItem value="boj" meta="T+0 · JPY · 46ms">
            BOJ-NET · Tokyo
          </RadioCardItem>
        </RadioCards>
      </Section>

      <Section title="API signing key rotation" description="Dual-window overlap keeps previous key valid for 24 hours.">
        <RadioCards value={keyScheme} onValueChange={(value) => setKeyScheme(String(value))} aria-label="Signing scheme">
          <RadioCardItem value="ed25519" meta={`mk_live_ed25519_${String(keyVersion).padStart(2, "0")}`}>
            Ed25519 detached signature
          </RadioCardItem>
          <RadioCardItem value="hmac" meta={`mk_live_hmac256_${String(keyVersion).padStart(2, "0")}`}>
            HMAC-SHA256 fallback
          </RadioCardItem>
        </RadioCards>
        <div className="flex flex-wrap items-center justify-between gap-3 border border-(--ce-rule) bg-(--ce-layer-02) px-4 py-3">
          <div className="grid gap-0.5">
            <span className="ce-meta text-foreground">
              Active key · {keyScheme === "ed25519" ? "Ed25519" : "HMAC-SHA256"} v{String(keyVersion).padStart(2, "0")}
            </span>
            <span className="ce-label text-muted-foreground">Last rotated 14 days ago · 90-day policy</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success">Active</Badge>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setKeyVersion((v) => v + 1)
                toast.add({
                  title: "Signing key rotated",
                  description: `Issued v${String(keyVersion + 1).padStart(2, "0")}; prior key valid for 24h.`,
                  type: "success",
                })
              }}
            >
              <RefreshCw />
              Rotate key
            </Button>
          </div>
        </div>
      </Section>

      <Section title="IP allowlist &amp; dual-control" description="Risk controls enforced before any rail release.">
        <div className="grid gap-1.5">
          <Label htmlFor="cl-ips">Allowed egress CIDR blocks</Label>
          <Input id="cl-ips" value={allowlist} onChange={(e) => setAllowlist(e.target.value)} />
          <FieldHelp>Requests outside these ranges are rejected with HTTP 403 prior to signature verification.</FieldHelp>
        </div>
        <SwitchRow
          label="Enforce dual-control approval above USD 250,000"
          checked={policies.dualControl}
          onCheckedChange={setPolicy("dualControl")}
        />
        <SwitchRow
          label="Require hardware key for bank rail failover"
          checked={policies.hardwareFailover}
          onCheckedChange={setPolicy("hardwareFailover")}
        />
        <SwitchRow
          label="Auto-hold batches exceeding 5 bps FX drift"
          checked={policies.fxDriftHold}
          onCheckedChange={setPolicy("fxDriftHold")}
        />
      </Section>

      <Section title="Emergency rail freeze" description="Immediately halts outbound clearing across all four rails.">
        <Alert variant="destructive" role="note">
          <AlertTitle>Freeze outbound settlement rails</AlertTitle>
          <AlertDescription>Queued batches remain staged until two Treasury officers lift the lock.</AlertDescription>
          <AlertAction>
            <FreezeRails />
          </AlertAction>
        </Alert>
      </Section>

      <footer className="flex justify-end gap-2 border-t border-(--ce-rule) pt-4">
        <Button type="reset" variant="secondary">
          Discard
        </Button>
        <Button type="submit">Save policy</Button>
      </footer>
    </form>
  )
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Card className="grid grid-cols-[minmax(0,1fr)] gap-4 p-4 md:grid-cols-[224px_minmax(0,1fr)] md:gap-6">
      <div>
        <h2 className="text-[16px] leading-[22px] font-semibold tracking-normal text-foreground">{title}</h2>
        <p className="ce-label mt-1 text-muted-foreground">{description}</p>
      </div>
      <div className="grid min-w-0 gap-4">{children}</div>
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
    <label className="flex min-h-(--ce-row-sm) cursor-pointer items-center justify-between gap-4 border-b border-(--ce-rule) pb-3 last:border-b-0 last:pb-0">
      <span className="text-[14px] leading-[18px] tracking-[0.16px] text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}

function FreezeRails() {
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
      <DialogTrigger render={<Button type="button" variant="destructive" size="sm" />}>Freeze rails</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Freeze outbound rails for {ENTITY}?</DialogTitle>
          <DialogDescription>
            Fedwire, SEPA Instant, FAST, and BOJ-NET dispatches pause immediately. Dual-control sign-off is required to resume.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-1.5">
          <Label htmlFor="confirm-entity">
            Type <span className="font-semibold">{ENTITY}</span> to confirm
          </Label>
          <Input id="confirm-entity" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <Button
            variant="destructive"
            disabled={typed !== ENTITY}
            onClick={() => {
              setOpen(false)
              setTyped("")
              toast.add({
                title: "Outbound rails frozen",
                description: "All T+0 batches held pending dual-control release.",
                type: "warning",
              })
            }}
          >
            Confirm freeze
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
