import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Riso Press
 * Ruled edition index: 3px ink top rule, 1px 40% hairlines between 38px rows, leading mark, Work Sans title + .dr-folio subtitle,
 * and right-aligned tabular mono figure. Active rows highlight in soft carmine with a 2px drum-1 full inner frame and drum-1 value ink.
 * <ListView><ListItem title="Autumn Zine" description="170gsm cotton" trailing="$420.00" /></ListView>
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      role="list"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] divide-y divide-foreground/40 border-t-[3px] border-(--dr-rule)", className)}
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
  /** Right-aligned tabular value (amount, sheet count, time). */
  trailing?: React.ReactNode
  /** Marks the currently selected row with soft carmine fill and a 2px drum-1 frame. */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-h-(--dr-ctl-h) w-full min-w-0 items-center gap-[12px] rounded-none px-[12px] py-[8px] text-left text-[14px] leading-[1.5] text-foreground outline-none hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-active:bg-(--dr-pink-soft) data-active:shadow-[inset_0_0_0_2px_var(--primary)] data-active:[&_svg]:text-primary data-active:[&_[data-slot=list-item-trailing]]:text-(--dr-brand-text) motion-safe:transition-colors [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[14px]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-semibold">{title}</span>}
                {description && <span className="dr-folio truncate text-muted-foreground">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="dr-num ml-auto shrink-0 text-[12px] font-bold">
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
