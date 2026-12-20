"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Terracotta Linen
 * Flat 10px-radius 0.5px-hairline object card (`.tl-frame`) with zero shadows: 20px vertical padding in grids or
 * 24×16px wide rows divided by 0.5px warm-charcoal rules inside `ItemCardGroup layout="list"`.
 *   <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Box /></ItemCardMedia><ItemCardContent>
 *     <ItemCardTitle>Linen Studio</ItemCardTitle><ItemCardDescription>Editorial tool workspace</ItemCardDescription>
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
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-(--tl-pad-card)"
            : "tl-frame grid divide-y-[0.5px] divide-(--tl-hair) overflow-hidden",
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
  /** Hover and double-ring focus styles for a card that is a link or button. */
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
          "tl-folio-card group/item-card relative flex min-w-0 font-tl-sans text-(length:--tl-text-body) leading-(--tl-leading) text-card-foreground outline-none",
          dir === "vertical" ? "flex-col gap-(--tl-gap-md) p-[20px]" : "flex-row items-center gap-(--tl-gap-md) px-[24px] py-(--tl-pad-card)",
          layout === "list" ? "bg-card" : "tl-frame",
          interactive &&
            "tl-focus tl-press cursor-pointer transition-[border-color,background-color] duration-(--tl-quick) ease-(--tl-ease)",
          interactive && (layout === "list" ? "hover:bg-(--tl-linen)" : "hover:border-(--tl-wash-line) hover:bg-(--tl-linen)/60"),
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
        "tl-folio-well grid shrink-0 place-items-center overflow-hidden border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-foreground [&_svg]:stroke-[1.5]",
        variant === "icon" && "size-[36px] rounded-(--tl-r-ctrl) [&_svg:not([class*='size-'])]:size-[18px]",
        variant === "image" &&
          "rounded-(--tl-r-ctrl) group-data-[orientation=horizontal]/item-card:size-[48px] group-data-[orientation=horizontal]/item-card:rounded-(--tl-r-ctrl) group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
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
        "truncate text-[15px] leading-(--tl-leading) font-semibold text-foreground group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[32px]",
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
      className={cn("tl-meta line-clamp-2 text-(length:--tl-text-xs) text-(--tl-ink-2)", className)}
      {...props}
    />
  )
}

/** Tabular monospace facts row: versions, sizes and dates. */
function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("tl-editorial-caption flex flex-wrap items-center gap-x-[12px] gap-y-[4px] pt-[4px] text-(length:--tl-text-xs) [&_svg:not([class*='size-'])]:size-[14px] [&_svg]:stroke-[1.5]", className)}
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
        "flex shrink-0 items-center gap-(--tl-gap-xs) group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-(--tl-pad-card) group-data-[orientation=vertical]/item-card:right-[16px]",
        className
      )}
      {...props}
    />
  )
}

export {
  ItemCard,
  ItemCardGroup,
  ItemCardMedia,
  ItemCardContent,
  ItemCardTitle,
  ItemCardDescription,
  ItemCardMeta,
  ItemCardAction,
}
