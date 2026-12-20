"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Cerulean Air
 * Measured from Cerulean Air's AI Insight card: borderless 24px white surface (20px/22px padding, 14px gap) with a 32px circular atmospheric gradient icon badge (.ca-atmos-dot),
 * 18px Outfit Medium title, 14px muted description, and 12px metadata chips; list mode stacks 14px sunken rows with 8px gaps.
 */
const GroupContext = React.createContext<"grid" | "list" | null>(null)

function ItemCardGroup({
  className,
  layout = "grid",
  min = 240,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  layout?: "grid" | "list"
  min?: number
}) {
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
            : "grid gap-[10px]",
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
}: useRender.ComponentProps<"div"> & {
  orientation?: "vertical" | "horizontal"
  interactive?: boolean
}) {
  const layout = React.useContext(GroupContext)
  const dir = orientation ?? (layout === "list" ? "horizontal" : "vertical")
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        role: layout ? "listitem" : undefined,
        className: cn(
          "group/item-card relative flex min-w-0 text-[14px] text-card-foreground outline-none",
          dir === "vertical" ? "flex-col gap-[14px] px-[22px] py-[20px]" : "flex-row items-center gap-[14px] px-[18px] py-[14px]",
          layout === "list" ? "rounded-[18px] bg-card" : "rounded-[24px] bg-card",
          interactive &&
            "cursor-pointer transition-[box-shadow,background-color] duration-200 ease-ca hover:shadow-ca-soft focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          className
        ),
      },
      props
    ),
    state: { slot: "item-card", orientation: dir },
    stateAttributesMapping: { orientation: (v) => ({ "data-orientation": String(v) }) },
  })
}

function ItemCardMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  return (
    <div
      data-slot="item-card-media"
      data-variant={variant}
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden",
        variant === "icon" && "ca-atmos-dot size-[32px] rounded-full [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
        variant === "image" &&
          "rounded-[16px] bg-(--ca-sunken) group-data-[orientation=horizontal]/item-card:size-[52px] group-data-[orientation=horizontal]/item-card:rounded-[14px] group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ItemCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-card-content" className={cn("grid min-w-0 flex-1 gap-[6px]", className)} {...props} />
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn("truncate font-ca-display text-[18px] leading-[1.3] font-medium tracking-[-0.002em] group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[40px]", className)}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[14px] leading-[1.45] text-muted-foreground", className)} {...props} />
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("flex flex-wrap items-center gap-[8px] pt-[2px] text-[12px] text-(--ca-muted-2) tabular-nums [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[13px]", className)}
      {...props}
    />
  )
}

function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center gap-[4px] group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-[18px] group-data-[orientation=vertical]/item-card:right-[18px]",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
