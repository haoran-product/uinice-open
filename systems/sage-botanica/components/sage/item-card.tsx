"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

/**
 * ItemCard · Sage Botanica
 * Direct Sage Botanica product card anatomy: 14px tonal sage-wash container (--sb-leaf) with zero border and zero shadow,
 * 45px 15px-radius misty-white squircle icon media (.sb-squircle), Outfit 15px semibold title, and in horizontal list rows
 * a parabolic right-edge scoop bay (rounded-l-[82px]) in deeper sage (--sb-scoop) holding the trailing action.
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
        style={layout === "grid" ? ({ "--sb-item-min": `${min}px`, ...style } as React.CSSProperties) : style}
        className={cn(
          layout === "grid"
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--sb-item-min)),1fr))] gap-[16px]"
            : "grid gap-[14px]",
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
          "group/item-card relative flex min-w-0 overflow-hidden rounded-[14px] bg-(--sb-leaf) text-[14px] text-(--sb-leaf-ink) outline-none",
          dir === "vertical" ? "flex-col gap-[12px] rounded-bl-[28px] p-[18px]" : "min-h-[92px] flex-row items-center gap-[14px] pl-[16px]",
          interactive &&
            "sb-press cursor-pointer transition-colors duration-[180ms] ease-(--sb-ease) hover:bg-(--sb-leaf-hover) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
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
        "grid shrink-0 place-items-center overflow-hidden bg-card text-(--sb-brand-text)",
        variant === "icon" && "size-[45px] rounded-[15px] [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[20px]",
        variant === "image" &&
          "rounded-[14px] group-data-[orientation=horizontal]/item-card:size-[60px] group-data-[orientation=vertical]/item-card:aspect-[16/10] group-data-[orientation=vertical]/item-card:w-full [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ItemCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-content"
      className={cn(
        "grid min-w-0 flex-1 gap-[4px] group-data-[orientation=horizontal]/item-card:py-[14px] group-data-[orientation=horizontal]/item-card:pr-[12px]",
        className
      )}
      {...props}
    />
  )
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn(
        "truncate font-sb-display text-[15px] leading-[21px] font-semibold tracking-[-0.01em] group-has-data-[slot=item-card-action]/item-card:group-data-[orientation=vertical]/item-card:pr-[38px]",
        className
      )}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-card-description" className={cn("line-clamp-2 text-[12px] leading-[18px] text-(--sb-mist)", className)} {...props} />
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn("flex flex-wrap items-center gap-x-[12px] gap-y-[4px] pt-[4px] font-sb-display text-[15px] font-medium text-foreground tabular-nums [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[13px]", className)}
      {...props}
    />
  )
}

function ItemCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-action"
      className={cn(
        "flex shrink-0 items-center justify-center gap-[6px]",
        "group-data-[orientation=vertical]/item-card:absolute group-data-[orientation=vertical]/item-card:top-[14px] group-data-[orientation=vertical]/item-card:right-[14px]",
        "group-data-[orientation=horizontal]/item-card:min-w-[73px] group-data-[orientation=horizontal]/item-card:self-stretch group-data-[orientation=horizontal]/item-card:rounded-l-[82px] group-data-[orientation=horizontal]/item-card:bg-(--sb-scoop) group-data-[orientation=horizontal]/item-card:pr-[16px] group-data-[orientation=horizontal]/item-card:pl-[26px]",
        className
      )}
      {...props}
    />
  )
}

export { ItemCard, ItemCardGroup, ItemCardMedia, ItemCardContent, ItemCardTitle, ItemCardDescription, ItemCardMeta, ItemCardAction }
