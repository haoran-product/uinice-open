"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Riso Press
 * Broadsheet press schedule: 3px ink head rule per day, Antonio display date header with .dr-chip Today mark,
 * 88px tabular mono time gutter, square spot-ink swatches, 1px 40% hairlines, and a 2px drum-1 "now" rule.
 * <Agenda events={[{ id: "1", title: "Carmine proof", start: new Date(), color: 1, meta: "RZ-1070" }]} />
 */
type AgendaColor = 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive" | "muted"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  color?: AgendaColor
  /** Mono note beneath the title (press, studio, job id). */
  meta?: React.ReactNode
}

const TONE_INK: Record<string, string> = {
  success: "var(--dr-spark)",
  warning: "var(--dr-warning)",
  destructive: "var(--destructive)",
  muted: "var(--dr-faint)",
}
const inkOf = (c: AgendaColor = 1) => (typeof c === "number" ? `var(--chart-${c})` : TONE_INK[c])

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
  /** Position of the drum-1 now rule. Defaults to live clock updated every minute. */
  now?: Date | null
  /** Start date for a fixed multi-day ledger including empty days. */
  from?: Date
  days?: number
  locale?: string
  timeZone?: string
  onEventClick?: (event: AgendaEvent) => void
}) {
  const [tick, setTick] = React.useState<Date | null>(null)
  React.useEffect(() => {
    if (nowProp !== undefined) return
    const first = setTimeout(() => setTick(new Date()), 0)
    const id = setInterval(() => setTick(new Date()), 60_000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [nowProp])
  const currentTime = nowProp === undefined ? tick : nowProp

  const formatters = React.useMemo(() => {
    const keyFmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" })
    const dayFmt = new Intl.DateTimeFormat(locale, { timeZone, weekday: "short", month: "short", day: "numeric" })
    const timeFmt = new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    return {
      key: (d: Date) => keyFmt.format(d),
      day: (d: Date) => dayFmt.format(d),
      time: (d: Date) => timeFmt.format(d),
    }
  }, [locale, timeZone])

  const buckets = React.useMemo(() => {
    const table = new globalThis.Map<string, { date: Date; items: AgendaEvent[] }>()
    if (from) {
      for (let i = 0; i < days; i++) {
        const d = new Date(from)
        d.setDate(d.getDate() + i)
        table.set(formatters.key(d), { date: d, items: [] })
      }
    }
    const ordered = [...events].sort((a, b) => Number(!a.allDay) - Number(!b.allDay) || a.start.getTime() - b.start.getTime())
    for (const ev of ordered) {
      const k = formatters.key(ev.start)
      if (from && !table.has(k)) continue
      if (!table.has(k)) table.set(k, { date: ev.start, items: [] })
      table.get(k)!.items.push(ev)
    }
    return [...table.entries()].sort(([a], [b]) => (a < b ? -1 : 1))
  }, [events, from, days, formatters])

  const todayKey = currentTime ? formatters.key(currentTime) : null

  return (
    <div data-slot="agenda" className={cn("grid gap-[18px] text-[14px] leading-[1.5]", className)} {...props}>
      {buckets.map(([key, { date, items }]) => {
        const isToday = key === todayKey
        let markerIdx = -1
        if (isToday && currentTime) {
          markerIdx = items.findIndex((e) => !e.allDay && e.start.getTime() > currentTime.getTime())
          if (markerIdx === -1) markerIdx = items.length
        }
        const nowRule = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${currentTime ? formatters.time(currentTime) : ""}`} className="flex items-center gap-[12px] py-[6px]">
            <span className="dr-num w-[88px] shrink-0 text-right text-[11px] font-bold text-(--dr-brand-text)">
              {currentTime ? formatters.time(currentTime) : ""}
            </span>
            <span className="relative h-[2px] flex-1 bg-primary">
              <i className="absolute top-1/2 -left-[4px] size-[7px] -translate-y-1/2 rounded-full bg-primary" />
            </span>
          </li>
        )
        return (
          <section
            key={key}
            data-slot="agenda-day"
            data-today={isToday || undefined}
            aria-label={formatters.day(date)}
            className="border-t-[3px] border-(--dr-rule) pt-[10px]"
          >
            <h3 className="flex items-baseline gap-[10px] border-b-2 border-(--dr-rule) pb-[8px]">
              <span className="dr-display text-[22px]">{formatters.day(date)}</span>
              {isToday && <span className="dr-chip">Today</span>}
              <span className="dr-folio ml-auto text-muted-foreground">
                {items.length ? `${items.length} ${items.length > 1 ? "entries" : "entry"}` : ""}
              </span>
            </h3>
            <ul className="divide-y divide-foreground/35">
              {items.length === 0 && <li className="dr-folio py-[10px] pl-[100px] text-faint">No runs scheduled</li>}
              {items.map((ev, i) => (
                <React.Fragment key={ev.id}>
                  {i === markerIdx && nowRule}
                  <li>
                    <AgendaRow
                      ev={ev}
                      fmt={formatters}
                      past={!!currentTime && !ev.allDay && (ev.end ?? ev.start).getTime() < currentTime.getTime()}
                      onClick={onEventClick}
                    />
                  </li>
                </React.Fragment>
              ))}
              {items.length > 0 && markerIdx === items.length && nowRule}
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
  const RowTag = onClick ? "button" : "div"
  return (
    <RowTag
      type={onClick ? "button" : undefined}
      onClick={onClick ? () => onClick(ev) : undefined}
      data-slot="agenda-event"
      data-past={past || undefined}
      className={cn(
        "flex min-h-(--dr-row-h) w-full items-start gap-[12px] rounded-none py-[8px] text-left outline-none data-past:text-muted-foreground",
        onClick && "cursor-pointer hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
      )}
    >
      <span className="dr-num grid w-[88px] shrink-0 text-right text-[11px] leading-[1.4] font-bold">
        {ev.allDay ? (
          <span className="dr-label text-muted-foreground">All day</span>
        ) : (
          <>
            <span>{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-[10px] font-medium text-muted-foreground">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i
        aria-hidden
        className="mt-[5px] size-[8px] shrink-0 rounded-none border border-(--dr-rule)"
        style={{ background: inkOf(ev.color) }}
      />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate font-semibold">{ev.title}</span>
        {ev.meta && <span className="dr-folio truncate text-muted-foreground">{ev.meta}</span>}
      </span>
    </RowTag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
