import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Citron Block
 * Stacked 2px-bordered neo-brutal item rows separated by 8px gaps (52px min-height, 14px/10px padding):
 * leading avatar/icon, bold title, medium description, tabular trailing figure. Selected row flips to solid citron.
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="list-view" role="list" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-[8px]", className)} {...props} />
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
  trailing?: React.ReactNode
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "cb-frame flex min-h-[52px] w-full min-w-0 items-center gap-[12px] bg-card px-[14px] py-[10px] text-left text-[14px] leading-[20px] font-medium text-foreground outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-cb-tight motion-safe:transition-colors [&_svg]:shrink-0 [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-bold">{title}</span>}
                {description && <span className="truncate text-[12px] leading-[16px] text-ink-dim in-data-active:text-(--cb-on-citron-dim)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="cb-figure ml-auto shrink-0 font-cb-mono text-[13px] font-bold">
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
