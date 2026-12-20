/**
 * Card · Linen Echo
 * 16px workbench surface framed by a 3-layer 6% optical ring shadow (.le-ring-card), plus a 24px
 * editorial showcase banner tone (.le-banner-card) and #FAFAFA rail-tinted flat panel option.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  tone = "ring",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  tone?: "ring" | "banner" | "rail" | "plain"
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-tone={tone}
      className={cn(
        "group/card flex flex-col font-le-sans text-card-foreground transition-[box-shadow,background-color] duration-[100ms] ease-(--le-ease)",
        size === "sm" ? "gap-[10px] rounded-[12px] p-[14px]" : "gap-[14px] rounded-[16px] p-[18px]",
        tone === "ring" && "le-ring-card",
        tone === "banner" && "le-banner-card rounded-[24px] p-[22px]",
        tone === "rail" && "border border-(--le-hair) bg-(--le-rail)",
        tone === "plain" && "border border-(--le-edge) bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-[4px] has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-le-display text-[17px] leading-[23px] font-medium tracking-[-0.045px] text-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "font-le-sans text-[13px] leading-[18px] font-normal text-(--le-muted)",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("font-le-sans text-[14px] leading-[20px] text-foreground", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center justify-between gap-[10px] border-t border-(--le-hair) pt-[12px]",
        className
      )}
      {...props}
    />
  )
}

function Panel({
  className,
  dots: _dots,
  ...props
}: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      className={cn("le-banner-card p-[24px]", className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  Panel,
}
