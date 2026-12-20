"use client"

/**
 * Agenda · Linen Echo
 * Clean daily exhibition recording schedule framed in 16px optical-ring cards (.le-ring-card)
 * with Fragment Mono time ranges and full-perimeter hairline event rows (zero left accent bars).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type AgendaEvent = {
  id: string
  title: React.ReactNode
  start: Date
  end?: Date
  allDay?: boolean
  meta?: React.ReactNode
  tone?: "primary" | "accent" | "success" | "warning" | "neutral"
  color?: number | string
}

function dayKey(d: Date, tz?: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d)
}

function formatTime(d: Date, locale: string, tz?: string) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d)
}

function Agenda({
  className,
  events,
  now,
  from,
  days = 5,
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
  const startDay = from ?? now ?? events[0]?.start ?? new Date()
  const daySlots = React.useMemo(() => {
    const out: Array<{ date: Date; key: string; label: string; items: AgendaEvent[] }> = []
    for (let i = 0; i < days; i++) {
      const d = new Date(startDay.getTime() + i * 86_400_000)
      const k = dayKey(d, timeZone)
      const label = new Intl.DateTimeFormat(locale, {
        timeZone,
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(d)
      const items = events
        .filter((ev) => dayKey(ev.start, timeZone) === k)
        .sort((a, b) => a.start.getTime() - b.start.getTime())
      out.push({ date: d, key: k, label, items })
    }
    return out
  }, [events, startDay, days, locale, timeZone])

  const todayKey = now ? dayKey(now, timeZone) : null

  return (
    <div
      data-slot="agenda"
      className={cn("le-ring-card divide-y divide-(--le-hair) overflow-hidden font-le-sans", className)}
      {...props}
    >
      {daySlots.map((slot) => {
        const isToday = todayKey !== null && slot.key === todayKey
        return (
          <div key={slot.key} className="grid grid-cols-1 gap-[10px] p-[14px] sm:grid-cols-[120px_1fr]">
            <div className="flex items-center gap-[6px] sm:flex-col sm:items-start">
              <span
                className={cn(
                  "le-figure font-le-mono text-[12px] leading-[18px]",
                  isToday ? "font-medium text-foreground" : "text-(--le-muted)"
                )}
              >
                {slot.label}
              </span>
              {isToday && (
                <span className="inline-flex h-[18px] items-center rounded-[5px] bg-primary px-[6px] text-[10px] font-medium text-primary-foreground">
                  Today
                </span>
              )}
            </div>
            <div className="flex flex-col gap-[6px]">
              {slot.items.length === 0 ? (
                <span className="py-[4px] text-[12px] text-(--le-faint)">No studio sessions</span>
              ) : (
                slot.items.map((ev) => {
                  const swatch =
                    ev.tone === "success"
                      ? "var(--le-ok)"
                      : ev.tone === "warning"
                        ? "var(--le-warn)"
                        : ev.tone === "accent"
                          ? "var(--le-focus-blue)"
                          : ev.tone === "neutral"
                            ? "var(--le-muted)"
                            : "var(--primary)"
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onEventClick?.(ev)}
                      className="le-focus flex w-full cursor-pointer items-center justify-between gap-[12px] rounded-[10px] border border-(--le-edge) bg-card px-[12px] py-[8px] text-left transition-colors duration-[75ms] hover:border-(--le-edge-strong) hover:bg-(--le-wash)"
                    >
                      <span className="flex min-w-0 items-center gap-[8px]">
                        <span className="le-swatch-sq" style={{ backgroundColor: swatch }} />
                        <span className="truncate text-[13px] leading-[18px] font-medium text-foreground">
                          {ev.title}
                        </span>
                      </span>
                      <span className="le-figure flex shrink-0 items-center gap-[8px] font-le-mono text-[11.5px] text-(--le-muted)">
                        {ev.meta && <span className="hidden font-le-sans sm:inline">{ev.meta}</span>}
                        <span>
                          {ev.allDay
                            ? "All day"
                            : ev.end
                              ? `${formatTime(ev.start, locale, timeZone)}–${formatTime(ev.end, locale, timeZone)}`
                              : formatTime(ev.start, locale, timeZone)}
                        </span>
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { Agenda, type AgendaEvent }
