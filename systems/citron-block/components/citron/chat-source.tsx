"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Citron Block
 * Neo-brutal citation blocks: chip = 30px 5px-radius bordered block (`cb-frame`) with a 2px offset
 * shadow, square monogram tile, domain, and mono index; inline = 18×18px square citron-yellow
 * citation tag; hover/focus opens a `cb-overlay` preview popover with 4px solid black shadow.
 *   <ChatSources label="Sources">
 *     <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
 *   </ChatSources>
 *   …within 7 days<ChatSource variant="inline" index={1} href="…" title="Refunds" />.
 */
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
  const [failed, setFailed] = React.useState(false)
  return (
    <span
      aria-hidden
      data-slot="chat-source-mark"
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden border-2 border-border bg-primary font-cb-mono font-bold text-primary-foreground",
        size === "sm" ? "size-[20px] rounded-[3px] text-[10px]" : "size-[24px] rounded-[3px] text-[11px]"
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
          "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          variant === "chip" &&
            "cb-frame inline-flex h-[30px] max-w-[204px] min-w-0 shrink-0 items-center gap-[6px] bg-card pr-[10px] pl-[5px] text-[12px] font-bold text-ink shadow-cb-tight transition-colors hover:bg-citron-tint data-popup-open:bg-primary data-popup-open:text-primary-foreground",
          variant === "inline" &&
            "mx-[2px] inline-grid h-[18px] min-w-[18px] place-items-center rounded-[3px] border-2 border-border bg-primary px-[3px] align-[1px] font-cb-mono text-[10px] leading-none font-bold text-primary-foreground tabular-nums no-underline transition-colors hover:bg-ink hover:text-paper data-popup-open:bg-ink data-popup-open:text-paper",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && (
              <span className="font-cb-mono text-[11px] font-bold text-ink-dim tabular-nums">
                #{index}
              </span>
            )}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="cb-overlay grid w-[288px] origin-(--transform-origin) gap-[8px] p-[14px] text-popover-foreground transition-[opacity,scale] duration-120 ease-cb outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-[8px] font-cb-mono text-[11px] font-bold text-ink-dim">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span className="tabular-nums">#{index}</span>}
            </span>
            <span className="line-clamp-2 text-[14px] leading-[20px] font-bold text-ink">
              {title}
            </span>
            {snippet != null && (
              <span className="line-clamp-3 text-[12px] leading-[18px] text-ink-dim">
                {snippet}
              </span>
            )}
            <span className="truncate font-cb-mono text-[11px] text-ink-quiet">
              {href.replace(/^https?:\/\//, "")}
            </span>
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
    <div
      data-slot="chat-sources"
      className={cn("flex flex-wrap items-center gap-[8px]", className)}
      {...props}
    >
      {label != null && <span className="cb-kicker mr-[2px] text-ink-dim">{label}</span>}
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
          className="cb-frame inline-flex h-[30px] cursor-pointer items-center bg-paper-alt px-[10px] font-cb-mono text-[11px] font-bold text-ink transition-colors outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
