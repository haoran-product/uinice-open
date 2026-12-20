"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Cerulean Air
 * Measured directly from Cerulean Air's Sources · 4 citation tiles: 22px solid ocean-ink numbered circle (.ca-index-dot),
 * 11px DM Mono source identifier inside a 32px sunken sky-mist pill, opening a 24px .ca-float preview card.
 */
function domainOf(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "")
  } catch {
    return href
  }
}

function SourceMark({ domain, favicon, index }: { domain: string; favicon?: string; index?: number }) {
  const [failed, setFailed] = React.useState(false)
  if (index != null) {
    return (
      <span aria-hidden data-slot="chat-source-mark" className="ca-index-dot">
        {index}
      </span>
    )
  }
  return (
    <span
      aria-hidden
      data-slot="chat-source-mark"
      className="grid size-[22px] shrink-0 place-items-center overflow-hidden rounded-full bg-foreground font-ca-display text-[11px] text-background"
    >
      {favicon && !failed ? (
        <img src={favicon} alt="" className="size-[13px]" onError={() => setFailed(true)} />
      ) : (
        domain.charAt(0).toUpperCase()
      )}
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
  ...props
}: Omit<React.ComponentProps<"a">, "title" | "href"> & {
  href: string
  title: React.ReactNode
  snippet?: React.ReactNode
  index?: number
  domain?: string
  favicon?: string
  variant?: "chip" | "inline"
}) {
  const domain = domainProp ?? domainOf(href)
  const label = [index != null && `Source ${index}`, domain].filter(Boolean).join(": ")

  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        data-slot="chat-source"
        data-variant={variant}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        delay={250}
        closeDelay={120}
        aria-label={variant === "inline" ? label : undefined}
        className={cn(
          "outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          variant === "chip" &&
            "inline-flex h-[32px] max-w-[220px] min-w-0 shrink-0 items-center gap-[8px] rounded-[14px] bg-(--ca-sunken) pr-[12px] pl-[5px] font-ca-mono text-[11px] text-foreground transition-colors duration-150 ease-ca hover:bg-(--ca-tint) hover:text-(--ca-tint-ink) data-popup-open:bg-(--ca-tint)",
          variant === "inline" &&
            "mx-[2px] inline-grid size-[18px] place-items-center rounded-full bg-foreground align-[1px] font-ca-display text-[11px] leading-none text-background no-underline tabular-nums transition-opacity hover:opacity-85",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} index={index} />
            <span className="min-w-0 truncate">{domain}</span>
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="ca-float grid w-[300px] origin-(--transform-origin) gap-[8px] p-[18px] transition-[opacity,scale] duration-200 ease-ca outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-[8px] font-ca-mono text-[11px] text-muted-foreground">
              <SourceMark domain={domain} favicon={favicon} index={index} />
              <span className="min-w-0 flex-1 truncate text-foreground">{domain}</span>
            </span>
            <span className="line-clamp-2 font-ca-display text-[15px] leading-[1.35] font-medium text-foreground">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-[12px] leading-[1.45] text-muted-foreground">{snippet}</span>}
            <span className="truncate font-ca-mono text-[11px] text-(--ca-muted-2)">{href.replace(/^https?:\/\//, "")}</span>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  )
}

function ChatSources({
  className,
  label,
  max = 3,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label?: React.ReactNode
  max?: number
}) {
  const [expanded, setExpanded] = React.useState(false)
  const items = React.Children.toArray(children)
  const hidden = Math.max(0, items.length - max)
  const shown = expanded ? items : items.slice(0, max)
  const listId = React.useId()

  return (
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-[8px]", className)} {...props}>
      {label != null && <span className="mr-[2px] text-[12px] font-normal text-muted-foreground">{label}</span>}
      <span id={listId} role="list" className="contents">
        {shown.map((child, i) => (
          <span key={i} role="listitem" className="contents">
            {child}
          </span>
        ))}
      </span>
      {hidden > 0 && (
        <button
          type="button"
          data-slot="chat-sources-more"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex h-[32px] cursor-pointer items-center rounded-full bg-(--ca-sunken) px-[12px] text-[12px] font-normal text-muted-foreground outline-none transition-colors hover:bg-(--ca-tint) hover:text-(--ca-tint-ink) focus-visible:outline-[1.5px] focus-visible:outline-ring"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
