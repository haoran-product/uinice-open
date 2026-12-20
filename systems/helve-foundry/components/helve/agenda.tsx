"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Helve Foundry
 * Framed Swiss schedule sheets (.ha-callout-plate): 1px hairline day header rules with Archivo bold dates,
 * clean cadmium Today tags, right-ruled IBM Plex Mono time column, square 8px event swatches, and a
 * 2px cadmium "now" rule.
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
  success: "var(--ha-success)",
  warning: "var(--ha-warning)",
  destructive: "var(--destructive)",
  muted: "var(--ha-dim)",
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
    <div data-slot="agenda" className={cn("grid gap-[20px] text-[15px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-[12px] px-[16px] py-[6px]">
            <span className="ha-num w-[84px] shrink-0 text-right font-ha-mono text-[11px] font-semibold text-(--ha-brand-text)">
              {now ? fmt.time(now) : ""}
            </span>
            <span className="relative h-[2px] flex-1 bg-primary">
              <i className="absolute top-1/2 -left-[4px] size-[8px] -translate-y-1/2 rounded-(--ha-ctl-r) border border-foreground bg-primary" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)} className="ha-callout-plate overflow-hidden">
            <h3 className="flex min-h-[46px] items-center gap-[10px] ha-strip px-[16px] py-[10px] font-ha-display text-[17px] leading-none font-bold tracking-[-0.025em]">
              <span>{fmt.day(date)}</span>
              {isToday && <span className="ha-pill border-(--ha-cadmium-line) bg-primary px-[8px] py-[3px] text-primary-foreground">Today</span>}
              <span className="ha-index ha-num ml-auto text-[10px] text-(--ha-dim)">
                {items.length ? `${items.length} ${items.length === 1 ? "ITEM" : "ITEMS"}` : "CLEAR"}
              </span>
            </h3>
            <ul className="grid divide-y divide-(--ha-hair)/70">
              {items.length === 0 && <li className="ha-meta px-[16px] py-[12px] text-(--ha-dim)">Nothing scheduled</li>}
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
        "ha-focus flex w-full items-start gap-[14px] rounded-(--ha-ctl-r) px-[16px] py-[10px] text-left data-past:opacity-55",
        onClick && "cursor-pointer transition-colors duration-(--ha-quick) hover:bg-(--ha-tray)"
      )}
    >
      <span className="ha-num grid w-[84px] shrink-0 border-r border-(--ha-hair) pr-[12px] text-right font-ha-mono text-[12px] leading-[1.4]">
        {ev.allDay ? (
          <span className="ha-meta text-(--ha-dim)">all day</span>
        ) : (
          <>
            <span className="font-medium text-foreground">{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-[11px] text-(--ha-dim)">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-[5px] size-[8px] shrink-0 rounded-(--ha-ctl-r) border border-foreground/25" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] text-foreground">{ev.title}</span>
        {ev.meta && <span className="ha-meta truncate text-(--ha-dim)">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
