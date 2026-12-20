"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Riso Press
 * Citations set as footnotes. chip = a 1.5px line tag (30px) with a drum-2 index figure, a ringed letter mark and
 * the domain in 10px mono; inline = a raised drum-1 mono footnote figure in the text. Hover / focus prints a
 * slip (2px ink frame, drum-2 plate 3px off register): ink stat band with the domain, title, snippet, URL folio.
 * ChatSources leads with a 9px mono label and folds everything past `max` into a "+3 more" line tag.
 *   <ChatSources label="Sources">
 *     <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
 *     …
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

function SourceMark({ domain, favicon, size = "sm" }: { domain: string; favicon?: string; size?: "sm" | "md" }) {
  const [failed, setFailed] = React.useState(false)
  return (
    <span
      aria-hidden
      data-slot="chat-source-mark"
      className={cn(
        "grid flex-none place-items-center overflow-hidden rounded-full font-dr-mono font-bold",
        size === "sm" ? "size-[18px] border-[1.5px] border-current text-[9px]" : "size-[23px] bg-background text-[10px] text-foreground"
      )}
    >
      {favicon && !failed ? (
        <img src={favicon} alt="" className="size-[12px] grayscale" onError={() => setFailed(true)} />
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
          "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
          variant === "chip" &&
            "dr-tag h-(--dr-ctl-h-sm) max-w-[200px] min-w-0 flex-none pr-[12px] pl-[6px] text-[10px] text-foreground hover:text-primary data-popup-open:bg-foreground data-popup-open:text-background",
          variant === "inline" &&
            "dr-num relative -top-[0.5em] mx-[2px] text-[10px] leading-none font-bold text-(--dr-brand-text) no-underline hover:underline hover:decoration-2 data-popup-open:bg-primary data-popup-open:text-primary-foreground",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            {index != null && <span className="dr-num text-[11px] text-(--dr-ink-blue)">{index}</span>}
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="dr-overlay grid w-[300px] gap-[8px] pb-[12px] outline-none transition-opacity duration-(--dr-quick) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="dr-stat-band dr-label min-w-0">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span className="dr-num text-[11px]">{index}</span>}
            </span>
            <span className="line-clamp-2 px-[12px] font-dr-sans text-[14px] leading-[1.3] font-semibold">{title}</span>
            {snippet != null && <span className="line-clamp-3 px-[12px] text-[14px] leading-[1.5] text-muted-foreground">{snippet}</span>}
            <span className="dr-folio truncate border-t border-foreground/40 mx-[12px] pt-[6px]">{href.replace(/^https?:\/\//, "")}</span>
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
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-[6px] border-t border-foreground/40 pt-[8px]", className)} {...props}>
      {label != null && <span className="dr-label mr-[6px] text-muted-foreground">{label}</span>}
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
          className="dr-tag h-(--dr-ctl-h-sm) cursor-pointer border-dashed bg-transparent px-[12px] text-[10px] text-muted-foreground outline-none hover:border-solid hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
