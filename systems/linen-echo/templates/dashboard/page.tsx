"use client"

/**
 * Dashboard Template · Linen Echo
 * Museum Audio Guide Script Desk ("Marrow Audio Desk"): 256px #FAFAFA gallery & exhibit stop rail,
 * 52px top bar with Cmd+K command search and 32px outline utility controls, central narration
 * script workspace with 40px quick-tool tiles and 32px curation prompt chips, right-hand 360px
 * Voice & Pacing / Revisions inspector (42px ink-underlined tabs, 40px chevron selectors, 4px
 * track + 12px solid-dot sliders, 36x20 switch), and a bottom circular-play scrub dock.
 */

import * as React from "react"
import {
  AudioLinesIcon,
  BookOpenIcon,
  ChevronRightIcon,
  CommandIcon,
  DownloadIcon,
  FileAudioIcon,
  GlobeIcon,
  HeadphonesIcon,
  LandmarkIcon,
  LayersIcon,
  MicIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SubtitlesIcon,
  SunIcon,
  Volume2Icon,
  Wand2Icon,
} from "lucide-react"

import { Badge } from "@/components/linen/badge"
import { Button } from "@/components/linen/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/linen/command"
import { Kbd } from "@/components/linen/kbd"
import { PromptSuggestion, PromptSuggestions } from "@/components/linen/prompt-suggestion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/linen/select"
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
import { Slider } from "@/components/linen/slider"
import { Switch } from "@/components/linen/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/linen/tabs"

type StopRecord = {
  id: string
  code: string
  hall: string
  title: string
  subtitle: string
  duration: string
  status: string
  cover: string
  script: string
}

const STOPS: StopRecord[] = [
  {
    id: "stop-104",
    code: "104",
    hall: "Porcelain Pavilion",
    title: "Celadon Lobed Bowl, 12th c.",
    subtitle: "Gallery 04 · Case B · North Vitrine",
    duration: "02:45",
    status: "Approved",
    cover: "var(--le-cover-sage)",
    script:
      "Step closer to the north vitrine and let your eye follow the rim of this twelve-lobed stoneware bowl. Fired in a wood-burning hill kiln around 1140, its pale celadon glaze gathers into deeper pools along each carved flute, echoing the quiet geometry of an opening lotus.\n\nNotice how the potter left the foot ring unglazed so the iron-rich clay could breathe against the kiln shelf. Move half a pace to the left and watch the gallery skylight glide across the hairline crackle without breaking its calm sheen.",
  },
  {
    id: "stop-108",
    code: "108",
    hall: "East Courtyard",
    title: "Basalt Fountain Basin",
    subtitle: "Gallery 01 · Central Cloister",
    duration: "02:12",
    status: "In Review",
    cover: "var(--le-cover-slate)",
    script:
      "Stand at the threshold of the East Courtyard where daylight meets carved volcanic stone. Cut from a single block of dark basalt, this basin originally cooled the entry colonnade of a riverside residence.\n\nIts shallow interior channel slows the movement of water until the surface holds the sky like brushed slate.",
  },
  {
    id: "stop-203",
    code: "203",
    hall: "North Print Room",
    title: "Winter Harbor Etching, State III",
    subtitle: "Gallery 07 · Drawer Wall",
    duration: "03:04",
    status: "Draft",
    cover: "var(--le-cover-ink)",
    script:
      "Printed in an edition of eighteen impressions on dampened rag paper, this third state softens the horizon line with drypoint burr. Lean toward the lower right corner to trace the faint plate mark pressed into the linen sheet.",
  },
  {
    id: "stop-311",
    code: "311",
    hall: "Tapestry Hall",
    title: "Botanical Linen Hanging",
    subtitle: "Gallery 11 · South Wall",
    duration: "02:58",
    status: "Approved",
    cover: "var(--le-cover-amber)",
    script:
      "Woven from undyed flax warp and madder-tinted wool weft, this wall hanging was designed to soften stone acoustics in a winter reading room. Follow the repeating quince branches from the lower border upward to see how the weaver shifted density with natural daylight.",
  },
]

const QUICK_TOOLS = [
  { id: "narrator", label: "Narrator", icon: MicIcon },
  { id: "room-tone", label: "Room Tone", icon: AudioLinesIcon },
  { id: "bilingual", label: "Bilingual", icon: GlobeIcon },
  { id: "subtitles", label: "Subtitles", icon: SubtitlesIcon },
  { id: "timing", label: "Timing", icon: SlidersHorizontalIcon },
  { id: "booklet", label: "Transcript", icon: BookOpenIcon },
]

const CURATION_CHIPS = [
  "Tighten for family listeners",
  "Add looking-prompt pause",
  "Soften gallery transition",
  "Verify ceramicist pronunciation",
]

const REVISIONS = [
  { id: "r4", label: "Take 04 · Clara Lindholm", meta: "Today · 14:22", dur: "02:45", badge: "Active" },
  { id: "r3", label: "Take 03 · Clara Lindholm", meta: "Today · 11:08", dur: "02:51", badge: "Saved" },
  { id: "r2", label: "Take 02 · Henrik Sato", meta: "Yesterday · 17:40", dur: "02:39", badge: "Archived" },
  { id: "r1", label: "Take 01 · Proof draft", meta: "Dec 04 · 09:15", dur: "02:58", badge: "Archived" },
]

function formatSec(sec: number) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export default function DashboardTemplatePage() {
  const [activeStopId, setActiveStopId] = React.useState(STOPS[0].id)
  const [scripts, setScripts] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(STOPS.map((s) => [s.id, s.script]))
  )
  const [narrator, setNarrator] = React.useState("clara")
  const [acoustic, setAcoustic] = React.useState("chamber")
  const [pace, setPace] = React.useState(52)
  const [pauseBreath, setPauseBreath] = React.useState(68)
  const [warmth, setWarmth] = React.useState(44)
  const [articulation, setArticulation] = React.useState(76)
  const [roomReverb, setRoomReverb] = React.useState(true)
  const [playing, setPlaying] = React.useState(false)
  const [position, setPosition] = React.useState(78)
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [dark, setDark] = React.useState(false)

  const currentStop = STOPS.find((s) => s.id === activeStopId) ?? STOPS[0]
  const currentText = scripts[currentStop.id] ?? currentStop.script
  const wordCount = currentText.trim() ? currentText.trim().split(/\s+/).length : 0

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCmdOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  function appendCurationCue(prompt: string) {
    const additions: Record<string, string> = {
      "Tighten for family listeners":
        "\n\nAsk a younger visitor beside you to count the twelve curved petals along the rim before stepping to the next case.",
      "Add looking-prompt pause":
        "\n\n[1.5s gallery breath] Notice how the shadows soften along the base when viewed from three steps back.",
      "Soften gallery transition":
        "\n\nWhen you are ready, follow the limestone archway ahead toward the East Courtyard.",
      "Verify ceramicist pronunciation":
        "\n\nCurator note: stress the first syllable of Longquan gently and hold a brief pause before the date.",
    }
    setScripts((prev) => ({
      ...prev,
      [currentStop.id]: `${prev[currentStop.id] ?? ""}${additions[prompt] ?? ""}`,
    }))
  }

  function resetAcoustic() {
    setPace(50)
    setPauseBreath(64)
    setWarmth(45)
    setArticulation(75)
    setRoomReverb(true)
  }

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full bg-background font-le-sans text-foreground">
        {/* Left 256px #FAFAFA gallery & exhibit stop rail */}
        <Sidebar className="sticky top-0 hidden h-screen md:flex">
          <SidebarHeader
            name="Marrow Audio Desk"
            caption="Autumn Exhibition · 2026"
            logo={<LandmarkIcon className="size-[15px]" />}
          />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Exhibition Stops</SidebarGroupLabel>
              {STOPS.map((stop) => (
                <SidebarItem
                  key={stop.id}
                  active={stop.id === currentStop.id}
                  icon={<HeadphonesIcon />}
                  count={stop.code}
                  onClick={() => setActiveStopId(stop.id)}
                >
                  {stop.title}
                </SidebarItem>
              ))}
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Wings & Archives</SidebarGroupLabel>
              <SidebarItem icon={<LayersIcon />} count={14}>
                Porcelain Pavilion
              </SidebarItem>
              <SidebarItem icon={<FileAudioIcon />} count={9}>
                East Courtyard
              </SidebarItem>
              <SidebarItem icon={<BookOpenIcon />} count={12}>
                North Print Room
              </SidebarItem>
              <SidebarItem icon={<MicIcon />} count={6}>
                Narrator Roster
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter name="Linnea Bergstrom" email="curatorial@marrowmuseum.org" />
        </Sidebar>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Measured 52px top bar with 256px Cmd+K search trigger & 32px outline buttons */}
          <header className="le-topbar sticky top-0 z-20 flex items-center justify-between gap-[10px] px-[16px] sm:px-[20px]">
            <div className="flex min-w-0 items-center gap-[8px]">
              <SidebarTrigger className="hidden md:inline-flex" />
              <span className="truncate font-le-display text-[17px] leading-[22px] font-medium tracking-[-0.06px] text-foreground">
                Guide Script Desk
              </span>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                Stop {currentStop.code}
              </Badge>
            </div>

            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="le-search-pill le-focus hidden w-[236px] cursor-pointer lg:inline-flex"
              >
                <span className="inline-flex items-center gap-[6px] truncate">
                  <SearchIcon className="size-[14px]" />
                  <span>Search stops &amp; halls...</span>
                </span>
                <span className="inline-flex items-center gap-[3px]">
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </span>
              </button>
              <Button variant="outline" size="sm" onClick={() => setCmdOpen(true)} className="lg:hidden">
                <CommandIcon className="size-[14px]" />
                <span className="hidden sm:inline">Search</span>
              </Button>
              <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                <DownloadIcon className="size-[14px]" />
                <span>Export Pack</span>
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

          {/* Split body: Center script workspace + Right 360px Voice & Pacing inspector */}
          <div className="grid min-w-0 flex-1 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px]">
            {/* Center editor workspace */}
            <main className="flex min-w-0 flex-col justify-between gap-[20px] px-[18px] py-[20px] sm:px-[28px] sm:py-[24px]">
              <div className="mx-auto flex w-full max-w-[780px] flex-col gap-[20px]">
                {/* Stop header with CSS atmospheric cover thumb */}
                <div className="flex flex-wrap items-center justify-between gap-[12px]">
                  <div className="flex min-w-0 items-center gap-[12px]">
                    <div
                      aria-hidden="true"
                      className="size-[44px] shrink-0 rounded-[12px] ring-1 ring-black/10"
                      style={{ backgroundImage: currentStop.cover }}
                    />
                    <div className="min-w-0">
                      <h1 className="le-display-page truncate text-foreground">
                        {currentStop.title}
                      </h1>
                      <p className="text-[13px] leading-[18px] text-(--le-muted)">
                        {currentStop.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <Badge variant={currentStop.status === "Approved" ? "success" : "default"}>
                      {currentStop.status}
                    </Badge>
                    <Badge variant="outline" className="le-figure font-le-mono">
                      {currentStop.duration}
                    </Badge>
                  </div>
                </div>

                {/* Quick-entry 40px rounded-square tiles */}
                <div className="grid grid-cols-3 gap-[10px] sm:grid-cols-6">
                  {QUICK_TOOLS.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        className="group flex cursor-pointer flex-col items-center gap-[8px] rounded-[12px] py-[4px] text-center"
                      >
                        <span className="le-tile-40 group-hover:text-foreground">
                          <Icon className="size-[18px]" />
                        </span>
                        <span className="text-[12px] leading-[16px] font-medium text-(--le-muted) transition-colors duration-[75ms] group-hover:text-foreground">
                          {tool.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Script editor canvas */}
                <div className="le-ring-card flex flex-col overflow-hidden rounded-[16px]">
                  <div className="flex items-center justify-between border-b border-(--le-hair) px-[16px] py-[10px]">
                    <span className="text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-muted)">
                      Narration Script · English Gallery Track
                    </span>
                    <span className="le-figure font-le-mono text-[12px] text-(--le-faint)">
                      {wordCount} words · ~{formatSec(Math.max(45, Math.round(wordCount * 0.48)))}
                    </span>
                  </div>
                  <textarea
                    value={currentText}
                    onChange={(e) =>
                      setScripts((prev) => ({ ...prev, [currentStop.id]: e.target.value }))
                    }
                    rows={8}
                    aria-label="Exhibition narration script"
                    className="w-full resize-none bg-transparent px-[18px] py-[16px] font-le-sans text-[15px] leading-[24px] text-foreground placeholder:text-(--le-faint) focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-(--le-hair) bg-(--le-rail)/70 px-[16px] py-[10px]">
                    <div className="flex items-center gap-[8px] text-[12px] text-(--le-muted)">
                      <SparklesIcon className="size-[14px]" />
                      <span>Measured for quiet acoustic galleries (42 dB floor)</span>
                    </div>
                    <Button size="sm" onClick={() => setPlaying(true)}>
                      <Wand2Icon className="size-[14px]" />
                      <span>Preview Narration</span>
                    </Button>
                  </div>
                </div>

                {/* Measured 32px 8px-radius quick curation chips */}
                <div className="flex flex-col gap-[8px]">
                  <span className="le-kicker">Curatorial refinements</span>
                  <PromptSuggestions onSelect={appendCurationCue}>
                    {CURATION_CHIPS.map((chip) => (
                      <PromptSuggestion key={chip} value={chip}>
                        {chip}
                      </PromptSuggestion>
                    ))}
                  </PromptSuggestions>
                </div>
              </div>

              {/* Bottom floating playback bar (capsule with circular 36px play button & 4px track slider) */}
              <div className="mx-auto w-full max-w-[780px] pt-[4px]">
                <div className="le-capsule flex items-center gap-[12px] px-[10px] py-[8px]">
                  <button
                    type="button"
                    aria-label={playing ? "Pause preview" : "Play preview"}
                    onClick={() => setPlaying((p) => !p)}
                    className="le-orb-btn le-press le-focus shrink-0 cursor-pointer"
                  >
                    {playing ? (
                      <PauseIcon className="size-[15px] fill-current" />
                    ) : (
                      <PlayIcon className="ml-[1px] size-[15px] fill-current" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="mb-[2px] flex items-center justify-between gap-[8px] text-[12px]">
                      <span className="truncate font-medium text-foreground">
                        {currentStop.code} · {currentStop.title}
                      </span>
                      <span className="le-figure shrink-0 font-le-mono text-(--le-muted)">
                        {formatSec(position)} / 02:45
                      </span>
                    </div>
                    <Slider
                      value={position}
                      min={0}
                      max={165}
                      onValueChange={(v) => setPosition(Array.isArray(v) ? v[0] : v)}
                      aria-label="Audio playback scrub"
                    />
                  </div>
                  <div className="hidden items-center gap-[6px] pr-[6px] text-(--le-muted) sm:flex">
                    <Volume2Icon className="size-[15px]" />
                    <span className="le-figure font-le-mono text-[11px]">-16 LUFS</span>
                  </div>
                </div>
              </div>
            </main>

            {/* Right 360px voice & pacing inspector panel */}
            <aside className="flex flex-col border-t border-(--le-hair) bg-background xl:border-t-0 xl:border-l">
              <Tabs defaultValue="voice" className="flex flex-1 flex-col gap-0">
                <div className="px-[20px]">
                  <TabsList>
                    <TabsTrigger value="voice">Voice &amp; Pacing</TabsTrigger>
                    <TabsTrigger value="revisions">Revisions</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="voice" className="flex flex-1 flex-col justify-between gap-[20px] p-[20px]">
                  <div className="flex flex-col gap-[18px]">
                    {/* Narrator selector row (40px chevron row) */}
                    <div className="flex flex-col gap-[6px]">
                      <span className="text-[13px] leading-[18px] font-medium text-foreground">
                        Narrator
                      </span>
                      <Select value={narrator} onValueChange={(v) => v && setNarrator(v)}>
                        <SelectTrigger>
                          <span className="flex min-w-0 items-center gap-[8px]">
                            <span
                              aria-hidden="true"
                              className="size-[20px] shrink-0 rounded-full"
                              style={{ backgroundImage: "var(--le-cover-rose)" }}
                            />
                            <SelectValue placeholder="Choose narrator" />
                          </span>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clara">Clara Lindholm · Warm Alto</SelectItem>
                          <SelectItem value="henrik">Henrik Sato · Documentary Baritone</SelectItem>
                          <SelectItem value="nadia">Nadia Osei · Clear Docent</SelectItem>
                          <SelectItem value="tomasz">Tomasz Kowalski · Archival Tenor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Acoustic profile chevron row */}
                    <div className="flex flex-col gap-[6px]">
                      <span className="text-[13px] leading-[18px] font-medium text-foreground">
                        Acoustic Profile
                      </span>
                      <Select value={acoustic} onValueChange={(v) => v && setAcoustic(v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose profile" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="chamber">Chamber Natural · 48 kHz</SelectItem>
                          <SelectItem value="atrium">Open Atrium · Clear Voice</SelectItem>
                          <SelectItem value="headset">Museum Headset · Intimate</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Multi-slider acoustic controls (4px track + 12px solid charcoal dot) */}
                    <div className="flex flex-col gap-[16px] border-t border-(--le-hair) pt-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <Slider
                          label="Speaking Pace"
                          showValue
                          value={pace}
                          onValueChange={(v) => setPace(Array.isArray(v) ? v[0] : v)}
                        />
                        <div className="flex justify-between text-[11px] text-(--le-faint)">
                          <span>Contemplative</span>
                          <span>Brisk</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-[4px]">
                        <Slider
                          label="Pause Breathing"
                          showValue
                          value={pauseBreath}
                          onValueChange={(v) => setPauseBreath(Array.isArray(v) ? v[0] : v)}
                        />
                        <div className="flex justify-between text-[11px] text-(--le-faint)">
                          <span>Tight</span>
                          <span>Spacious</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-[4px]">
                        <Slider
                          label="Gallery Warmth"
                          showValue
                          value={warmth}
                          onValueChange={(v) => setWarmth(Array.isArray(v) ? v[0] : v)}
                        />
                        <div className="flex justify-between text-[11px] text-(--le-faint)">
                          <span>Dry studio</span>
                          <span>Stone hall</span>
                        </div>
                      </div>

                      <Slider
                        label="Articulation Clarity"
                        showValue
                        value={articulation}
                        onValueChange={(v) => setArticulation(Array.isArray(v) ? v[0] : v)}
                      />
                    </div>

                    {/* 36x20 Switch row */}
                    <div className="flex items-center justify-between gap-[12px] border-t border-(--le-hair) pt-[14px]">
                      <div className="min-w-0">
                        <div className="text-[13px] leading-[18px] font-medium text-foreground">
                          Spatial room tail
                        </div>
                        <div className="text-[12px] leading-[16px] text-(--le-muted)">
                          Match Pavilion 04 acoustic impulse
                        </div>
                      </div>
                      <Switch checked={roomReverb} onCheckedChange={setRoomReverb} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-(--le-hair) pt-[14px]">
                    <Button variant="ghost" size="sm" onClick={resetAcoustic}>
                      <RotateCcwIcon className="size-[13px]" />
                      <span>Reset defaults</span>
                    </Button>
                    <Button size="sm" onClick={() => setPlaying(true)}>
                      Render Take
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="revisions" className="flex flex-col gap-[10px] p-[20px]">
                  {REVISIONS.map((rev) => (
                    <button
                      key={rev.id}
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="le-chevron-row cursor-pointer text-left"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[13px] leading-[18px] font-medium text-foreground">
                          {rev.label}
                        </div>
                        <div className="le-figure flex items-center gap-[8px] font-le-mono text-[11px] text-(--le-faint)">
                          <span>{rev.meta}</span>
                          <span>·</span>
                          <span>{rev.dur}</span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-[6px]">
                        <Badge variant={rev.badge === "Active" ? "solid" : "secondary"}>
                          {rev.badge}
                        </Badge>
                        <ChevronRightIcon className="size-[14px] text-(--le-muted)" />
                      </div>
                    </button>
                  ))}
                </TabsContent>
              </Tabs>
            </aside>
          </div>
        </div>
      </div>

      {/* Measured 18px Cmd+K command dialog */}
      <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <CommandInput placeholder="Jump to gallery stop, narrator, or export action..." />
        <CommandList>
          <CommandEmpty>No exhibition stops match your filter.</CommandEmpty>
          <CommandGroup heading="Exhibition Stops">
            {STOPS.map((stop) => (
              <CommandItem
                key={stop.id}
                value={`${stop.code} ${stop.title} ${stop.hall}`}
                onSelect={() => {
                  setActiveStopId(stop.id)
                  setCmdOpen(false)
                }}
              >
                <HeadphonesIcon />
                <div className="min-w-0 flex-1">
                  <div className="truncate">{stop.title}</div>
                  <div className="text-[12px] font-normal text-(--le-muted)">{stop.hall}</div>
                </div>
                <CommandShortcut>{stop.code}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  )
}
