"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Sage Botanica
 * Botanical day/week schedule: Outfit 16px day headers with a 21px solid sage "Today" pill, separate 14px flat event
 * cards spaced 8px apart (zero divider rules), 86px tabular time column, and a 2px herbal sage "now" stem line.
 */
type AgendaColor = 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive" | "muted"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  color?: AgendaColor
  meta?: React.ReactNode
}

const swatch: Record<string, string> = {
  success: "var(--sb-success)",
  warning: "var(--sb-warning)",
  destructive: "var(--destructive)",
  muted: "var(--sb-mist)",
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
    <div data-slot="agenda" className={cn("grid gap-[20px] text-[14px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-[12px] py-[4px]">
            <span className="w-[82px] shrink-0 text-right font-sb-display text-[12px] font-semibold text-(--sb-brand-text) tabular-nums">{now ? fmt.time(now) : ""}</span>
            <span className="relative h-[2px] flex-1 rounded-full bg-primary">
              <i className="absolute top-1/2 -left-[4px] size-[8px] -translate-y-1/2 rounded-full bg-primary" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)} className="grid gap-[10px]">
            <h3 className="flex items-center gap-[10px] font-sb-display text-[16px] leading-none font-semibold tracking-[-0.02em]">
              {fmt.day(date)}
              {isToday && <span className="sb-pill">Today</span>}
              <span className="sb-spec-label ml-auto">
                {items.length ? `${items.length} event${items.length > 1 ? "s" : ""}` : ""}
              </span>
            </h3>
            <ul className="grid gap-[8px]">
              {items.length === 0 && <li className="rounded-[14px] bg-(--sb-dew) px-[16px] py-[12px] text-[12px] text-(--sb-mist)">Nothing scheduled</li>}
              {items.map((ev, i) => (
                <React.Fragment key={ev.id}>
                  {i === nowAt && nowLine}
                  <li>
                    <AgendaRow ev={ev} fmt={fmt} past={!!now && !ev.allDay && (ev.end ?? ev.start).getTime() < now.getTime()} onClick={onEventClick} />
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
        "flex w-full items-start gap-[12px] rounded-[14px] border border-(--sb-vein) bg-card px-[14px] py-[12px] text-left transition-colors duration-[180ms] ease-(--sb-ease) outline-none data-past:opacity-55",
        onClick && "cursor-pointer hover:border-primary hover:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
      )}
    >
      <span className="grid w-[72px] shrink-0 text-right font-sb-display text-[13px] leading-[18px] font-medium tabular-nums">
        {ev.allDay ? (
          <span className="sb-spec-label">All day</span>
        ) : (
          <>
            <span>{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-[11px] leading-[16px] text-(--sb-mist)">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-[5px] size-[10px] shrink-0 rounded-[4px]" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate font-semibold">{ev.title}</span>
        {ev.meta && <span className="truncate text-[12px] leading-[18px] text-(--sb-mist)">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
