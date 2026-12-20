"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Helios HUD
 * Mission schedule ledger: each day sits in a 1.5px bracketed container (.hh-brackets) with a `// DATE` header band,
 * a tabular Azeret Mono timestamp column separated by a 1px vertical hairline, 7px colored square status dots (.hh-dot),
 * and a primary gold "now" beacon line with a 7px square marker.
 * Usage: <Agenda events={[{ id: "1", title: "Calibration", start: new Date(…), end: new Date(…), color: 1, meta: "RING-0" }]} />
 */
type AgendaColor = 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive" | "muted"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  color?: AgendaColor
  /** Second line: sector, node, operator id … */
  meta?: React.ReactNode
}

const swatch: Record<string, string> = {
  success: "var(--hh-success)",
  warning: "var(--hh-warning)",
  destructive: "var(--destructive)",
  muted: "var(--hh-faint)",
}
const colorOf = (c: AgendaColor = 1) => (typeof c === "number" ? `var(--chart-${c})` : swatch[c])

function Agenda({
  className,
  events,
  now: nowProp,
  from,
  days = 7,
  locale = "en-US",
  timeZone,
  onEventClick,
  ...props
}: React.ComponentProps<"div"> & {
  events: AgendaEvent[]
  now?: Date | null
  from?: Date
  days?: number
  locale?: string
  timeZone?: string
  onEventClick?: (event: AgendaEvent) => void
}) {
  const [clock, setClock] = React.useState<Date | null>(null)
  React.useEffect(() => {
    if (nowProp !== undefined) return
    const first = setTimeout(() => setClock(new Date()), 0)
    const t = setInterval(() => setClock(new Date()), 60_000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [nowProp])
  const now = nowProp === undefined ? clock : nowProp

  const fmt = React.useMemo(() => {
    const key = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" })
    const day = new Intl.DateTimeFormat(locale, { timeZone, weekday: "short", month: "short", day: "numeric" })
    const time = new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    return { key: (d: Date) => key.format(d), day: (d: Date) => day.format(d), time: (d: Date) => time.format(d) }
  }, [locale, timeZone])

  const groups = React.useMemo(() => {
    const map = new globalThis.Map<string, { date: Date; items: AgendaEvent[] }>()
    if (from) {
      for (let i = 0; i < days; i++) {
        const d = new Date(from)
        d.setDate(d.getDate() + i)
        map.set(fmt.key(d), { date: d, items: [] })
      }
    }
    const sorted = [...events].sort((a, b) => Number(!a.allDay) - Number(!b.allDay) || a.start.getTime() - b.start.getTime())
    for (const ev of sorted) {
      const k = fmt.key(ev.start)
      if (from && !map.has(k)) continue
      if (!map.has(k)) map.set(k, { date: ev.start, items: [] })
      map.get(k)!.items.push(ev)
    }
    return [...map.entries()].sort(([a], [b]) => (a < b ? -1 : 1))
  }, [events, from, days, fmt])

  const today = now ? fmt.key(now) : null

  return (
    <div data-slot="agenda" className={cn("grid gap-(--hh-gap-btn) font-hh-sans text-hh-body", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li
            key="now"
            data-slot="agenda-now"
            aria-label={`Now, ${now ? fmt.time(now) : ""}`}
            className="flex items-center gap-(--hh-gap-chip) bg-soft/40 px-(--hh-pad-chip) py-(--hh-gap-led)"
          >
            <span className="w-[78px] shrink-0 text-right font-hh-mono text-hh-meta font-bold uppercase text-(--hh-brand-text) tabular-nums">
              {now ? fmt.time(now) : ""}
            </span>
            <span className="relative h-(--hh-frame) flex-1 bg-primary">
              <i className="hh-dot absolute top-1/2 -left-1 -translate-y-1/2 text-primary" />
            </span>
          </li>
        )
        return (
          <section
            key={key}
            data-slot="agenda-day"
            data-today={isToday || undefined}
            aria-label={fmt.day(date)}
            className="hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card"
          >
            <h3 className="flex items-center gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-display text-hh-body font-bold tracking-[0.06em] uppercase text-foreground">
              <span className="before:mr-1.5 before:font-hh-mono before:text-(--hh-brand-text) before:content-['//']">
                {fmt.day(date)}
              </span>
              {isToday && (
                <span className="hh-bracket-label font-hh-mono text-hh-micro font-bold text-(--hh-brand-text)">
                  TODAY
                </span>
              )}
              <span className="ml-auto font-hh-mono text-hh-micro font-medium tracking-[0.06em] uppercase text-muted-foreground tabular-nums">
                {items.length ? `${items.length} ${items.length > 1 ? "EVENTS" : "EVENT"}` : "IDLE"}
              </span>
            </h3>
            <ul className="grid divide-y divide-border">
              {items.length === 0 && (
                <li className="px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-faint">
                  // NOTHING SCHEDULED
                </li>
              )}
              {items.map((ev, i) => (
                <React.Fragment key={ev.id}>
                  {i === nowAt && nowLine}
                  <li>
                    <AgendaRow
                      ev={ev}
                      fmt={fmt}
                      past={!!now && !ev.allDay && (ev.end ?? ev.start).getTime() < now.getTime()}
                      onClick={onEventClick}
                    />
                  </li>
                </React.Fragment>
              ))}
              {items.length > 0 && nowAt === items.length && nowLine}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function AgendaRow({
  ev,
  fmt,
  past,
  onClick,
}: {
  ev: AgendaEvent
  fmt: { time: (d: Date) => string }
  past: boolean
  onClick?: (event: AgendaEvent) => void
}) {
  const Tag = onClick ? "button" : "div"
  const tone = colorOf(ev.color)
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick ? () => onClick(ev) : undefined}
      data-slot="agenda-event"
      data-past={past || undefined}
      className={cn(
        "flex min-h-(--hh-ctl) w-full items-stretch gap-(--hh-gap-chip) rounded-none px-(--hh-pad-chip) py-(--hh-gap-led) text-left outline-none data-past:opacity-60",
        onClick && "cursor-pointer hover:bg-surface-2 focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
      )}
    >
      <span className="flex w-[78px] shrink-0 items-center justify-end gap-(--hh-gap-led) border-r-(length:--hh-hair) border-border pr-(--hh-gap-chip) text-right font-hh-mono text-hh-meta leading-tight tabular-nums">
        <i aria-hidden className="hh-dot" style={{ color: tone }} />
        <span className="grid">
          {ev.allDay ? (
            <span className="uppercase text-muted-foreground">ALL DAY</span>
          ) : (
            <>
              <span className="font-semibold text-foreground">{fmt.time(ev.start)}</span>
              {ev.end && <span className="text-hh-micro text-muted-foreground">{fmt.time(ev.end)}</span>}
            </>
          )}
        </span>
      </span>
      <span className="grid min-w-0 flex-1 content-center gap-0.5">
        <span className="truncate font-hh-sans text-hh-body font-medium text-foreground">{ev.title}</span>
        {ev.meta && (
          <span className="truncate font-hh-mono text-hh-meta tracking-[0.04em] uppercase text-muted-foreground">
            {ev.meta}
          </span>
        )}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
