"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Cyanotype Plan
 * Blueprint specification item card: 8px .hb-board artboards in grid layout (20px pad, 4-corner ticks) or
 * 0.5px-ruled rows inside one .hb-board list. Icon tiles match the 36px .hb-indicator gauge; metadata sits
 * below a 0.5px hairline in IBM Plex Mono.
 *   <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Box /></ItemCardMedia><ItemCardContent>
 *     <ItemCardTitle>Kōzō Drawing Set</ItemCardTitle><ItemCardDescription>Structural sheet workbench</ItemCardDescription>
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
  /** Smallest card width in px for the grid layout. */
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
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-(--hb-gap-node)"
            : "hb-board grid divide-y-[0.5px] divide-(--hb-hair) overflow-hidden",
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
  /** Defaults to "vertical" in a grid or alone, "horizontal" in a list. */
  orientation?: "vertical" | "horizontal"
  /** Hover and focus styles for a card that is a link or button. */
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
          "group/item-card relative flex min-w-0 font-hb-sans text-[14px] leading-[20px] text-card-foreground outline-none",
          dir === "vertical" ? "flex-col gap-(--hb-gap-ctrl) p-(--hb-pad-node)" : "flex-row items-center gap-(--hb-gap-ctrl) px-(--hb-pad-node) py-(--hb-pad-zone)",
          layout === "list" ? "bg-card" : "hb-node",
          interactive &&
            "hb-press cursor-pointer transition-[border-color,background-color] duration-(--hb-quick) ease-(--hb-ease) focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary",
          interactive && (layout === "list" ? "hover:bg-(--hb-well)/65" : "hover:border-primary hover:bg-(--hb-select)/20"),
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
        "hb-tool grid shrink-0 place-items-center overflow-hidden bg-(--hb-well) text-(--hb-brand-text) [&_svg]:stroke-[1.5]",
        variant === "icon" && "size-(--hb-h-ind) rounded-(--hb-r-node) [&_svg:not([class*='size-'])]:size-[16px]",
        variant === "image" &&
          "hb-zone hb-grid rounded-(--hb-r-ctl) p-[2px] group-data-[orientation=horizontal]/item-card:size-[48px] group-data-[orientation=horizontal]/item-card:rounded-(--hb-r-ctl) group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:rounded-(--hb-r-check) [&_img]:object-cover",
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
      className={cn("hb-display truncate text-[16px] leading-[22px] group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pe-(--hb-h-ind)", className)}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[12px] leading-[18px] text-muted-foreground", className)} {...props} />
}

/** Small facts in a row below a subtle hairline: versions, sizes and dates in tabular mono. */
function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn(
        "hb-coord mt-[4px] flex flex-wrap items-center gap-x-(--hb-gap-ctrl) gap-y-[4px] border-t-[0.5px] border-(--hb-hair) pt-(--hb-gap-item) text-(--hb-ink-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[12px]",
        className
      )}
      {...props}
    />
  )
}

/** Top-right in a vertical card, trailing in a horizontal one. */
function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center gap-[4px] group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-(--hb-pad-zone) group-data-[orientation=vertical]/item-card:end-(--hb-pad-zone)",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
