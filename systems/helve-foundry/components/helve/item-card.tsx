"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Helve Foundry
 * Flat 2px carbon-crowned .ha-callout-plate specimen tile: 0px .ha-badge-cell media box, Archivo bold display
 * title, 13px Inter description, and hairline-topped .ha-meta footer. List layout stacks inside a hairline ledger.
 */
const GroupContext = React.createContext<"grid" | "list" | null>(null)

function ItemCardGroup({
  className,
  layout = "grid",
  min = 244,
  style,
  ...props
}: React.ComponentProps<"div"> & { layout?: "grid" | "list"; min?: number }) {
  return (
    <GroupContext.Provider value={layout}>
      <div
        role="list"
        data-slot="item-card-group"
        data-layout={layout}
        style={layout === "grid" ? ({ "--item-min": `${min}px`, ...style } as React.CSSProperties) : style}
        className={cn(
          layout === "grid"
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-[16px]"
            : "ha-callout-plate grid divide-y divide-(--ha-hair) overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card",
          className
        )}
        {...props}
      />
    </GroupContext.Provider>
  )
}

function ItemCard({
  className,
  orientation,
  interactive = false,
  render,
  ...props
}: useRender.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal"; interactive?: boolean }) {
  const layout = React.useContext(GroupContext)
  const dir = orientation ?? (layout === "list" ? "horizontal" : "vertical")
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        role: layout ? "listitem" : undefined,
        className: cn(
          "ha-focus group/item-card relative flex min-w-0 font-ha-sans text-[15px] text-card-foreground shadow-none outline-none",
          dir === "vertical" ? "flex-col gap-[12px] p-[20px]" : "flex-row items-center gap-[14px] px-[18px] py-[14px]",
          layout === "list"
            ? "rounded-(--ha-ctl-r) bg-card"
            : "ha-callout-plate rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card",
          interactive &&
            "ha-press cursor-pointer transition-colors duration-(--ha-quick) ease-(--ha-ease) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          interactive && (layout === "list" ? "hover:bg-(--ha-wash)" : "hover:border-(--ha-ink-line) hover:bg-(--ha-tray)"),
          className
        ),
      },
      props
    ),
    state: { slot: "item-card", orientation: dir },
    stateAttributesMapping: { orientation: (v) => ({ "data-orientation": String(v) }) },
  })
}

function ItemCardMedia({ className, variant = "icon", ...props }: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  return (
    <div
      data-slot="item-card-media"
      data-variant={variant}
      className={cn(
        "ha-badge-cell grid shrink-0 place-items-center overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground",
        variant === "icon" && "size-(--ha-icon-orb) [&_svg]:size-[18px] [&_svg]:stroke-[1.5]",
        variant === "image" &&
          "group-data-[orientation=horizontal]/item-card:size-[48px] group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ItemCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-card-content" className={cn("grid min-w-0 flex-1 gap-[4px]", className)} {...props} />
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn(
        "ha-display truncate font-ha-display text-[17px] leading-[1.2] font-bold tracking-[-0.025em] text-foreground group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[34px]",
        className
      )}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[13px] leading-[1.48] text-muted-foreground", className)} {...props} />
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn(
        "ha-meta ha-num flex flex-wrap items-center gap-x-[12px] gap-y-[4px] border-t border-(--ha-hair) pt-[10px] ha-meta ha-tnum font-ha-mono text-[11.5px] text-(--ha-dim) [&_svg]:size-[12px] [&_svg]:stroke-[1.5]",
        className
      )}
      {...props}
    />
  )
}

function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center gap-[6px] group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-[16px] group-data-[orientation=vertical]/item-card:right-[16px]",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
