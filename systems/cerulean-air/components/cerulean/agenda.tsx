"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Agenda · Cerulean Air
 * Day-grouped schedule inside borderless 24px white cards: 18px Outfit Medium day title with a sky-tint Today pill,
 * tabular DM Mono time rail, 8px data dots, 14px-rounded interactive event rows, and a cerulean "now" indicator beam.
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
  success: "var(--ca-up)",
  warning: "var(--ca-warn)",
  destructive: "var(--ca-down)",
  muted: "var(--ca-muted-2)",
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
    <div data-slot="agenda" className={cn("grid gap-[16px] text-[14px]", className)} {...props}>
      {groups.map(([key, { date, items }]) => {
        const isToday = key === today
        let nowAt = -1
        if (isToday && now) {
          nowAt = items.findIndex((e) => !e.allDay && e.start.getTime() > now.getTime())
          if (nowAt === -1) nowAt = items.length
        }
        const nowLine = (
          <li key="now" data-slot="agenda-now" aria-label={`Now, ${now ? fmt.time(now) : ""}`} className="flex items-center gap-[12px] py-[4px]">
            <span className="w-[78px] shrink-0 text-right font-ca-mono text-[11px] font-medium text-(--ca-tint-ink) tabular-nums">{now ? fmt.time(now) : ""}</span>
            <span className="relative h-[1.5px] flex-1 bg-(--ca-cerulean)">
              <i className="absolute top-1/2 -left-[4px] size-[8px] -translate-y-1/2 rounded-full bg-(--ca-cerulean)" />
            </span>
          </li>
        )
        return (
          <section key={key} data-slot="agenda-day" data-today={isToday || undefined} aria-label={fmt.day(date)} className="rounded-[24px] bg-card px-[22px] py-[20px]">
            <h3 className="flex items-center gap-[10px] pb-[12px] font-ca-display text-[18px] leading-[1.3] font-medium tracking-[-0.002em]">
              {fmt.day(date)}
              {isToday && (
                <span className="rounded-full bg-(--ca-tint) px-[10px] py-[3px] font-ca-sans text-[11px] font-normal text-(--ca-tint-ink)">Today</span>
              )}
              <span className="ml-auto font-ca-sans text-[12px] font-normal text-(--ca-muted-2)">
                {items.length ? `${items.length} event${items.length > 1 ? "s" : ""}` : ""}
              </span>
            </h3>
            <ul className="grid gap-[6px]">
              {items.length === 0 && <li className="py-[10px] pl-[90px] text-[12px] text-(--ca-muted-2)">Nothing scheduled</li>}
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
        "flex w-full items-start gap-[12px] rounded-[14px] bg-(--ca-sunken)/65 px-[12px] py-[10px] text-left transition-colors duration-150 ease-ca outline-none data-past:opacity-55",
        onClick && "cursor-pointer hover:bg-(--ca-tint)/65 focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
      )}
    >
      <span className="grid w-[66px] shrink-0 text-right font-ca-mono text-[11px] leading-[1.45] text-muted-foreground tabular-nums">
        {ev.allDay ? (
          <span>all day</span>
        ) : (
          <>
            <span className="text-foreground">{fmt.time(ev.start)}</span>
            {ev.end && <span className="text-(--ca-muted-2)">{fmt.time(ev.end)}</span>}
          </>
        )}
      </span>
      <i aria-hidden className="mt-[5px] size-[8px] shrink-0 rounded-full" style={{ background: colorOf(ev.color) }} />
      <span className="grid min-w-0 gap-[2px]">
        <span className="truncate text-[14px] leading-[1.35] font-normal text-foreground">{ev.title}</span>
        {ev.meta && <span className="truncate text-[12px] text-(--ca-muted-2)">{ev.meta}</span>}
      </span>
    </Tag>
  )
}

export { Agenda }
export type { AgendaEvent, AgendaColor }
