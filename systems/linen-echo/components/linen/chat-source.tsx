"use client"

/**
 * ChatSource · Linen Echo
 * 28px 8px-radius hairline-outlined archive citation chips with Fragment Mono reference indices
 * and a 16px 6-layer floating source preview card (.le-float-6).
 */

import * as React from "react"
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { ArrowUpRightIcon, GlobeIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function domainOf(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "")
  } catch {
    return href
  }
}

function SourceMark({
  domain,
  favicon,
  size = "sm",
}: {
  domain: string
  favicon?: string
  size?: "sm" | "md"
}) {
  if (favicon) {
    return (
      <img
        src={favicon}
        alt={domain}
        className={cn("shrink-0 rounded-[4px] object-cover", size === "md" ? "size-[18px]" : "size-[14px]")}
      />
    )
  }
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[5px] bg-(--le-wash) text-(--le-muted)",
        size === "md" ? "size-[20px]" : "size-[16px]"
      )}
    >
      <GlobeIcon className="size-[10px]" />
    </span>
  )
}

function ChatSource({
  className,
  href,
  title,
  snippet,
  index,
  domain: domainProp,
  favicon,
  variant = "chip",
}: {
  className?: string
  href: string
  title: React.ReactNode
  snippet?: React.ReactNode
  index?: number
  domain?: string
  favicon?: string
  variant?: "chip" | "inline"
}) {
  const domain = domainProp ?? domainOf(href)

  return (
    <PreviewCardPrimitive.Root>
      <PreviewCardPrimitive.Trigger
        render={
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            data-slot="chat-source"
            className={cn(
              "le-focus le-press",
              variant === "inline" ? "le-source-inline" : "le-source-chip",
              className
            )}
          />
        }
      >
        {index !== undefined && (
          <span className="le-figure font-le-mono text-[10.5px] text-(--le-muted)">{index}</span>
        )}
        {variant === "chip" && <SourceMark domain={domain} favicon={favicon} />}
        <span className="max-w-[160px] truncate">{variant === "inline" ? domain : title}</span>
      </PreviewCardPrimitive.Trigger>
      <PreviewCardPrimitive.Portal>
        <PreviewCardPrimitive.Positioner side="top" sideOffset={6} className="z-50">
          <PreviewCardPrimitive.Popup className="le-hover-sheet flex w-[280px] flex-col gap-[6px]">
            <div className="flex items-center justify-between gap-[8px]">
              <span className="flex items-center gap-[6px] text-[12px] text-(--le-muted)">
                <SourceMark domain={domain} favicon={favicon} size="md" />
                <span className="truncate">{domain}</span>
              </span>
              <ArrowUpRightIcon className="size-[13px] text-(--le-muted)" />
            </div>
            <div className="text-[13px] leading-[18px] font-medium text-foreground">{title}</div>
            {snippet && (
              <p className="line-clamp-3 text-[12px] leading-[17px] text-(--le-muted)">
                {snippet}
              </p>
            )}
          </PreviewCardPrimitive.Popup>
        </PreviewCardPrimitive.Positioner>
      </PreviewCardPrimitive.Portal>
    </PreviewCardPrimitive.Root>
  )
}

function ChatSources({
  className,
  label = "References",
  max,
  children,
  ...props
}: React.ComponentProps<"div"> & { label?: React.ReactNode; max?: number }) {
  const list = React.Children.toArray(children)
  const visible = max ? list.slice(0, max) : list
  const extra = max && list.length > max ? list.length - max : 0

  return (
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-[6px]", className)} {...props}>
      {label && (
        <span className="text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)">
          {label}
        </span>
      )}
      {visible}
      {extra > 0 && (
        <span className="le-figure rounded-[6px] bg-(--le-wash) px-[7px] py-[2px] font-le-mono text-[11px] text-(--le-muted)">
          +{extra}
        </span>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
