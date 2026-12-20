/**
 * Timeline · Linen Echo
 * Vertical studio revision history using 24px 7px-radius square node tiles over a centered
 * 1px hairline track and Fragment Mono timestamps (zero colored status dots).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex flex-col font-le-sans", className)}
      {...props}
    />
  )
}

function TimelineItem({
  className,
  title,
  meta,
  active = false,
  icon,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title?: React.ReactNode
  meta?: React.ReactNode
  active?: boolean
  icon?: React.ReactNode
}) {
  return (
    <li
      data-slot="timeline-item"
      data-active={active || undefined}
      className={cn("group/tl relative flex gap-[12px] pb-[18px] last:pb-0", className)}
      {...props}
    >
      <div className="relative flex flex-col items-center">
        <span
          className={cn(
            "relative z-10 inline-flex size-[24px] shrink-0 items-center justify-center rounded-[7px] border",
            active
              ? "border-primary bg-primary text-primary-foreground"
              : "border-(--le-edge) bg-card text-(--le-muted)"
          )}
        >
          {icon ?? <span className="le-swatch-sq size-[6px] bg-current" />}
        </span>
        <span
          aria-hidden="true"
          className="mt-[4px] w-[1px] flex-1 bg-(--le-hair) group-last/tl:hidden"
        />
      </div>
      <div className="min-w-0 flex-1 pt-[2px]">
        <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
          {title && (
            <div className="text-[14px] leading-[20px] font-medium text-foreground">{title}</div>
          )}
          {meta && (
            <span className="le-figure font-le-mono text-[11.5px] leading-[16px] text-(--le-faint)">
              {meta}
            </span>
          )}
        </div>
        {children && (
          <div className="mt-[4px] text-[13px] leading-[19px] text-(--le-muted)">{children}</div>
        )}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem }
