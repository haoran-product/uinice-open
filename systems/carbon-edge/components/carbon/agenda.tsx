"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Carbon Edge
 * Measured IBM Carbon v11 chronological schedule: 1px rule-divided day sections with 16px SemiBold headers, Carbon Blue pill "Today" tag, monospace tabular time rail, 2px IBM Blue current-time hairline, and 0px sharp 40px rows.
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
  /** Second line: place, people, order id … */
  meta?: React.ReactNode
}

const swatch: Record<string, string> = {
  success: "var(--ce-success)",
  warning: "var(--ce-warning-bar)",
  destructive: "var(--ce-danger)",
  muted: "var(--ce-ink-helper)",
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
  /** Where the now line goes. Defaults to the real time (set after mount, refreshed every minute). */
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
    <div data-slot="agenda" className={cn("grid gap-6 text-[14px] leading-[18px] tracking-[0.16px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-4 py-1.5">
            <span className="ce-meta ce-num w-[88px] shrink-0 text-right font-semibold text-(--ce-brand-text)">
              {now ? fmt.time(now) : ""}
            </span>
            <span className="relative h-0.5 flex-1 bg-(--ce-brand)">
              <i className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-none bg-(--ce-brand)" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)}>
            <h3 className="flex items-center gap-3 border-b border-(--ce-rule-subtle) pb-2 text-[16px] leading-[22px] font-semibold tracking-normal text-foreground">
              {fmt.day(date)}
              {isToday && (
                <span className="ce-tag h-5 bg-(--ce-brand-tag-bg) px-2 text-(--ce-brand-tag-fg)">Today</span>
              )}
              <span className="ce-meta ce-num ml-auto text-(--ce-ink-helper)">
                {items.length ? `${items.length} event${items.length > 1 ? "s" : ""}` : ""}
              </span>
            </h3>
            <ul className="grid divide-y divide-(--ce-rule)">
              {items.length === 0 && <li className="ce-label py-3 pl-[104px] text-(--ce-ink-helper)">Nothing scheduled</li>}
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
        "ce-motion flex min-h-(--ce-row-md) w-full items-start gap-4 rounded-none px-2 py-2.5 text-left outline-none data-past:text-(--ce-ink-helper)",
        onClick && "ce-focus cursor-pointer hover:bg-(--ce-layer-hover)"
      )}
    >
      <span className="ce-meta ce-num grid w-[80px] shrink-0 text-right leading-4">
        {ev.allDay ? (
          <span className="text-(--ce-ink-helper)">all day</span>
        ) : (
          <>
            <span className="text-foreground">{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-(--ce-ink-helper)">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-1.5 size-2 shrink-0 rounded-none" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-semibold text-foreground">{ev.title}</span>
        {ev.meta && <span className="ce-label truncate text-(--ce-ink-secondary)">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
