"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Helios HUD
 * Telemetry asset tile: 1.5px bracketed frame (.hh-brackets) with 20px Relic tile padding (--hh-pad-tile) in grid mode,
 * or hairline-divided 34px+ rows inside a shared bracketed frame in list mode.
 * Pairs a framed square icon chip (.hh-icon-chip), Chakra Petch uppercase title, and mono // metadata footer.
 * Usage: <ItemCardGroup><ItemCard interactive><ItemCardMedia>…</ItemCardMedia><ItemCardContent><ItemCardTitle>NODE-01</ItemCardTitle></ItemCardContent></ItemCard></ItemCardGroup>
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
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--item-min)),1fr))] gap-(--hh-gap-btn)"
            : "hh-brackets grid divide-y divide-border overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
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
          "group/item-card relative flex min-w-0 rounded-none font-hh-sans text-hh-body text-card-foreground outline-none",
          dir === "vertical"
            ? "flex-col gap-(--hh-gap-chip) p-(--hh-pad-tile)"
            : "flex-row items-center gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-gap-chip)",
          layout === "list"
            ? "bg-card"
            : "hh-brackets border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
          interactive &&
            "cursor-pointer transition-[border-color,background-color,box-shadow] duration-(--hh-quick) ease-hh focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary",
          interactive &&
            (layout === "list"
              ? "hover:bg-surface-2 hover:shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)]"
              : "hover:border-primary hover:bg-surface-2/40"),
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
        "grid shrink-0 place-items-center overflow-hidden rounded-none",
        variant === "icon" && "hh-icon-chip size-(--hh-ctl) [&_svg:not([class*='size-'])]:size-4",
        variant === "image" &&
          "border-(length:--hh-hair) border-border bg-surface-2 group-data-[orientation=horizontal]/item-card:size-[48px] group-data-[orientation=vertical]/item-card:aspect-[16/9] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ItemCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-card-content" className={cn("grid min-w-0 flex-1 gap-(--hh-gap-led)", className)} {...props} />
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn(
        "truncate font-hh-display text-hh-read font-bold tracking-[0.04em] uppercase text-foreground group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[36px]",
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
      className={cn("line-clamp-2 font-hh-sans text-hh-body text-muted-foreground", className)}
      {...props}
    />
  )
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn(
        "flex flex-wrap items-center gap-x-(--hh-gap-chip) gap-y-(--hh-gap-led) border-t-(length:--hh-hair) border-border pt-(--hh-gap-led) font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-faint tabular-nums [&_svg:not([class*='size-'])]:size-3",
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
        "flex shrink-0 items-center gap-(--hh-gap-led) group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-(--hh-pad-chip) group-data-[orientation=vertical]/item-card:right-(--hh-pad-chip)",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
