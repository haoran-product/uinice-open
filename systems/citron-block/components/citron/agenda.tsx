"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Citron Block
 * Neo-brutal schedule ledger: 18px bold day heads over a 2px black rule with a citron "Today" badge,
 * tabular DM Mono time column, 10×10px black-bordered square colour markers, and a 2px black "now" rule.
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
  success: "var(--cb-ok)",
  warning: "var(--cb-warn)",
  destructive: "var(--cb-err-fill)",
  muted: "var(--cb-ink-quiet)",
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
    <div data-slot="agenda" className={cn("grid gap-[20px] text-[14px] leading-[20px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-[12px] py-[6px]">
            <span className="cb-figure w-[88px] shrink-0 text-right font-cb-mono text-[12px] font-bold text-foreground">{now ? fmt.time(now) : ""}</span>
            <span className="relative h-[2px] flex-1 bg-border">
              <i className="absolute top-1/2 -left-[5px] size-[10px] -translate-y-1/2 rounded-none border-2 border-border bg-primary" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)}>
            <h3 className="flex items-center gap-[10px] border-b-2 border-border pb-[10px] text-[18px] leading-[24px] font-bold tracking-[-0.02em]">
              {fmt.day(date)}
              {isToday && (
                <span className="cb-badge bg-primary text-primary-foreground">Today</span>
              )}
              <span className="cb-mono-tag ml-auto text-ink-dim">
                {items.length ? `${items.length} event${items.length > 1 ? "s" : ""}` : ""}
              </span>
            </h3>
            <ul className="grid gap-[6px] pt-[10px]">
              {items.length === 0 && <li className="py-[10px] pl-[100px] font-cb-mono text-[12px] text-ink-quiet uppercase">Nothing scheduled</li>}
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
        "cb-frame flex w-full items-start gap-[12px] bg-card px-[12px] py-[10px] text-left outline-none data-past:bg-paper-alt data-past:text-ink-dim",
        onClick && "cursor-pointer transition-colors hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      )}
    >
      <span className="cb-figure grid w-[76px] shrink-0 text-right font-cb-mono text-[12px] leading-[18px] font-bold">
        {ev.allDay ? (
          <span className="text-ink-dim uppercase">All day</span>
        ) : (
          <>
            <span>{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-[11px] font-medium text-ink-dim">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-[4px] size-[10px] shrink-0 rounded-none border-2 border-border" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate leading-[20px] font-bold">{ev.title}</span>
        {ev.meta && <span className="truncate text-[12px] leading-[16px] font-medium text-ink-dim">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
