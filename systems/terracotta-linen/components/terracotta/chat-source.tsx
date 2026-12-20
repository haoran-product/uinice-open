"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Terracotta Linen
 * Source citations shaped as 6px-squircle 0.5px-hairline chips (matching warm-linen tag geometry) or 4px inline
 * monospace citation indices. Hovering or focusing opens a 12px-radius 0.5px-hairline floating preview card.
 *   <ChatSources label="Sources">
 *     <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
 *   </ChatSources>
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
        "grid shrink-0 place-items-center overflow-hidden border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) font-tl-mono font-medium text-(--tl-ink-2)",
        size === "sm" ? "size-[18px] rounded-[4px] text-(length:--tl-text-2xs)" : "size-[22px] rounded-[6px] text-(length:--tl-text-2xs)"
      )}
    >
      {favicon && !failed ? (
        <img src={favicon} alt="" className="size-[12px]" onError={() => setFailed(true)} />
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
  /** Citation number, in tabular figures. */
  index?: number
  /** Defaults to the URL's host without "www.". */
  domain?: string
  /** Icon URL. Falls back to the domain's first letter. */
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
          "tl-focus outline-none",
          variant === "chip" &&
            "inline-flex h-[26px] max-w-[196px] min-w-0 shrink-0 items-center gap-(--tl-gap-xs) rounded-[6px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card pr-[8px] pl-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) text-foreground transition-colors duration-(--tl-quick) hover:bg-(--tl-linen) data-popup-open:bg-(--tl-linen)",
          variant === "inline" &&
            "mx-[2px] inline-grid h-[18px] min-w-[18px] place-items-center rounded-[4px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) px-[4px] align-[1px] font-tl-mono text-(length:--tl-text-2xs) leading-none font-medium text-(--tl-ink-2) tabular-nums no-underline transition-colors duration-(--tl-quick) hover:border-(--tl-wash-line) hover:bg-(--tl-wash) hover:text-(--tl-wash-ink) data-popup-open:border-(--tl-wash-line) data-popup-open:bg-(--tl-wash) data-popup-open:text-(--tl-wash-ink)",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && <span className="font-tl-mono text-(length:--tl-text-2xs) text-(--tl-ink-3) tabular-nums">{index}</span>}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={6} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="grid w-[288px] origin-(--transform-origin) gap-(--tl-gap-xs) rounded-[12px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover p-[14px] text-popover-foreground shadow-tl-float transition-[opacity,scale] duration-(--tl-quick) ease-(--tl-ease) outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-[8px] text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span className="font-tl-mono text-(length:--tl-text-2xs) text-(--tl-ink-3) tabular-nums">{index}</span>}
            </span>
            <span className="line-clamp-2 text-(length:--tl-text-body) leading-(--tl-leading) font-semibold text-foreground">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-2)">{snippet}</span>}
            <span className="truncate font-tl-mono text-(length:--tl-text-2xs) text-(--tl-ink-3)">{href.replace(/^https?:\/\//, "")}</span>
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
  /** Small muted heading before the chips, e.g. "Sources". */
  label?: React.ReactNode
  /** Chips shown before "+N more". */
  max?: number
}) {
  const [expanded, setExpanded] = React.useState(false)
  const items = React.Children.toArray(children)
  const hidden = Math.max(0, items.length - max)
  const shown = expanded ? items : items.slice(0, max)
  const listId = React.useId()

  return (
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-(--tl-gap-xs)", className)} {...props}>
      {label != null && <span className="mr-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-3)">{label}</span>}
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
          className="tl-focus inline-flex h-[26px] cursor-pointer items-center rounded-[6px] border-(length:--tl-hair-w) border-(--tl-hair) px-(--tl-px-sm) text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-2) outline-none transition-colors duration-(--tl-quick) hover:bg-(--tl-linen) hover:text-foreground"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
