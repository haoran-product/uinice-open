/**
 * ListView · Linen Echo
 * Clean vertical stack of 44px 10px-radius studio rows over pure white canvas, shifting to 4.3%
 * black wash on hover or active selection with zero left accent bars.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list-view"
      className={cn(
        "le-ring-card flex w-full flex-col gap-[2px] p-[6px] font-le-sans",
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
  trailing?: React.ReactNode
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        "aria-current": active ? "true" : undefined,
        className: cn(
          "le-focus flex min-h-[44px] w-full items-center gap-[12px] rounded-[10px] px-[10px] py-[8px] transition-colors duration-[75ms] hover:bg-(--le-wash)",
          active && "bg-(--le-wash) text-foreground",
          className
        ),
        children:
          children ?? (
            <>
              {leading && <div className="shrink-0">{leading}</div>}
              <div className="min-w-0 flex-1">
                {title && (
                  <div className="truncate text-[14px] leading-[20px] font-medium text-foreground">
                    {title}
                  </div>
                )}
                {description && (
                  <div className="truncate text-[13px] leading-[18px] text-(--le-muted)">
                    {description}
                  </div>
                )}
              </div>
              {trailing && <div className="flex shrink-0 items-center gap-[6px]">{trailing}</div>}
            </>
          ),
      },
      props
    ),
    render,
    state: { slot: "list-item", active },
  })

  return (
    <li data-slot="list-item-row" className="list-none">
      {row}
    </li>
  )
}

export { ListView, ListItem }
