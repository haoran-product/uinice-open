"use client"

/**
 * Settings template · Terracotta Linen (Alder Editorial)
 * Publication preferences inside the warm-linen editorial shell: flush 256px sidebar beside a 16px-radius
 * `.tl-page-sheet` with a 64px top header, 0.5px-hairline `.tl-frame` form sections, masthead domain & mail
 * authentication inputs, membership tier radio cards, editorial desk switches, and a crimson archive danger zone.
 *
 * Uses: Sidebar, Card, Input, Label, FieldHelp, RadioCards, Switch, Alert, Dialog, Button, Toaster / toast.
 * Copy to `app/settings/page.tsx`. Below md the nav becomes a drawer opened by <SidebarTrigger />.
 */

import * as React from "react"
import { BookOpen, CreditCard, MailCheck, Settings, Users } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/terracotta/alert"
import { Button } from "@/components/terracotta/button"
import { Card } from "@/components/terracotta/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/terracotta/dialog"
import { FieldHelp, Input, Label } from "@/components/terracotta/input"
import { RadioCardItem, RadioCards } from "@/components/terracotta/radio-cards"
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
} from "@/components/terracotta/sidebar"
import { Switch } from "@/components/terracotta/switch"
import { Toaster, toast } from "@/components/terracotta/toast"

const nav = [
  { label: "Publication", href: "/settings", icon: <Settings />, active: true },
  { label: "Editorial desk", href: "/settings/editors", icon: <Users />, count: 6 },
  { label: "Memberships", href: "/settings/memberships", icon: <CreditCard /> },
  { label: "Mail & DKIM", href: "/settings/mail", icon: <MailCheck /> },
]

const PUBLICATION = "Alder Editorial"
const initial = {
  name: PUBLICATION,
  domain: "alderpress.co",
  sender: "dispatch@alderpress.co",
  tier: "patron",
  alerts: { digest: true, proofs: true, bounce: false },
}

const DOMAIN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i

type FieldErrors = { name?: string; domain?: string }

function validate(name: string, domain: string): FieldErrors {
  return {
    name: name.trim() === "" ? "Enter a publication masthead name." : undefined,
    domain: DOMAIN.test(domain.trim()) ? undefined : "Enter a domain like alderpress.co.",
  }
}

export default function SettingsPage() {
  return (
    <Toaster>
      <SidebarProvider>
        <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-(--tl-linen) text-[14px] leading-[1.4] text-foreground md:grid-cols-[256px_minmax(0,1fr)]">
          <Sidebar className="md:sticky md:top-0 md:h-dvh">
            <SidebarHeader name={PUBLICATION} caption="Studio settings" logo="A" />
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
                <SidebarGroupLabel>Studio</SidebarGroupLabel>
                <SidebarItem href="/issues" icon={<BookOpen />}>
                  Back to issues
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter name="Clara Lindholm" email="clara@alderpress.co" />
          </Sidebar>

          <main className="min-w-0 p-[12px]">
            <div className="tl-page-sheet flex min-h-[calc(100dvh-24px)] flex-col overflow-hidden">
              <header className="flex min-h-[64px] items-center gap-[12px] border-b-[0.5px] border-(--tl-hair) px-[16px] py-[12px] sm:px-[24px]">
                <SidebarTrigger className="-ml-[4px]" />
                <div className="min-w-0">
                  <h1 className="text-[20px] leading-[1.25] font-semibold text-foreground">Publication</h1>
                  <p className="tl-meta text-(--tl-ink-3)">Masthead domain, mail authentication, reader tiers and desk alerts</p>
                </div>
              </header>
              <div className="p-[16px] sm:p-[24px]">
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
  const [sender, setSender] = React.useState(initial.sender)
  const [tier, setTier] = React.useState(initial.tier)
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
          document.getElementById(found.name ? "pub-name" : "pub-domain")?.focus()
          return
        }
        toast.add({ title: "Publication saved", description: `${name} · ${domain}`, type: "success" })
      }}
      onReset={() => {
        setName(initial.name)
        setDomain(initial.domain)
        setSender(initial.sender)
        setTier(initial.tier)
        setAlerts(initial.alerts)
        setErrors({})
      }}
    >
      <Section title="Masthead &amp; mail" description="Shown on weekly dispatches, colophons, and SPF/DKIM headers.">
        <div>
          <Label htmlFor="pub-name">Masthead name</Label>
          <Input
            id="pub-name"
            value={name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "pub-name-error" : undefined}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((all) => ({ ...all, name: undefined }))
            }}
          />
          {errors.name && (
            <FieldHelp id="pub-name-error" error>
              {errors.name}
            </FieldHelp>
          )}
        </div>
        <div>
          <Label htmlFor="pub-domain">Custom domain</Label>
          <Input
            id="pub-domain"
            value={domain}
            aria-invalid={errors.domain ? true : undefined}
            aria-describedby="pub-domain-help"
            onChange={(e) => {
              setDomain(e.target.value)
              setErrors((all) => ({ ...all, domain: undefined }))
            }}
          />
          <FieldHelp id="pub-domain-help" error={Boolean(errors.domain)}>
            {errors.domain ?? "SPF, DKIM and DMARC records verified for alderpress.co."}
          </FieldHelp>
        </div>
        <div>
          <Label htmlFor="pub-sender">Newsletter sender address</Label>
          <Input id="pub-sender" value={sender} onChange={(e) => setSender(e.target.value)} />
        </div>
      </Section>

      <Section title="Default reader tier" description="Pre-selected option on the public membership card.">
        <RadioCards value={tier} onValueChange={(value) => setTier(String(value))} aria-label="Default reader tier">
          <RadioCardItem value="patron" meta="$18 / mo">
            Patron · Print + Digital
          </RadioCardItem>
          <RadioCardItem value="annual" meta="$84 / yr">
            Annual · Digital archive
          </RadioCardItem>
          <RadioCardItem value="monthly" meta="$9 / mo">
            Monthly · Weekly dispatch
          </RadioCardItem>
        </RadioCards>
      </Section>

      <Section title="Editorial notifications" description="Delivered to clara@alderpress.co.">
        <SwitchRow label="Weekly readership digest" checked={alerts.digest} onCheckedChange={setAlert("digest")} />
        <SwitchRow label="Proof sign-off alerts" checked={alerts.proofs} onCheckedChange={setAlert("proofs")} />
        <SwitchRow label="Mail bounce &amp; DNS warnings" checked={alerts.bounce} onCheckedChange={setAlert("bounce")} />
      </Section>

      <Section title="Archive publication" description="Unlists the masthead; recoverable for 30 days.">
        <Alert variant="destructive" role="note">
          <AlertTitle>Archive {PUBLICATION}</AlertTitle>
          <AlertDescription>Pauses scheduled Friday dispatches and locks subscriber billing.</AlertDescription>
          <AlertAction>
            <ArchivePublication />
          </AlertAction>
        </Alert>
      </Section>

      <footer className="flex justify-end gap-[10px] pt-[8px]">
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
    <Card className="grid grid-cols-[minmax(0,1fr)] gap-[16px] p-[24px] md:grid-cols-[224px_minmax(0,1fr)] md:gap-[24px]">
      <div>
        <h2 className="text-[15px] leading-[1.4] font-semibold text-foreground">{title}</h2>
        <p className="mt-[4px] text-[13px] leading-[1.4] text-(--tl-ink-3)">{description}</p>
      </div>
      <div className="grid min-w-0 gap-[16px]">{children}</div>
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
    <label className="flex min-h-[36px] cursor-pointer items-center justify-between gap-[16px] border-b-[0.5px] border-(--tl-hair) pb-[10px] last:border-b-0 last:pb-0">
      <span className="text-[14px] text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}

function ArchivePublication() {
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
      <DialogTrigger render={<Button type="button" variant="destructive" size="sm" />}>Archive</DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Archive {PUBLICATION}?</DialogTitle>
          <DialogDescription>
            Scheduled issues pause immediately. You can restore the publication within 30 days.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Label htmlFor="confirm-pub">
            Type <span className="font-semibold">{PUBLICATION}</span> to confirm
          </Label>
          <Input id="confirm-pub" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
          <Button
            variant="destructive"
            size="sm"
            disabled={typed !== PUBLICATION}
            onClick={() => {
              setOpen(false)
              setTyped("")
              toast.add({
                title: `${PUBLICATION} scheduled for archive`,
                description: "Restore it within 30 days from Studio settings.",
                type: "warning",
              })
            }}
          >
            Archive publication
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
