import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * List View · Sage Botanica
 * Sage Botanica-inspired separate 14px botanical rows separated by 10px gaps (no divider rules).
 * Active rows fill tonal sage wash (--sb-leaf), and trailing figures sit inside Sage Botanica's parabolic right-edge
 * scoop bay (rounded-l-[82px]) with Outfit tabular numerals.
 */
function ListView({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="list-view" role="list" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-[10px]", className)} {...props} />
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
  /** Right-aligned value in Sage Botanica's parabolic scoop bay. */
  trailing?: React.ReactNode
  /** Selected row. */
  active?: boolean
}) {
  const row = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "group/li relative flex min-h-[60px] w-full min-w-0 items-center gap-[12px] overflow-hidden rounded-[14px] border border-(--sb-vein) bg-card pl-[14px] text-left text-[14px] text-foreground transition-[background-color,border-color] duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--sb-dew) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-active:border-transparent data-active:bg-(--sb-leaf) data-active:text-(--sb-leaf-ink) data-active:[&_svg]:text-primary [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
          trailing === undefined && "pr-[14px]",
          className
        ),
        children: (
          <>
            {leading}
            {(title || description) && (
              <span className="grid min-w-0 flex-1 gap-[2px] py-[10px]">
                {title && <span className="truncate font-semibold">{title}</span>}
                {description && <span className="truncate text-[12px] leading-[18px] text-(--sb-mist)">{description}</span>}
              </span>
            )}
            {children}
            {trailing !== undefined && (
              <span
                data-slot="list-item-trailing"
                className="ml-auto flex min-w-[72px] shrink-0 self-stretch items-center justify-center rounded-l-[82px] bg-(--sb-dew) pr-[16px] pl-[24px] font-sb-display text-[15px] font-medium text-(--sb-brand-text) tabular-nums transition-colors duration-[180ms] group-data-active/li:bg-(--sb-scoop)"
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
