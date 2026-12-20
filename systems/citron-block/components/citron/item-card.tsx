"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Citron Block
 * Measured from the kit's Item primitive: 72px min-height horizontal row (16px/14px padding, 14px gap) or
 * vertical 16px-padded .cb-block card. Interactive cards sink 4px into their black shadow (.cb-sink); list groups
 * stack rows inside one .cb-block divided by 2px black rules.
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
            : "cb-block grid divide-y-2 divide-border overflow-hidden",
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
          "group/item-card relative flex min-w-0 text-[14px] leading-[20px] font-medium text-card-foreground outline-none",
          dir === "vertical" ? "flex-col gap-[12px] p-[16px]" : "min-h-[72px] flex-row items-center gap-[14px] px-[16px] py-[14px]",
          layout === "list" ? "bg-card" : "cb-block",
          interactive && "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          interactive && (layout === "list" ? "transition-colors hover:bg-citron-tint" : "cb-sink hover:bg-citron-tint"),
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
        "cb-frame grid shrink-0 place-items-center overflow-hidden bg-paper-alt text-foreground",
        variant === "icon" && "size-(--cb-h) bg-primary text-primary-foreground shadow-cb-tight [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[20px]",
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
      className={cn("truncate text-[16px] leading-[22px] font-bold tracking-[-0.01em] group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[36px]", className)}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[13px] leading-[18px] font-medium text-ink-dim", className)} {...props} />
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("cb-mono-tag flex flex-wrap items-center gap-x-[12px] gap-y-[4px] pt-[4px] text-ink-dim tabular-nums [&_svg:not([class*='size-'])]:size-[12px]", className)}
      {...props}
    />
  )
}

function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center gap-[6px] group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-[14px] group-data-[orientation=vertical]/item-card:right-[14px]",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
