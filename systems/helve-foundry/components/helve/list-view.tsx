import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Helve Foundry
 * Hairline-divided 42px specimen rows inside a 2px carbon-crowned .ha-callout-plate ledger.
 * Active rows reverse solid carbon ink with cadmium yellow icons — zero left vertical bar.
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      role="list"
      className={cn("ha-callout-plate grid w-full grid-cols-[minmax(0,1fr)] divide-y divide-(--ha-hair) overflow-hidden", className)}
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
  trailing?: React.ReactNode
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "ha-focus group/list-row flex min-h-(--ha-row-h) w-full min-w-0 items-center gap-[12px] rounded-(--ha-ctl-r) px-[16px] py-[10px] text-left text-[15px] leading-[1.35] text-foreground transition-colors duration-(--ha-quick) ease-ha hover:bg-(--ha-tray) data-active:bg-foreground data-active:text-background data-active:hover:bg-foreground data-active:[&_svg]:text-primary [&_svg]:size-[16px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-medium">{title}</span>}
                {description && (
                  <span className="ha-meta truncate text-(--ha-dim) group-data-active/list-row:text-background/70">
                    {description}
                  </span>
                )}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="ha-num ml-auto shrink-0 font-ha-mono text-[13px] font-medium">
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
