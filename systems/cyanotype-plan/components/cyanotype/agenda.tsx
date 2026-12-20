"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Cyanotype Plan
 * Blueprint schedule sheet: 0.5px ruled day headers (.hb-rule) with 23px Today key chips, tabular mono time column,
 * 6px-radius flow-node rows (.hb-node) spaced 10px apart, colour channel dots, and a dashed cyan "now" datum line.
 * Pass `from` + `days` to render every day in a range; empty days display inside a dashed .hb-zone strip.
 *   <Agenda events={[{ id: "1", title: "Design review", start: new Date(…), end: new Date(…), color: 1, meta: "Room 2" }]} />
 */
type AgendaColor = 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive" | "muted"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  color?: AgendaColor
  /** Second line: place, people, drawing ref … */
  meta?: React.ReactNode
}

const swatch: Record<string, string> = {
  success: "var(--hb-success)",
  warning: "var(--hb-warning)",
  destructive: "var(--destructive)",
  muted: "var(--hb-ink-dim)",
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
  /** Where the now datum line goes. Defaults to live local time after mount. */
  now?: Date | null
  /** First day of a fixed range; with `days`, empty days are listed too. */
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
    return () => {
      clearTimeout(first)
      clearInterval(t)
    }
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
    <div data-slot="agenda" className={cn("grid gap-(--hb-gap-block) font-hb-sans text-[14px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-(--hb-gap-tight) py-[4px]">
            <span className="w-[84px] shrink-0 text-right font-hb-mono text-[11px] font-semibold text-(--hb-brand-text) tabular-nums">
              {now ? fmt.time(now) : ""}
            </span>
            <span className="relative flex-1 border-t border-dashed border-primary">
              <i className="absolute top-1/2 -left-[4px] size-[8px] -translate-y-1/2 rounded-full border border-primary bg-background" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)}>
            <h3 className="hb-rule flex items-center gap-(--hb-gap-tight) pb-[10px] font-hb-display text-[16px] font-bold tracking-[-0.02em]">
              {fmt.day(date)}
              {isToday && (
                <span className="hb-key-chip bg-(--hb-select) text-(--hb-select-ink) border border-primary/50">Today</span>
              )}
              <span className="hb-coord ml-auto text-(--hb-ink-dim)">
                {items.length ? `${items.length} event${items.length > 1 ? "s" : ""}` : "CLEAR"}
              </span>
            </h3>
            <ul className="grid gap-(--hb-gap-tight) pt-[12px]">
              {items.length === 0 && (
                <li className="hb-zone px-[14px] py-[10px] font-hb-mono text-[11px] text-(--hb-ink-dim)">
                  Nothing scheduled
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
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick ? () => onClick(ev) : undefined}
      data-slot="agenda-event"
      data-past={past || undefined}
      className={cn(
        "hb-node flex min-h-(--hb-h-ctl) w-full items-center gap-(--hb-gap-node) px-[14px] py-[10px] text-left outline-none data-past:opacity-65",
        onClick && "cursor-pointer hover:bg-(--hb-well)/60 focus-visible:outline-[1.5px] focus-visible:outline-primary"
      )}
    >
      <span className="grid w-[72px] shrink-0 text-right font-hb-mono text-[11px] leading-[16px] tabular-nums">
        {ev.allDay ? (
          <span className=" text-(--hb-ink-dim)">all day</span>
        ) : (
          <>
            <span className="font-semibold text-foreground">{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-[10px] text-(--hb-ink-dim)">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="size-[8px] shrink-0 rounded-full" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span className="truncate text-[14px] leading-[20px] font-medium text-foreground">{ev.title}</span>
        {ev.meta && <span className="truncate font-hb-mono text-[11px] text-muted-foreground">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
