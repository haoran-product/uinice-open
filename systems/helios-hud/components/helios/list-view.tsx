import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Helios HUD
 * Telemetry row index inside a 1.5px bracketed frame (.hh-brackets) divided by 1px hairlines.
 * Each row is at least 34px (--hh-ctl), highlights with a surface-2 wash on hover, locks to .hh-selected when active,
 * and right-aligns trailing values in tabular Azeret Mono.
 * Usage: <ListView><ListItem leading={<Avatar>…</Avatar>} title="NODE-04" trailing="4.82 GBPS" /></ListView>
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      role="list"
      className={cn(
        "hh-brackets grid w-full grid-cols-[minmax(0,1fr)] divide-y divide-border rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
        className
      )}
      {...props}
    />
  )
}

function ListItem({
  className,
  leading,
  title,
  description,
  trailing,
  active = false,
  render,
  children,
  ...props
}: Omit<useRender.ComponentProps<"div">, "title"> & {
  leading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Right-aligned value, in tabular Azeret Mono. */
  trailing?: React.ReactNode
  /** Selected row. */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-h-(--hh-ctl) w-full min-w-0 items-center gap-(--hh-gap-chip) rounded-none px-(--hh-pad-chip) py-(--hh-gap-led) text-left font-hh-sans text-hh-body text-foreground outline-none hover:bg-surface-2 hover:shadow-[inset_0_0_0_1px_var(--border)] focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-active:hh-selected data-active:hover:bg-(--hh-soft-hover) data-active:[&_svg]:text-brand motion-safe:transition-[background-color,box-shadow] duration-(--hh-quick) ease-hh [&_svg:not([class*='size-'])]:size-3.5 [&_svg]:shrink-0",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-0.5">
                {title && <span className="truncate font-hh-mono text-hh-ctl font-semibold tracking-[0.04em] uppercase">{title}</span>}
                {description && (
                  <span className="truncate font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground">
                    {description}
                  </span>
                )}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span
                data-slot="list-item-trailing"
                className="ml-auto shrink-0 font-hh-mono text-hh-ctl font-semibold text-(--hh-brand-text) tabular-nums"
              >
                {trailing}
              </span>
            )}
          </>
        ),
      },
      { ...props, ...(active ? { "data-active": "" } : {}) } as React.ComponentProps<"div">
    ),
    render,
    state: { slot: "list-item-row", active },
  })
  return (
    <li data-slot="list-item" className="list-none">
      {row}
    </li>
  )
}

export { ListView, ListItem }
