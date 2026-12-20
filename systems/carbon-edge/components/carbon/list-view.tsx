import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Carbon Edge
 * Measured IBM Carbon v11 Contained List: flush 40px minimum-height rows (16px side padding) separated by 1px bottom structural hairlines (--ce-rule); active row takes Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-nav-active).
 * Usage: <ListView><ListItem leading={<Avatar>…</Avatar>} title="Lena Fischer" trailing="$129.00" /></ListView>
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      role="list"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] divide-y divide-(--ce-rule) border-y border-(--ce-rule)", className)}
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
  /** Right-aligned value, in monospace tabular figures. */
  trailing?: React.ReactNode
  /** Selected row with Blue 10 tinted fill and 1px blue perimeter frame (.ce-nav-active). */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "ce-focus ce-motion flex min-h-(--ce-row-md) w-full min-w-0 items-center gap-3 rounded-none bg-(--ce-layer-01) px-4 py-2.5 text-left text-[14px] leading-[18px] tracking-[0.16px] text-foreground outline-none hover:bg-(--ce-layer-hover) [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
          active && "ce-nav-active",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-0.5">
                {title && <span className="truncate font-normal text-foreground">{title}</span>}
                {description && <span className="ce-label truncate text-(--ce-ink-secondary)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="ce-meta ce-num ml-auto shrink-0 text-(--ce-ink-secondary)">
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
