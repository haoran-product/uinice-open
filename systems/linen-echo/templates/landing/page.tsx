"use client"

/**
 * Landing Template · Linen Echo
 * Marketing page for Marrow Audio Desk (museum audio-guide authoring platform): 52px pure-white
 * hairline Navbar, Schibsted Grotesk editorial hero, interactive 26px floating capsule preview,
 * 40px rounded-square capability tiles, 24px exhibition showcase banner carousel with pure-CSS
 * gradient artwork covers, live interactive mini pacing desk (ink-underlined tabs + 4px/12px dot
 * sliders + chevron row), institutional KPIs, and clean pricing cards.
 */

import * as React from "react"
import {
  ArrowRightIcon,
  AudioLinesIcon,
  BookOpenIcon,
  CheckIcon,
  GlobeIcon,
  HeadphonesIcon,
  LandmarkIcon,
  MicIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  SlidersHorizontalIcon,
  SubtitlesIcon,
  SunIcon,
} from "lucide-react"

import { Badge } from "@/components/linen/badge"
import { Button } from "@/components/linen/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/linen/card"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/linen/carousel"
import { Kpi, KpiGroup } from "@/components/linen/kpi"
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarLink,
  NavbarLinks,
  NavbarSpacer,
} from "@/components/linen/navbar"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/components/linen/prompt-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/linen/select"
import { Slider } from "@/components/linen/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/linen/tabs"

const CAPABILITIES = [
  { label: "Script Desk", icon: BookOpenIcon },
  { label: "Narrators", icon: MicIcon },
  { label: "Room Tone", icon: AudioLinesIcon },
  { label: "Languages", icon: GlobeIcon },
  { label: "Subtitles", icon: SubtitlesIcon },
  { label: "Pacing", icon: SlidersHorizontalIcon },
]

const SHOWCASES = [
  {
    id: "porcelain",
    tag: "Permanent Collection",
    title: "Porcelain & Daylight",
    desc: "28 voiced stops calibrated for quiet stoneware galleries, with bilingual tracks and tactile family cues.",
    cover: "var(--le-cover-sage)",
    metric: "02:36 avg stop",
  },
  {
    id: "cloister",
    tag: "Architecture Walk",
    title: "Stone & Courtyard Acoustics",
    desc: "Spatial room-tone matching keeps narration natural across open basalt cloisters and vaulted halls.",
    cover: "var(--le-cover-slate)",
    metric: "14 wings synced",
  },
  {
    id: "textile",
    tag: "Seasonal Exhibition",
    title: "Woven Linen Chronicles",
    desc: "From curatorial draft to 180 docked museum handsets in a single afternoon without studio re-bookings.",
    cover: "var(--le-cover-amber)",
    metric: "4 languages live",
  },
]

const PLANS = [
  {
    name: "Gallery House",
    price: "$140",
    cadence: "/ month",
    desc: "For historic homes, sculpture gardens, and single-wing collections.",
    cta: "Start Curating",
    featured: false,
    items: [
      "Up to 60 active audio stops",
      "3 gallery languages + captions",
      "QR mobile web listener pass",
      "Standard chamber acoustic profile",
    ],
  },
  {
    name: "Civic Museum",
    price: "$390",
    cadence: "/ month",
    desc: "For multi-wing institutions running permanent and rotating exhibitions.",
    cta: "Book Studio Demo",
    featured: true,
    items: [
      "Unlimited exhibition stops & takes",
      "12 languages with duration parity",
      "Handset dock & offline bundle sync",
      "Curatorial review roles & audit log",
    ],
  },
]

export default function LandingTemplatePage() {
  const [heroPrompt, setHeroPrompt] = React.useState("")
  const [sampleReply, setSampleReply] = React.useState(
    "Stand three paces back from the glazed stoneware vessel and notice how the north skylight softens its twelve carved flutes."
  )
  const [voice, setVoice] = React.useState("clara")
  const [pace, setPace] = React.useState(54)
  const [warmth, setWarmth] = React.useState(48)
  const [playing, setPlaying] = React.useState(false)
  const [dark, setDark] = React.useState(false)

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  return (
    <div className="min-h-screen bg-background font-le-sans text-foreground">
      {/* 52px pure-white hairline top bar */}
      <Navbar>
        <NavbarBrand href="#top">
          <span className="inline-flex size-[26px] items-center justify-center rounded-[7px] bg-primary text-primary-foreground">
            <LandmarkIcon className="size-[14px]" />
          </span>
          <span>Marrow Audio Desk</span>
        </NavbarBrand>

        <NavbarLinks>
          <NavbarLink href="#workbench" active>
            Workbench
          </NavbarLink>
          <NavbarLink href="#exhibitions">Exhibitions</NavbarLink>
          <NavbarLink href="#plans">Institutions</NavbarLink>
        </NavbarLinks>

        <NavbarSpacer />

        <NavbarActions>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Curator Guide
          </Button>
          <Button size="sm">Open Desk</Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </Button>
        </NavbarActions>
      </Navbar>

      <main id="top" className="mx-auto flex w-full max-w-[1040px] flex-col gap-[56px] px-[20px] py-[48px] sm:px-[28px] sm:py-[64px]">
        {/* Hero with Schibsted Grotesk display + 26px floating capsule + 40px tile row */}
        <section className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-[22px] text-center">
          <Badge variant="default">Museum Audio Guide Workbench</Badge>
          <h1 className="font-le-display text-[36px] leading-[42px] font-normal tracking-[-0.4px] text-foreground sm:text-[46px] sm:leading-[52px]">
            Quiet voice craftsmanship for living galleries
          </h1>
          <p className="max-w-[540px] text-[15px] leading-[23px] text-(--le-muted)">
            Draft exhibition scripts, tune narrator pacing with tactile precision, and publish multilingual audio walks to museum handsets and visitor phones from one calm white desk.
          </p>

          <div className="w-full max-w-[620px] text-left">
            <PromptInput
              value={heroPrompt}
              onValueChange={setHeroPrompt}
              onSubmit={(val) =>
                setSampleReply(
                  `Gallery draft for "${val}": Pause beside the limestone plinth and let the light guide your eye along the hand-carved rim before continuing east.`
                )
              }
            >
              <PromptInputTextarea placeholder="Describe an artwork or gallery room to draft a 90-second stop..." />
              <PromptInputToolbar>
                <span className="pl-[6px] text-[12px] text-(--le-faint)">
                  Press Enter to test a live script preview
                </span>
                <PromptInputSubmit />
              </PromptInputToolbar>
            </PromptInput>
          </div>

          <div className="grid w-full max-w-[540px] grid-cols-3 gap-[12px] pt-[6px] sm:grid-cols-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon
              return (
                <div key={cap.label} className="flex flex-col items-center gap-[8px]">
                  <span className="le-tile-40">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="text-[12px] leading-[16px] font-medium text-(--le-muted)">
                    {cap.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Interactive mini workbench preview */}
        <section id="workbench" className="le-banner-card overflow-hidden p-0">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="flex flex-col justify-between gap-[18px] p-[24px]">
              <div className="flex items-center justify-between gap-[10px]">
                <div className="flex items-center gap-[8px]">
                  <HeadphonesIcon className="size-[16px] text-(--le-muted)" />
                  <span className="text-[14px] font-medium text-foreground">
                    Live Stop Preview · Gallery 04
                  </span>
                </div>
                <Badge variant="secondary" className="le-figure font-le-mono">
                  48 kHz · -16 LUFS
                </Badge>
              </div>
              <p className="font-le-sans text-[16px] leading-[26px] text-foreground">
                {sampleReply}
              </p>
              <div className="flex items-center justify-between gap-[12px] border-t border-(--le-hair) pt-[14px]">
                <div className="flex items-center gap-[10px]">
                  <button
                    type="button"
                    aria-label={playing ? "Pause sample" : "Play sample"}
                    onClick={() => setPlaying((p) => !p)}
                    className="le-orb-btn le-press le-focus cursor-pointer"
                  >
                    {playing ? (
                      <PauseIcon className="size-[14px] fill-current" />
                    ) : (
                      <PlayIcon className="ml-[1px] size-[14px] fill-current" />
                    )}
                  </button>
                  <div className="text-[13px]">
                    <div className="font-medium text-foreground">
                      {playing ? "Auditioning chamber preview..." : "Audition gallery take"}
                    </div>
                    <div className="le-figure font-le-mono text-[11px] text-(--le-faint)">
                      00:42 · Clara Lindholm
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <span>Open Full Desk</span>
                  <ArrowRightIcon className="size-[13px]" />
                </Button>
              </div>
            </div>

            <div className="border-t border-(--le-hair) bg-(--le-rail)/60 p-[20px] lg:border-t-0 lg:border-l">
              <Tabs defaultValue="tuning" className="gap-[16px]">
                <TabsList>
                  <TabsTrigger value="tuning">Pacing</TabsTrigger>
                  <TabsTrigger value="notes">Acoustics</TabsTrigger>
                </TabsList>
                <TabsContent value="tuning" className="flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[6px]">
                    <span className="text-[12px] font-medium text-(--le-muted)">Narrator</span>
                    <Select value={voice} onValueChange={(v) => v && setVoice(v)}>
                      <SelectTrigger size="sm">
                        <SelectValue placeholder="Choose voice" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clara">Clara Lindholm · Warm Alto</SelectItem>
                        <SelectItem value="henrik">Henrik Sato · Documentary Baritone</SelectItem>
                        <SelectItem value="nadia">Nadia Osei · Clear Docent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Slider
                    label="Speaking Pace"
                    showValue
                    value={pace}
                    onValueChange={(v) => setPace(Array.isArray(v) ? v[0] : v)}
                  />
                  <Slider
                    label="Room Warmth"
                    showValue
                    value={warmth}
                    onValueChange={(v) => setWarmth(Array.isArray(v) ? v[0] : v)}
                  />
                </TabsContent>
                <TabsContent value="notes" className="flex flex-col gap-[8px] text-[13px] leading-[19px] text-(--le-muted)">
                  <p>Matched to 42 dB limestone hall impulse response with automatic sibilance softening for open-ear museum handsets.</p>
                  <p className="le-figure font-le-mono text-[12px] text-foreground">
                    132 wpm · 1.5s gallery pauses
                  </p>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Exhibition showcase 24px banner carousel */}
        <section id="exhibitions" className="flex flex-col gap-[16px]">
          <div className="flex items-end justify-between gap-[12px]">
            <div>
              <span className="le-kicker">Featured Installations</span>
              <h2 className="le-display-page mt-[2px] text-foreground">
                Built for calm museum circulation
              </h2>
            </div>
          </div>
          <Carousel>
            <CarouselContent>
              {SHOWCASES.map((item) => (
                <CarouselItem key={item.id}>
                  <div className="le-banner-card grid grid-cols-1 overflow-hidden md:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col justify-between gap-[16px] p-[26px]">
                      <div className="flex flex-col gap-[8px]">
                        <Badge variant="secondary" className="w-fit">
                          {item.tag}
                        </Badge>
                        <h3 className="le-display-page text-foreground">{item.title}</h3>
                        <p className="text-[14px] leading-[21px] text-(--le-muted)">{item.desc}</p>
                      </div>
                      <div className="flex items-center gap-[10px]">
                        <Button size="sm">Inspect Route</Button>
                        <span className="le-figure font-le-mono text-[12px] text-(--le-faint)">
                          {item.metric}
                        </span>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="min-h-[160px] p-[20px]"
                      style={{ backgroundImage: item.cover }}
                    >
                      <div className="flex h-full items-end justify-between rounded-[14px] bg-black/15 p-[14px] text-white backdrop-blur-[4px]">
                        <span className="text-[12px] font-medium">Gallery Acoustic Study</span>
                        <span className="le-figure font-le-mono text-[11px]">48 kHz</span>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-between pt-[4px]">
              <CarouselDots />
              <div className="flex items-center gap-[6px]">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </div>
          </Carousel>
        </section>

        {/* Metrics */}
        <KpiGroup>
          <Kpi label="Museums Onboarded" value="64" delta="+12%" trend="up" note="Across 14 countries" />
          <Kpi label="Avg. Stop Completion" value="91.4%" delta="+4.2%" trend="up" note="Measured at 132 wpm" />
          <Kpi label="Update Turnaround" value="18 min" delta="-64%" trend="up" note="Curator edit to handset sync" />
        </KpiGroup>

        {/* Institutional plans */}
        <section id="plans" className="flex flex-col gap-[16px]">
          <div>
            <span className="le-kicker">Institutional Licensing</span>
            <h2 className="le-display-page mt-[2px] text-foreground">
              Simple annual seats for curatorial teams
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
            {PLANS.map((plan) => (
              <Card key={plan.name} tone={plan.featured ? "banner" : "ring"}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-[8px]">
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.featured && <Badge variant="solid">Recommended</Badge>}
                  </div>
                  <CardDescription>{plan.desc}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-[14px]">
                  <div className="flex items-baseline gap-[4px]">
                    <span className="le-figure font-le-display text-[32px] leading-[38px] font-normal tracking-[-0.25px] text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-[13px] text-(--le-muted)">{plan.cadence}</span>
                  </div>
                  <ul className="flex flex-col gap-[8px] text-[13px] text-(--le-muted)">
                    {plan.items.map((feat) => (
                      <li key={feat} className="flex items-center gap-[8px] text-foreground">
                        <CheckIcon className="size-[14px] shrink-0 text-(--le-muted)" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant={plan.featured ? "default" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-(--le-hair) py-[28px]">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-[12px] px-[20px] text-[12px] text-(--le-muted) sm:px-[28px]">
          <span className="font-medium text-foreground">Marrow Audio Desk · Museum Guide Studio</span>
          <span>Pure-linen acoustic workspace crafted with Linen Echo</span>
        </div>
      </footer>
    </div>
  )
}
