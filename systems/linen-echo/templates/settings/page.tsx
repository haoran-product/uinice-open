"use client"

/**
 * Settings Template · Linen Echo
 * Museum Institutional Account & Audio Guide Project Settings: 256px #FAFAFA sidebar, 52px
 * hairline header, 42px ink-underlined tabs, 16px optical-ring CellGroup cards with chevron
 * Select triggers, 36x20 switches, 4px-track solid-dot sliders, RadioCards distribution tiers,
 * curator access table, and SlideToConfirm release control.
 */

import * as React from "react"
import {
  Building2Icon,
  GlobeIcon,
  HeadphonesIcon,
  LandmarkIcon,
  MoonIcon,
  RadioIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
  UsersIcon,
  Volume2Icon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/linen/alert"
import { Badge } from "@/components/linen/badge"
import { Button } from "@/components/linen/button"
import {
  Cell,
  CellColorPicker,
  CellGroup,
  CellSelect,
  CellSlider,
  CellSwitch,
} from "@/components/linen/cell"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/linen/data-table"
import { Input, Label } from "@/components/linen/input"
import { RadioCardItem, RadioCards } from "@/components/linen/radio-cards"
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
} from "@/components/linen/sidebar"
import { SlideToConfirm } from "@/components/linen/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/linen/tabs"

const CURATORS = [
  { name: "Linnea Bergstrom", role: "Chief Curator", wing: "Porcelain Pavilion", access: "Publisher" },
  { name: "Henrik Sato", role: "Acoustic Producer", wing: "All Wings", access: "Publisher" },
  { name: "Nadia Osei", role: "Education Lead", wing: "East Courtyard", access: "Editor" },
  { name: "Tomasz Kowalski", role: "Archival Researcher", wing: "North Print Room", access: "Reviewer" },
]

export default function SettingsTemplatePage() {
  const [institution, setInstitution] = React.useState("Marrow Museum of Decorative Arts")
  const [exhibitionCode, setExhibitionCode] = React.useState("AUTUMN-2026-WEST")
  const [defaultLocale, setDefaultLocale] = React.useState("en-gb")
  const [audioCodec, setAudioCodec] = React.useState("opus48")
  const [loudness, setLoudness] = React.useState(68)
  const [offlineSync, setOfflineSync] = React.useState(true)
  const [beaconTrigger, setBeaconTrigger] = React.useState(true)
  const [transcriptCaptions, setTranscriptCaptions] = React.useState(true)
  const [distribution, setDistribution] = React.useState("hybrid")
  const [badgeAccent, setBadgeAccent] = React.useState("#0f0f10")
  const [savedNotice, setSavedNotice] = React.useState(false)
  const [dark, setDark] = React.useState(false)

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full bg-background font-le-sans text-foreground">
        <Sidebar className="sticky top-0 hidden h-screen md:flex">
          <SidebarHeader
            name="Marrow Audio Desk"
            caption="Institution Settings"
            logo={<LandmarkIcon className="size-[15px]" />}
          />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarItem active icon={<Building2Icon />}>
                Institution Profile
              </SidebarItem>
              <SidebarItem icon={<HeadphonesIcon />}>
                Gallery Handsets
              </SidebarItem>
              <SidebarItem icon={<UsersIcon />} count={4}>
                Curatorial Team
              </SidebarItem>
              <SidebarItem icon={<RadioIcon />}>
                Wayfinding Beacons
              </SidebarItem>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Governance</SidebarGroupLabel>
              <SidebarItem icon={<ShieldCheckIcon />}>
                Rights &amp; Licensing
              </SidebarItem>
              <SidebarItem icon={<GlobeIcon />}>
                Multilingual Packs
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Linnea Bergstrom" email="curatorial@marrowmuseum.org" />
        </Sidebar>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="le-topbar sticky top-0 z-20 flex items-center justify-between gap-[12px] px-[20px]">
            <div className="flex items-center gap-[8px]">
              <SidebarTrigger className="hidden md:inline-flex" />
              <span className="font-le-display text-[17px] leading-[22px] font-medium tracking-[-0.06px]">
                Institution &amp; Guide Settings
              </span>
            </div>
            <div className="flex items-center gap-[6px]">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSavedNotice(true)}
              >
                Save Draft
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Toggle color theme"
                onClick={toggleTheme}
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </Button>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-[820px] flex-1 flex-col gap-[22px] px-[18px] py-[24px] sm:px-[28px]">
            <div>
              <h1 className="le-display-page text-foreground">
                Exhibition Guide Configuration
              </h1>
              <p className="mt-[4px] text-[13px] leading-[19px] text-(--le-muted)">
                Configure institutional identity, gallery playback calibration, and curatorial publishing access.
              </p>
            </div>

            {savedNotice && (
              <Alert variant="success">
                <ShieldCheckIcon />
                <AlertTitle>Project configuration saved</AlertTitle>
                <AlertDescription>
                  Updated acoustic calibration and institutional defaults are staged for the next handset sync.
                </AlertDescription>
              </Alert>
            )}

            <Tabs defaultValue="institution" className="gap-[20px]">
              <TabsList>
                <TabsTrigger value="institution">Institution</TabsTrigger>
                <TabsTrigger value="playback">Playback</TabsTrigger>
                <TabsTrigger value="team">Curators</TabsTrigger>
              </TabsList>

              <TabsContent value="institution" className="flex flex-col gap-[20px]">
                <div className="le-ring-card grid grid-cols-1 gap-[14px] p-[18px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[6px]">
                    <Label htmlFor="inst-name">Institution Name</Label>
                    <Input
                      id="inst-name"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <Label htmlFor="exh-code">Exhibition Release Code</Label>
                    <Input
                      id="exh-code"
                      value={exhibitionCode}
                      onChange={(e) => setExhibitionCode(e.target.value)}
                      className="le-figure font-le-mono text-[13px]"
                    />
                  </div>
                </div>

                <CellGroup
                  title="Guide Language & Wayfinding"
                  description="Default track behavior for QR wall placards and loaned gallery handsets."
                >
                  <CellSelect
                    icon={<GlobeIcon />}
                    label="Primary Guide Language"
                    description="Fallback language when a visitor scans an exhibit plaque"
                    value={defaultLocale}
                    onValueChange={(v) => v && setDefaultLocale(v)}
                    options={[
                      { value: "en-gb", label: "English (Gallery Standard)" },
                      { value: "fr-fr", label: "French (Edition Musée)" },
                      { value: "ja-jp", label: "Japanese (Standard Curatorial)" },
                      { value: "de-de", label: "German (Ausstellung)" },
                    ]}
                  />
                  <CellSwitch
                    icon={<RadioIcon />}
                    label="Proximity gallery triggers"
                    description="Pre-queue stop numbers gently as visitors enter each wing"
                    checked={beaconTrigger}
                    onCheckedChange={setBeaconTrigger}
                  />
                  <CellSwitch
                    icon={<SlidersHorizontalIcon />}
                    label="Synchronized reading captions"
                    description="Display word-paced transcript lines for accessible listening"
                    checked={transcriptCaptions}
                    onCheckedChange={setTranscriptCaptions}
                  />
                  <CellColorPicker
                    label="Wayfinding Card Swatch"
                    description="Accent register for printed floor maps and exhibit cover gradients"
                    value={badgeAccent}
                    onValueChange={setBadgeAccent}
                    showInput
                  />
                </CellGroup>

                <div className="flex flex-col gap-[8px]">
                  <div className="px-[2px]">
                    <h3 className="font-le-display text-[15px] font-medium text-foreground">
                      Visitor Distribution Mode
                    </h3>
                    <p className="text-[13px] text-(--le-muted)">
                      Choose how seasonal exhibition packages sync to gallery devices.
                    </p>
                  </div>
                  <RadioCards value={distribution} onValueChange={(v) => setDistribution(String(v))}>
                    <RadioCardItem
                      value="hybrid"
                      meta="180 units"
                      description="Syncs to loaned museum handsets overnight and streams lightweight web QR links."
                    >
                      Handsets + Visitor Mobile Web
                    </RadioCardItem>
                    <RadioCardItem
                      value="offline"
                      meta="Zero Wi-Fi"
                      description="Encrypted local bundle preloaded onto gallery docking stations each morning."
                    >
                      Offline Docking Stations Only
                    </RadioCardItem>
                  </RadioCards>
                </div>
              </TabsContent>

              <TabsContent value="playback" className="flex flex-col gap-[20px]">
                <CellGroup
                  title="Acoustic Mastering"
                  description="Uniform loudness and encoding defaults across all narrator takes."
                >
                  <CellSelect
                    icon={<Volume2Icon />}
                    label="Export Audio Format"
                    description="Master delivery format pushed to gallery devices"
                    value={audioCodec}
                    onValueChange={(v) => v && setAudioCodec(v)}
                    options={[
                      { value: "opus48", label: "Opus 48 kHz · Compact High-Clarity" },
                      { value: "flac48", label: "FLAC 48 kHz · Archival Lossless" },
                      { value: "aac128", label: "AAC 128 kbps · Universal Web" },
                    ]}
                  />
                  <CellSlider
                    icon={<HeadphonesIcon />}
                    label="Headset Loudness Ceiling"
                    description="Keeps quiet galleries comfortable without spillover from open-back earpieces"
                    value={loudness}
                    min={30}
                    max={90}
                    onValueChange={(v) => setLoudness(Array.isArray(v) ? v[0] : v)}
                  />
                  <CellSwitch
                    label="Overnight dock pre-caching"
                    description="Automatically fetch newly approved stops at 02:00 local time"
                    checked={offlineSync}
                    onCheckedChange={setOfflineSync}
                  />
                  <Cell
                    label="Active Exhibition Bundle"
                    description="Last verified checksum across 42 stops"
                    trailing={
                      <Badge variant="outline" className="le-figure font-le-mono">
                        v2.14 · 142 MB
                      </Badge>
                    }
                  />
                </CellGroup>

                <div className="le-ring-card flex flex-col gap-[12px] p-[18px]">
                  <div>
                    <div className="text-[14px] font-medium text-foreground">
                      Push Release to Gallery Handsets
                    </div>
                    <div className="text-[13px] text-(--le-muted)">
                      Updates 180 docked audio guides for tomorrow&apos;s opening hour.
                    </div>
                  </div>
                  <SlideToConfirm
                    label="Slide to stage seasonal guide bundle"
                    successLabel="Bundle staged for 02:00 sync"
                  />
                </div>
              </TabsContent>

              <TabsContent value="team" className="flex flex-col gap-[16px]">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Curator</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Assigned Wing</TableHead>
                      <TableHead>Permission</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CURATORS.map((c) => (
                      <TableRow key={c.name}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell className="text-(--le-muted)">{c.role}</TableCell>
                        <TableCell>{c.wing}</TableCell>
                        <TableCell>
                          <Badge variant={c.access === "Publisher" ? "solid" : "secondary"}>
                            {c.access}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
