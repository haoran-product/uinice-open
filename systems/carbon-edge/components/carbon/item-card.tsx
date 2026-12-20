"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Carbon Edge
 * Measured IBM Carbon v11 Tile / Contained List item: 0px sharp .ce-tile surface with 16px internal padding, 1px structural rules, 16px SemiBold title, 12px mono metadata row, and layer-hover shift with 2px solid focus outline when interactive.
 *   <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Box /></ItemCardMedia><ItemCardContent>
 *     <ItemCardTitle>Meridian Rail SG</ItemCardTitle><ItemCardDescription>FAST instant clearing node</ItemCardDescription>
 *     <ItemCardMeta><span>v2.4.1</span><span>2h ago</span></ItemCardMeta></ItemCardContent>
 *     <ItemCardAction><Button variant="ghost" size="icon-xs">…</Button></ItemCardAction></ItemCard></ItemCardGroup>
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
  /** Smallest tile width in px for grid layout. */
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
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-4"
            : "ce-tile grid divide-y divide-(--ce-rule) overflow-hidden border border-(--ce-rule)",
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
          "group/item-card relative flex min-w-0 rounded-none font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] text-foreground outline-none",
          dir === "vertical" ? "flex-col gap-3 p-4" : "flex-row items-center gap-4 p-4",
          layout === "list" ? "bg-(--ce-layer-01)" : "ce-tile border border-(--ce-rule) bg-(--ce-layer-01)",
          interactive && "ce-tile-click ce-focus cursor-pointer hover:bg-(--ce-layer-hover)",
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
        "grid shrink-0 place-items-center overflow-hidden rounded-none border border-(--ce-rule) bg-(--ce-layer-02) text-(--ce-brand) [&_svg]:stroke-[1.5]",
        variant === "icon" && "size-(--ce-ctl-md) [&_svg:not([class*='size-'])]:size-5",
        variant === "image" &&
          "group-data-[orientation=horizontal]/item-card:size-(--ce-ctl-lg) group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ItemCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-card-content" className={cn("grid min-w-0 flex-1 gap-1", className)} {...props} />
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn(
        "truncate font-ce-sans text-[16px] leading-[22px] font-semibold tracking-normal text-foreground group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-10",
        className
      )}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-card-description"
      className={cn("ce-label line-clamp-2 text-[12px] leading-[16px] tracking-[0.32px] text-(--ce-ink-secondary)", className)}
      {...props}
    />
  )
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("ce-meta ce-num flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-(--ce-rule) pt-2 font-ce-mono text-[12px] leading-[16px] tracking-[0.32px] tabular-nums text-(--ce-ink-helper) [&_svg:not([class*='size-'])]:size-3.5", className)}
      {...props}
    />
  )
}

function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center gap-1 group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-3 group-data-[orientation=vertical]/item-card:right-3",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
