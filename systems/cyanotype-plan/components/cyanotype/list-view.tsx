import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Cyanotype Plan
 * 42px blueprint engineering rows with leading avatar/icon (1.5px stroke), title + optional caption,
 * and a right-aligned IBM Plex Mono tabular readout. Selected rows lock with a full-perimeter primary border
 * and soft cyan wash (.hb-selected — never a left bar).
 * Usage: <ListView><ListItem leading={<Avatar>…</Avatar>} title="Hannah Lindholm" trailing="$129.00" /></ListView>
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="list-view" role="list" className={cn("hb-board grid w-full grid-cols-[minmax(0,1fr)] gap-[4px] p-[6px]", className)} {...props} />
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
  /** Right-aligned value, in tabular mono figures (amounts, counts, times). */
  trailing?: React.ReactNode
  /** Selected row. */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "hb-press flex min-h-(--hb-h-ctl) w-full min-w-0 items-center gap-(--hb-gap-item) rounded-(--hb-r-ctl) border border-transparent px-(--hb-pad-btn) py-(--hb-gap-item) text-left font-hb-sans text-[14px] leading-[20px] text-foreground outline-none transition-[background-color,border-color,color] duration-(--hb-quick) ease-(--hb-ease) hover:border-(--hb-hair) hover:bg-(--hb-well)/65 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary data-active:hb-selected data-active:hover:bg-(--hb-select-hover) data-active:[&_svg]:text-(--hb-brand) motion-reduce:transition-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-semibold">{title}</span>}
                {description && <span className="truncate text-[12px] leading-[16px] text-(--hb-ink-dim)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="hb-coord ms-auto shrink-0 font-semibold text-foreground">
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
