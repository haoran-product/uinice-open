"use client"

import * as React from "react"
import { Copy, Layers, Palette, RefreshCw, Sliders } from "lucide-react"

import { Badge } from "@/components/riso/badge"
import { ChatMessage, ChatMessageAction } from "@/components/riso/chat-message"
import { Progress } from "@/components/riso/progress"
import { PromptInput, PromptInputSubmit, PromptInputTextarea, PromptInputTool, PromptInputToolbar } from "@/components/riso/prompt-input"
import { Slider } from "@/components/riso/slider"

/* Printed interview transcript: a margin index column on the left (jobs + screen setting, like the
 * marginalia of a magazine page), the conversation set as a transcript in one measure, and a tear-off
 * reply slip as the composer. No floating panels, no chat bubbles in boxes. */

type SeparationJob = {
  id: string
  title: string
  drums: [string, string]
  code: string
  coverage: number
}

const JOBS: SeparationJob[] = [
  { id: "j1", title: "Poster #42 · Overprint", drums: ["bg-primary", "bg-(--dr-ink-blue)"], code: "CAR + BLU", coverage: 74 },
  { id: "j2", title: "Zine cover · Sun Signal", drums: ["bg-primary", "bg-(--dr-ink-yellow)"], code: "CAR + YEL", coverage: 61 },
  { id: "j3", title: "Vinyl sleeve · 3-drum", drums: ["bg-(--dr-ink-blue)", "bg-(--dr-spark)"], code: "BLU + PIN", coverage: 82 },
]

const RECIPES = [
  "Knock out white type under carmine?",
  "Check 170gsm ink coverage limit",
  "Suggest halftone angles for 3 drums",
]

type Msg = { id: string; from: "user" | "assistant"; text: string; metrics?: { carmine: number; blue: number } }

const INITIAL_MSGS: Msg[] = [
  {
    id: "m1",
    from: "user",
    text: "Check colour separation for Poster #42 on 170gsm uncoated cotton. Can we run fluorescent carmine over federal blue without roller track smudges?",
  },
  {
    id: "m2",
    from: "assistant",
    text: "Total overprint coverage sits at 136% — safe for 170gsm uncoated cotton if you knock out the bottom 12mm margin and drop federal blue solids to an 82% halftone screen at 15°. Keep carmine at 45° and allow 22 minutes rack dry time between passes.",
    metrics: { carmine: 64, blue: 52 },
  },
]

export default function RisoAssistantPage() {
  const [selectedJob, setSelectedJob] = React.useState("j1")
  const [grainScreen, setGrainScreen] = React.useState(65)
  const [messages, setMessages] = React.useState<Msg[]>(INITIAL_MSGS)

  const currentJob = JOBS.find((j) => j.id === selectedJob) ?? JOBS[0]

  const sendPrompt = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: "user", text },
      {
        id: `a-${Date.now() + 1}`,
        from: "assistant",
        text: `Calibrated for ${currentJob.title} (${currentJob.code}) at ${grainScreen} LPI: set trap overlap to 0.35mm and reduce shadow density by 10% so paper fibres stay crisp through the second drum pass.`,
        metrics: { carmine: 58, blue: 46 },
      },
    ])
  }

  return (
    <div className="dr-grain min-h-screen bg-background text-foreground">
      <div className="relative mx-auto grid max-w-[1180px] gap-x-[32px] px-(--dr-page-margin) pt-[32px] pb-[32px] lg:grid-cols-[var(--dr-index-w)_minmax(0,1fr)]">
        <span className="dr-ribbon dr-ribbon-bleed left-(--dr-page-margin)" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>

        {/* Margin index: jobs and screen setting */}
        <aside aria-label="Separations" className="lg:border-r lg:border-(--dr-rule)/40 lg:pr-[18px]">
          <div className="dr-folio text-muted-foreground">Ink lab · 3 drums</div>
          <h2 className="dr-display mt-[10px] border-b-[3px] border-(--dr-rule) pb-[8px] text-[40px]">Index</h2>
          <ol className="mt-[4px]">
            {JOBS.map((job, i) => {
              const active = job.id === selectedJob
              return (
                <li key={job.id} className="border-b border-(--dr-rule)/40">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job.id)}
                    aria-current={active ? "true" : undefined}
                    className="group grid min-h-[46px] w-full cursor-pointer grid-cols-[22px_minmax(0,1fr)_auto] items-center gap-[8px] py-[8px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
                  >
                    <span className="dr-num text-[11px] text-muted-foreground group-aria-[current=true]:text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-semibold group-aria-[current=true]:underline group-aria-[current=true]:decoration-primary group-aria-[current=true]:decoration-[3px] group-aria-[current=true]:underline-offset-[5px]">
                        {job.title}
                      </span>
                      <span className="dr-label mt-[2px] block text-muted-foreground">
                        {job.code} · {job.coverage}% ink
                      </span>
                    </span>
                    <span className="inline-flex">
                      <span className={`size-[10px] rounded-full ${job.drums[0]}`} />
                      <span className={`-ml-[3px] size-[10px] rounded-full mix-blend-multiply ${job.drums[1]}`} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="mt-[18px]">
            <Slider
              label="Halftone screen (LPI)"
              showValue
              min={45}
              max={95}
              step={5}
              value={grainScreen}
              onValueChange={(v) => setGrainScreen(Array.isArray(v) ? v[0] : v)}
            />
            <p className="dr-lead-rule dr-folio mt-[10px] text-muted-foreground">Under 70 shows the dot</p>
          </div>
        </aside>

        {/* Transcript */}
        <main className="mt-[32px] flex min-w-0 flex-col lg:mt-0">
          <header className="border-b-[3px] border-(--dr-rule) pb-[10px]">
            <span className="dr-kicker">Pre-flight interview</span>
            <h1 className="dr-display dr-ghost mt-[6px] text-[56px]">{currentJob.title}</h1>
            <div className="mt-[8px] flex flex-wrap items-center gap-[8px]">
              <Badge variant="ink">{currentJob.code}</Badge>
              <Badge variant="success" dot>
                {grainScreen} LPI
              </Badge>
            </div>
          </header>

          <div className="flex max-w-[720px] flex-1 flex-col gap-[18px] py-[18px]" aria-live="polite">
            {messages.map((m) => (
              <ChatMessage
                key={m.id}
                from={m.from}
                actions={
                  m.from === "assistant" ? (
                    <>
                      <ChatMessageAction label="Copy recipe">
                        <Copy />
                      </ChatMessageAction>
                      <ChatMessageAction label="Re-run separation">
                        <RefreshCw />
                      </ChatMessageAction>
                    </>
                  ) : undefined
                }
              >
                <p>{m.text}</p>
                {m.metrics && (
                  <div className="mt-[10px] grid gap-[8px] border-2 border-(--dr-rule) border-t-[3px] border-t-primary bg-card p-[12px]">
                    <Progress value={m.metrics.carmine} label="Drum 01 carmine" valueLabel={`${m.metrics.carmine}%`} />
                    <Progress value={m.metrics.blue} label="Drum 02 blue" valueLabel={`${m.metrics.blue}%`} />
                  </div>
                )}
              </ChatMessage>
            ))}
          </div>

          {/* Reply slip: perforated tear-off line, follow-up prompts, composer */}
          <section aria-label="Reply" className="border-t-2 border-dashed border-(--dr-rule) pt-[14px]">
            <div className="dr-label text-muted-foreground">Reply slip · tear here</div>
            <ul className="mt-[8px] flex flex-wrap gap-[6px]">
              {RECIPES.map((rec) => (
                <li key={rec}>
                  <button
                    type="button"
                    onClick={() => sendPrompt(rec)}
                    className="dr-tag min-h-[30px] max-w-full cursor-pointer px-[12px] py-[4px] text-left text-[10px] whitespace-normal hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
                  >
                    {rec}
                  </button>
                </li>
              ))}
            </ul>

            <PromptInput onSubmit={sendPrompt} className="mt-[10px]">
              <PromptInputTextarea placeholder="Ask about ink coverage, trap offset or screen angles" />
              <PromptInputToolbar>
                <PromptInputTool>
                  <Layers />
                  Attach PDF
                </PromptInputTool>
                <PromptInputTool>
                  <Palette />
                  {currentJob.code}
                </PromptInputTool>
                <PromptInputTool>
                  <Sliders />
                  {grainScreen} LPI
                </PromptInputTool>
                <PromptInputSubmit />
              </PromptInputToolbar>
            </PromptInput>
          </section>
        </main>
      </div>
    </div>
  )
}
