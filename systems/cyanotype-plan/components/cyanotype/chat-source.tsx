"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Cyanotype Plan
 * Blueprint reference tags: chip = 26px .hb-pill with circular domain mark and mono index; inline = 18px
 * square-4px coordinate callout. Hovering opens an 8px .hb-overlay artboard preview card with 0.5px header rule.
 *   <ChatSources label="Sources"><ChatSource index={1} href="https://example.com" title="Spec" /></ChatSources>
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
        "grid shrink-0 place-items-center overflow-hidden border border-(--hb-hair) bg-(--hb-well) font-hb-mono font-semibold text-(--hb-brand-text)",
        size === "sm" ? "size-[18px] rounded-full text-[10px]" : "size-[22px] rounded-(--hb-r-ctl) text-[11px]"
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
          "hb-press outline-none transition-[background-color,border-color,color] duration-(--hb-quick) ease-(--hb-ease) focus-visible:outline-[1.5px] focus-visible:outline-primary",
          variant === "chip" &&
            "hb-pill max-w-[208px] min-w-0 shrink-0 gap-(--hb-gap-tight) border-(--hb-rule) bg-card pe-(--hb-pad-btn) ps-[5px] font-hb-sans text-[12px] text-foreground hover:border-primary hover:bg-(--hb-select) data-popup-open:hb-selected",
          variant === "inline" &&
            "hb-key-chip mx-[2px] h-[18px] min-w-[18px] border border-(--hb-rule) bg-(--hb-well) px-[4px] align-[1px] text-[10px] leading-none text-(--hb-brand-text) no-underline hover:border-primary hover:bg-(--hb-select) hover:text-(--hb-select-ink) data-popup-open:hb-selected",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && <span className="hb-coord text-(--hb-ink-dim)">[{index}]</span>}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="hb-overlay hb-node grid w-[304px] origin-(--transform-origin) gap-(--hb-gap-item) border-t-2 border-t-primary p-(--hb-pad-zone) font-hb-sans transition-[opacity,scale] duration-(--hb-quick) ease-(--hb-ease) outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="hb-rule hb-coord flex min-w-0 items-center gap-(--hb-gap-item) pb-(--hb-gap-item) text-(--hb-ink-dim)">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span>REF #{index}</span>}
            </span>
            <span className="hb-display line-clamp-2 text-[14px] leading-[20px]">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-[12px] leading-[18px] text-muted-foreground">{snippet}</span>}
            <span className="hb-coord truncate text-(--hb-ink-dim)">{href.replace(/^https?:\/\//, "")}</span>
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
      {label != null && <span className="hb-coord mr-[4px] text-(--hb-ink-dim)">{label}</span>}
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
          className="inline-flex h-(--hb-h-pill) cursor-pointer items-center rounded-(--hb-r-pill) border border-dashed border-(--hb-dash) px-[12px] font-hb-mono text-[11px] font-semibold text-muted-foreground outline-none transition-colors hover:border-solid hover:border-primary hover:bg-(--hb-select) hover:text-(--hb-select-ink) focus-visible:outline-[1.5px] focus-visible:outline-primary"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
