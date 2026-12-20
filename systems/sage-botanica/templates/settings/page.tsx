"use client"

/**
 * Settings template · Sage Botanica
 * Workspace settings laid directly on `.sb-botanical-canvas`: flat 244px Sidebar + 14px botanical Cards
 * with Sage Botanica 46px stem-lined Inputs, `RadioCards` featuring parabolic `.sb-scoop` price bays,
 * squircle-thumb `Switch` rows, a warm-clay destructive Alert, and a leaf-cut confirm Dialog.
 *
 * Uses: Sidebar, Card, Input, Label, FieldHelp, RadioCards, Switch, Alert, Dialog, Button, Toaster / toast.
 */

import * as React from "react"
import { CreditCard, KeyRound, Package, Settings, Users } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/sage/alert"
import { Button } from "@/components/sage/button"
import { Card } from "@/components/sage/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/sage/dialog"
import { FieldHelp, Input, Label } from "@/components/sage/input"
import { RadioCardItem, RadioCards } from "@/components/sage/radio-cards"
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
} from "@/components/sage/sidebar"
import { Switch } from "@/components/sage/switch"
import { Toaster, toast } from "@/components/sage/toast"

const nav = [
  { label: "General", href: "/settings", icon: <Settings />, active: true },
  { label: "Members", href: "/settings/members", icon: <Users />, count: 4 },
  { label: "Billing", href: "/settings/billing", icon: <CreditCard /> },
  { label: "API keys", href: "/settings/api-keys", icon: <KeyRound /> },
]

const WORKSPACE = "Marlo Market"
const initial = {
  name: WORKSPACE,
  domain: "shop.marlo.example",
  plan: "lifetime",
  alerts: { weekly: true, refunds: true, news: false },
}

const DOMAIN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i

type FieldErrors = { name?: string; domain?: string }

function validate(name: string, domain: string): FieldErrors {
  return {
    name: name.trim() === "" ? "Enter a workspace name." : undefined,
    domain: DOMAIN.test(domain.trim()) ? undefined : "Enter a domain like shop.marlo.example.",
  }
}

export default function SettingsPage() {
  return (
    <Toaster>
      <SidebarProvider>
        <div className="sb-botanical-canvas grid min-h-dvh grid-cols-[minmax(0,1fr)] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)]">
          <Sidebar className="md:sticky md:top-0 md:h-dvh">
            <SidebarHeader name={WORKSPACE} caption="Botanical studio" logo="M" />
            <SidebarContent aria-label="Settings">
              <SidebarGroup>
                <SidebarGroupLabel>Settings</SidebarGroupLabel>
                {nav.map((item) => (
                  <SidebarItem key={item.label} href={item.href} icon={item.icon} count={item.count} active={item.active}>
                    {item.label}
                  </SidebarItem>
                ))}
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarItem href="/orders" icon={<Package />}>
                  Back to orders
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter name="Lena Fischer" email="lena@marlo.shop" />
          </Sidebar>

          <main className="min-w-0 px-[19px] py-[22px] sm:px-[28px] sm:py-[26px]">
            <SettingsForm />
          </main>
        </div>
      </SidebarProvider>
    </Toaster>
  )
}

function SettingsForm() {
  const [name, setName] = React.useState(initial.name)
  const [domain, setDomain] = React.useState(initial.domain)
  const [plan, setPlan] = React.useState(initial.plan)
  const [alerts, setAlerts] = React.useState(initial.alerts)
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const setAlert = (key: keyof typeof initial.alerts) => (on: boolean) => setAlerts((a) => ({ ...a, [key]: on }))

  return (
    <form
      className="mx-auto grid max-w-[880px] grid-cols-[minmax(0,1fr)] gap-[16px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const found = validate(name, domain)
        setErrors(found)
        if (found.name || found.domain) {
          document.getElementById(found.name ? "ws-name" : "ws-domain")?.focus()
          return
        }
        toast.add({ title: "Changes saved", description: `${name} · ${domain}`, type: "success" })
      }}
      onReset={() => {
        setName(initial.name)
        setDomain(initial.domain)
        setPlan(initial.plan)
        setAlerts(initial.alerts)
        setErrors({})
      }}
    >
      <header className="mb-[6px] flex items-center gap-[12px]">
        <SidebarTrigger className="-ml-1" />
        <div className="min-w-0">
          <p className="sb-kicker">Workspace configuration</p>
          <h1 className="mt-[4px] font-sb-display text-[26px] leading-[31px] font-semibold tracking-[-0.02em] sm:text-[32px] sm:leading-[38px]">
            General
          </h1>
          <p className="mt-[4px] text-[13px] text-(--sb-mist)">Workspace name, plan and notifications</p>
        </div>
      </header>

      <Section title="Workspace" description="Shown on invites and invoices.">
        <div className="grid gap-[6px]">
          <Label htmlFor="ws-name">Name</Label>
          <Input
            id="ws-name"
            value={name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "ws-name-error" : undefined}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((all) => ({ ...all, name: undefined }))
            }}
          />
          {errors.name && (
            <FieldHelp id="ws-name-error" error>
              {errors.name}
            </FieldHelp>
          )}
        </div>
        <div className="grid gap-[6px]">
          <Label htmlFor="ws-domain">Domain</Label>
          <Input
            id="ws-domain"
            value={domain}
            aria-invalid={errors.domain ? true : undefined}
            aria-describedby="ws-domain-help"
            onChange={(e) => {
              setDomain(e.target.value)
              setErrors((all) => ({ ...all, domain: undefined }))
            }}
          />
          <FieldHelp id="ws-domain-help" error={Boolean(errors.domain)}>
            {errors.domain ?? "Changing it means verifying DNS again."}
          </FieldHelp>
        </div>
      </Section>

      <Section title="Plan" description="Doesn’t renew on its own when it ends.">
        <RadioCards value={plan} onValueChange={(value) => setPlan(String(value))} aria-label="Plan">
          <RadioCardItem value="lifetime" meta="$129">
            Lifetime
          </RadioCardItem>
          <RadioCardItem value="yearly" meta="$79">
            Yearly · 365 days
          </RadioCardItem>
          <RadioCardItem value="monthly" meta="$9.99">
            Monthly · 30 days
          </RadioCardItem>
        </RadioCards>
      </Section>

      <Section title="Notifications" description="Sent to lena@marlo.shop.">
        <SwitchRow label="Weekly report" checked={alerts.weekly} onCheckedChange={setAlert("weekly")} />
        <SwitchRow label="Refund alerts" checked={alerts.refunds} onCheckedChange={setAlert("refunds")} />
        <SwitchRow label="Product news" checked={alerts.news} onCheckedChange={setAlert("news")} />
      </Section>

      <Section title="Danger zone" description="You can restore it within 30 days.">
        <Alert variant="destructive" role="note">
          <AlertTitle>Delete workspace</AlertTitle>
          <AlertDescription>All orders and settings go with it.</AlertDescription>
          <AlertAction>
            <DeleteWorkspace />
          </AlertAction>
        </Alert>
      </Section>

      <footer className="flex justify-end gap-[10px] pt-[6px]">
        <Button type="reset" variant="ghost">
          Cancel
        </Button>
        <Button type="submit">Save changes</Button>
      </footer>
    </form>
  )
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Card className="grid grid-cols-[minmax(0,1fr)] gap-[16px] p-[19px] md:grid-cols-[224px_minmax(0,1fr)] md:gap-[24px]">
      <div>
        <h2 className="font-sb-display text-[16px] leading-[22px] font-semibold tracking-[-0.015em]">{title}</h2>
        <p className="mt-[4px] text-[12px] leading-[18px] text-(--sb-mist)">{description}</p>
      </div>
      <div className="grid min-w-0 gap-[14px]">{children}</div>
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
    <label className="flex cursor-pointer items-center justify-between gap-[16px] rounded-[12px] bg-(--sb-dew) px-[14px] py-[12px]">
      <span className="text-[14px] font-medium text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}

function DeleteWorkspace() {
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
      <DialogTrigger render={<Button type="button" variant="destructive" size="sm" />}>Delete</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Delete {WORKSPACE}?</DialogTitle>
          <DialogDescription>
            All orders and settings go with it. You can restore the workspace within 30 days.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-[6px]">
          <Label htmlFor="confirm-name">
            Type <span className="font-semibold text-foreground">{WORKSPACE}</span> to confirm
          </Label>
          <Input id="confirm-name" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
          <Button
            variant="destructive"
            size="sm"
            disabled={typed !== WORKSPACE}
            onClick={() => {
              setOpen(false)
              setTyped("")
              toast.add({ title: `${WORKSPACE} scheduled for deletion`, description: "Restore it within 30 days.", type: "warning" })
            }}
          >
            Delete workspace
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
