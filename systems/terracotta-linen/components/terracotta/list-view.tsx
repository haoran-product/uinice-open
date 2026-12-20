import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Terracotta Linen
 * Measured warm-linen list view: rows separated by 0.5px translucent-ink horizontal hairlines with 16px vertical
 * padding, 12px gaps, 14px primary ink title, 12px tertiary ink description, and right-aligned JetBrains Mono trailing
 * values. Active rows take the warm terracotta wash highlight + full 0.5px oat-clay hairline (.tl-nav-active).
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      role="list"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] divide-y-[0.5px] divide-(--tl-hair)", className)}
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
  /** Right-aligned value in JetBrains Mono tabular figures. */
  trailing?: React.ReactNode
  /** Selected row state. */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "tl-focus flex w-full min-w-0 items-center gap-[12px] px-(--tl-px-lg) py-[14px] text-left text-(length:--tl-text-body) leading-(--tl-leading) text-foreground transition-colors duration-(--tl-quick) ease-(--tl-ease) outline-none hover:bg-(--tl-linen) [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
          active && "tl-nav-active",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-medium text-foreground">{title}</span>}
                {description && <span className="truncate text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span
                data-slot="list-item-trailing"
                className="ml-auto shrink-0 font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) tabular-nums text-(--tl-ink-2)"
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
