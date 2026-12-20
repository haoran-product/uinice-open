"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Carbon Edge
 * Citations in Carbon Edge grammar: `chip` uses Carbon's 24px pill Tag shape (`.ce-tag`, one of the few rounded-full forms in Carbon)
 * with a crisp domain monogram and tabular index; `inline` renders a sharp 0px monospace `[n]` badge (`ce-meta`) in running text.
 * Hover or focus opens a 288px `.ce-float` card (`shadow-ce-float`, crowned with a 2px IBM Blue top border). ChatSources folds overflow past `max`.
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
        "grid shrink-0 place-items-center overflow-hidden border border-(--ce-rule) bg-(--ce-layer-02) font-semibold text-foreground",
        size === "sm" ? "size-4 rounded-full text-[10px]" : "size-5 rounded-none text-[11px]"
      )}
    >
      {favicon && !failed ? (
        <img src={favicon} alt="" className="size-3" onError={() => setFailed(true)} />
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
          "ce-focus transition-colors duration-100 ease-ce",
          variant === "chip" &&
            "ce-tag inline-flex h-6 max-w-52 min-w-0 shrink-0 items-center gap-1.5 rounded-full border border-(--ce-rule) bg-(--ce-layer-01) pr-2.5 pl-1 text-[12px] leading-[16px] tracking-[0.32px] text-foreground hover:bg-(--ce-layer-hover) data-popup-open:bg-(--ce-layer-selected)",
          variant === "inline" &&
            "ce-meta mx-0.5 inline-grid h-4 min-w-4 place-items-center rounded-none border border-(--ce-rule) bg-(--ce-layer-01) px-1 align-[1px] text-[11px] leading-none font-semibold text-(--ce-brand) no-underline hover:bg-(--ce-brand-tint) data-popup-open:bg-(--ce-brand-tint)",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && <span className="ce-meta text-muted-foreground">{index}</span>}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={6} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="ce-float grid w-72 origin-(--transform-origin) gap-2 rounded-none border-t-2 border-t-(--ce-brand) p-4 text-popover-foreground transition-[opacity,scale] duration-150 ease-ce outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-2 text-[12px] leading-[16px] tracking-[0.32px] text-muted-foreground">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span className="ce-meta text-muted-foreground">#{index}</span>}
            </span>
            <span className="line-clamp-2 text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-foreground">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-[12px] leading-[16px] tracking-[0.32px] text-muted-foreground">{snippet}</span>}
            <span className="ce-meta truncate text-muted-foreground">{href.replace(/^https?:\/\//, "")}</span>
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
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-1.5", className)} {...props}>
      {label != null && <span className="ce-label mr-1 font-semibold text-muted-foreground">{label}</span>}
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
          className="ce-focus inline-flex h-6 cursor-pointer items-center rounded-full border border-(--ce-rule) bg-transparent px-2.5 text-[12px] leading-[16px] font-semibold tracking-[0.32px] text-muted-foreground transition-colors duration-100 ease-ce hover:bg-(--ce-layer-hover) hover:text-foreground"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
