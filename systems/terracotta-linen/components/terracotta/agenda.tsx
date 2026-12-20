"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Terracotta Linen
 * Chronological editorial schedule grouped by day with 0.5px warm-charcoal section rules, a 6px-squircle Today tag,
 * tabular monospace time rails, flat hairline index dashes (zero colored dots), and a clean terracotta live rule.
 */
type AgendaColor = 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive" | "muted"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  color?: AgendaColor
  /** Second line: desk, editor, folio code … */
  meta?: React.ReactNode
}

const swatch: Record<string, string> = {
  success: "var(--tl-success)",
  warning: "var(--tl-warning)",
  destructive: "var(--destructive)",
  muted: "var(--tl-ink-3)",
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
    <div data-slot="agenda" className={cn("grid gap-[24px] text-(length:--tl-text-body) leading-(--tl-leading)", className)} {...props}>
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
            className="flex items-center gap-[12px] py-(--tl-py-xs)"
          >
            <span className="w-[86px] shrink-0 text-right font-tl-mono text-(length:--tl-text-xs) font-medium text-(--tl-brand-text) tabular-nums">
              {now ? fmt.time(now) : ""}
            </span>
            <span className="h-[1px] flex-1 bg-brand" />
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)}>
            <h3 className="flex items-center gap-[8px] border-b-(length:--tl-hair-w) border-(--tl-hair) pb-[10px] text-[16px] leading-[1.25] font-semibold text-foreground">
              {fmt.day(date)}
              {isToday && (
                <span className="tl-tag border-(--tl-wash-line) bg-(--tl-wash) text-(--tl-wash-ink)">
                  Today
                </span>
              )}
              <span className="tl-editorial-caption ml-auto">
                {items.length ? `${items.length} item${items.length > 1 ? "s" : ""}` : ""}
              </span>
            </h3>
            <ul className="grid divide-y-[0.5px] divide-(--tl-hair)/70 pt-[4px]">
              {items.length === 0 && (
                <li className="tl-meta py-[12px] pl-[116px]">Nothing scheduled</li>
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
        "tl-folio-row w-full items-start gap-[12px] px-(--tl-px-sm) py-[10px] text-left outline-none data-past:text-(--tl-ink-3)",
        onClick && "tl-focus cursor-pointer"
      )}
    >
      <span className="grid w-[78px] shrink-0 text-right font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-2) tabular-nums">
        {ev.allDay ? (
          <span className="text-(--tl-ink-3)">all day</span>
        ) : (
          <>
            <span>{fmt.time(ev.start)}</span>
            {ev.end && <span className="tl-editorial-caption">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-[9px] h-[1.5px] w-[10px] shrink-0" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate text-(length:--tl-text-body) leading-(--tl-leading) font-medium text-foreground">{ev.title}</span>
        {ev.meta && <span className="tl-meta truncate">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
