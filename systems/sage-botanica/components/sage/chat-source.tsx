"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Sage Botanica
 * Botanical citation chips (28px 12px-radius sage-wash chips or 18px inline squircle badges) that reveal a floating
 * leaf-cut .sb-canopy preview card with source domain, title, snippet, and URL.
 */
function domainOf(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "")
  } catch {
    return href
  }
}

function SourceMark({ domain, favicon, size = "sm" }: { domain: string; favicon?: string; size?: "sm" | "md" }) {
  const [failed, setFailed] = React.useState(false)
  return (
    <span
      aria-hidden
      data-slot="chat-source-mark"
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden bg-card font-sb-display font-semibold text-(--sb-brand-text)",
        size === "sm" ? "size-[20px] rounded-[7px] text-[11px]" : "size-[24px] rounded-[8px] bg-(--sb-leaf) text-[12px]"
      )}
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
            "inline-flex h-[30px] max-w-[208px] min-w-0 shrink-0 items-center gap-[6px] rounded-[12px] bg-(--sb-leaf) pr-[10px] pl-[5px] text-[12px] font-medium text-(--sb-leaf-ink) transition-colors hover:bg-(--sb-scoop) data-popup-open:bg-(--sb-scoop)",
          variant === "inline" &&
            "mx-[2px] inline-grid h-[18px] min-w-[18px] place-items-center rounded-[6px] bg-(--sb-leaf) px-[5px] align-[1px] font-sb-display text-[11px] leading-none font-semibold text-(--sb-brand-text) tabular-nums no-underline transition-colors hover:bg-primary hover:text-primary-foreground data-popup-open:bg-primary data-popup-open:text-primary-foreground",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && <span className="font-sb-display text-[11px] font-semibold text-(--sb-brand-text) tabular-nums">{index}</span>}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="sb-canopy grid w-[296px] origin-(--transform-origin) gap-[8px] p-[16px] transition-[opacity,scale] duration-[180ms] ease-(--sb-ease) outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-[8px] text-[12px] text-(--sb-mist)">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate font-medium">{domain}</span>
              {index != null && <span className="sb-pill tabular-nums">{index}</span>}
            </span>
            <span className="line-clamp-2 font-sb-display text-[15px] leading-[21px] font-semibold">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-[12px] leading-[18px] text-(--sb-mist)">{snippet}</span>}
            <span className="truncate font-sb-mono text-[11px] text-(--sb-mist)">{href.replace(/^https?:\/\//, "")}</span>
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
      {label != null && <span className="sb-spec-label mr-[4px]">{label}</span>}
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
          className="inline-flex h-[30px] cursor-pointer items-center rounded-[12px] bg-(--sb-dew) px-[10px] text-[12px] font-semibold text-(--sb-brand-text) transition-colors outline-none hover:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-ring"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
