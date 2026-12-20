/**
 * ItemCard · Linen Echo
 * 16px optical-ring media/tool card (.le-ring-card) featuring the signature 40x40px 12px-radius
 * icon tile (.le-tile-40) for icon mode and 10px nested concentric media thumbnails.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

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
    <div
      data-slot="item-card-group"
      data-layout={layout}
      style={
        layout === "grid"
          ? { gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, ...style }
          : style
      }
      className={cn(
        layout === "grid" ? "grid gap-[14px]" : "flex flex-col gap-[8px]",
        className
      )}
      {...props}
    />
  )
}

function ItemCard({
  className,
  orientation = "vertical",
  interactive = false,
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  orientation?: "vertical" | "horizontal"
  interactive?: boolean
}) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "le-item-card le-focus group/item",
          orientation === "horizontal" ? "flex-row items-center gap-[12px]" : "flex-col gap-[10px]",
          interactive && "le-press",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "item-card", orientation, interactive },
  })
}

function ItemCardMedia({
  className,
  aspect = "video",
  variant = "image",
  ...props
}: React.ComponentProps<"div"> & {
  aspect?: "video" | "square" | "portrait" | "auto"
  variant?: "image" | "icon"
}) {
  return (
    <div
      data-slot="item-card-media"
      data-variant={variant}
      className={cn(
        variant === "icon"
          ? "le-tile-40 shrink-0 [&_svg]:size-[18px]"
          : cn(
              "le-item-media",
              aspect === "video" && "aspect-video",
              aspect === "square" && "aspect-square",
              aspect === "portrait" && "aspect-[4/5]"
            ),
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
      className={cn("flex min-w-0 flex-1 flex-col gap-[3px] px-[2px]", className)}
      {...props}
    />
  )
}

function ItemCardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-title"
      className={cn("truncate text-[14px] leading-[20px] font-medium text-foreground", className)}
      {...props}
    />
  )
}

function ItemCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-card-description"
      className={cn("line-clamp-2 text-[13px] leading-[18px] text-(--le-muted)", className)}
      {...props}
    />
  )
}

function ItemCardMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-card-meta"
      className={cn(
        "le-figure mt-[2px] flex items-center gap-[8px] font-le-mono text-[12px] leading-[16px] tracking-[0.03px] text-(--le-faint)",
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
      className={cn("flex shrink-0 items-center gap-[6px]", className)}
      {...props}
    />
  )
}

export {
  ItemCardGroup,
  ItemCard,
  ItemCardMedia,
  ItemCardContent,
  ItemCardTitle,
  ItemCardDescription,
  ItemCardMeta,
  ItemCardAction,
}
