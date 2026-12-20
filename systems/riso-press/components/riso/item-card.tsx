"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Riso Press
 * Printed catalogue slip (.dr-sheet with 3px top rule, 18px margins, Antonio display title, .dr-folio meta row).
 * ItemCardGroup arranges slips in an 18px-gutter grid or a hairline-divided ledger list.
 * <ItemCardGroup layout="grid"><ItemCard><ItemCardMedia><Layers /></ItemCardMedia><ItemCardContent><ItemCardTitle>Autumn Zine</ItemCardTitle></ItemCardContent></ItemCard></ItemCardGroup>
 */
const CatalogueContext = React.createContext<"grid" | "list" | null>(null)

function ItemCardGroup({
  className,
  layout = "grid",
  min = 240,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  layout?: "grid" | "list"
  /** Minimum slip width in px for grid layout. */
  min?: number
}) {
  return (
    <CatalogueContext.Provider value={layout}>
      <div
        role="list"
        data-slot="item-card-group"
        data-layout={layout}
        style={layout === "grid" ? ({ "--item-min": `${min}px`, ...style } as React.CSSProperties) : style}
        className={cn(
          layout === "grid"
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-[18px]"
            : "dr-sheet grid divide-y divide-foreground/40 rounded-none border-b border-foreground/40",
          className
        )}
        {...props}
      />
    </CatalogueContext.Provider>
  )
}

function ItemCard({
  className,
  orientation,
  interactive = false,
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Defaults to "vertical" in a grid or standalone, "horizontal" in a list. */
  orientation?: "vertical" | "horizontal"
  /** Hover plate offset and blue focus outline for interactive slips. */
  interactive?: boolean
}) {
  const layout = React.useContext(CatalogueContext)
  const dir = orientation ?? (layout === "list" ? "horizontal" : "vertical")
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        role: layout ? "listitem" : undefined,
        className: cn(
          "group/item-card relative flex min-w-0 rounded-none text-[14px] leading-[1.5] text-card-foreground outline-none",
          dir === "vertical" ? "flex-col gap-[12px] p-[18px]" : "flex-row items-center gap-[12px] px-[18px] py-[12px]",
          layout === "list" ? "bg-card" : "dr-sheet border-b border-foreground/40",
          interactive &&
            "cursor-pointer transition-[box-shadow,background-color] duration-(--dr-quick) ease-dr focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
          interactive && (layout === "list" ? "hover:bg-surface-2" : "hover:shadow-[2px_2px_0_0_var(--dr-ink-blue)]"),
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
        "grid shrink-0 place-items-center overflow-hidden rounded-none border-2 border-(--dr-rule) bg-surface-2 text-foreground",
        variant === "icon" && "size-(--dr-ctl-h) [&_svg:not([class*='size-'])]:size-[16px]",
        variant === "image" &&
          "group-data-[orientation=horizontal]/item-card:size-[46px] group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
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
      className={cn("dr-display truncate text-[22px] group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[32px]", className)}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[14px] leading-[1.5] text-muted-foreground", className)} {...props} />
}

/** Mono folio facts row (versions, stock weight, timestamps). */
function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("dr-folio flex flex-wrap items-center gap-x-[12px] gap-y-[4px] pt-[6px] text-muted-foreground tabular-nums [&_svg:not([class*='size-'])]:size-[12px]", className)}
      {...props}
    />
  )
}

/** Top-right in vertical slips, trailing in horizontal rows. */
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
