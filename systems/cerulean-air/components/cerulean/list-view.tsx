import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Cerulean Air
 * Measured from Cerulean Air's Sources stack: separate 14px-rounded sunken sky-mist rows (.ca-sunken-row, 10px padding, 10px icon gap) spaced 8px apart with zero divide-y rules;
 * active rows wash into sky-tint (--ca-tint / --ca-tint-ink).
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
          "flex w-full min-w-0 items-center gap-[10px] rounded-[14px] bg-(--ca-sunken) px-[12px] py-[10px] text-left text-[13px] text-foreground transition-colors duration-200 ease-ca outline-none hover:bg-(--ca-tint)/55 focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-active:bg-(--ca-tint) data-active:text-(--ca-tint-ink) data-active:hover:bg-(--ca-tint-hover) [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px]">
                {title && <span className="truncate font-normal text-current">{title}</span>}
                {description && <span className="truncate text-[12px] text-(--ca-muted-2)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span data-slot="list-item-trailing" className="ml-auto shrink-0 font-ca-display text-[13px] font-normal tabular-nums">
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
