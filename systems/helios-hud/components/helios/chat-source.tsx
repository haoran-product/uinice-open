"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Helios HUD
 * Intel citation chips and inline bracketed references.
 * chip = 26px (--hh-ctl-sm) 1px framed tile with square domain emblem and cyan `[01]` index.
 * inline = compact mono bracketed marker; hover/focus opens an unclipped --popover bracketed intel preview (shadow-hh-overlay).
 * Usage: <ChatSources label="CITED SOURCES"><ChatSource index={1} href="https://…" title="Spec" snippet="…" /></ChatSources>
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
        "grid shrink-0 place-items-center overflow-hidden rounded-none border-(length:--hh-hair) border-border bg-surface-2 font-hh-mono font-bold text-(--hh-brand-text)",
        size === "sm" ? "size-[18px] text-hh-micro" : "size-(--hh-ctl-xs) text-hh-meta"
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
          "outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary",
          variant === "chip" &&
            "inline-flex h-(--hh-ctl-sm) max-w-[220px] min-w-0 shrink-0 items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-hair) border-(--hh-sheet-line) bg-card px-(--hh-gap-led) font-hh-mono text-hh-meta tracking-[0.04em] uppercase text-foreground transition-colors duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft data-popup-open:border-primary data-popup-open:bg-soft",
          variant === "inline" &&
            "mx-0.5 inline-grid h-[18px] min-w-[18px] place-items-center rounded-none border-(length:--hh-hair) border-border bg-surface-2 px-1 align-[1px] font-hh-mono text-hh-micro leading-none font-bold text-cyan no-underline tabular-nums transition-colors duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft hover:text-(--hh-brand-text) data-popup-open:border-primary data-popup-open:bg-soft",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate">{domain}</span>
            {index != null && (
              <span className="font-hh-mono text-hh-micro font-bold text-cyan tabular-nums">
                [{String(index).padStart(2, "0")}]
              </span>
            )}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={6} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="hh-brackets grid w-[296px] origin-(--transform-origin) gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-pad-chip) text-popover-foreground shadow-hh-overlay transition-[opacity,scale] duration-(--hh-quick) ease-hh outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && (
                <span className="font-bold text-cyan tabular-nums">[{String(index).padStart(2, "0")}]</span>
              )}
            </span>
            <span className="line-clamp-2 font-hh-display text-hh-body font-bold tracking-[0.03em] uppercase text-foreground">
              {title}
            </span>
            {snippet != null && (
              <span className="line-clamp-3 font-hh-sans text-hh-body text-muted-foreground">{snippet}</span>
            )}
            <span className="truncate font-hh-mono text-hh-micro text-faint">{href.replace(/^https?:\/\//, "")}</span>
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
    <div data-slot="chat-sources" className={cn("flex flex-wrap items-center gap-(--hh-gap-led)", className)} {...props}>
      {label != null && (
        <span className="mr-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']">
          {label}
        </span>
      )}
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
          className="inline-flex h-(--hh-ctl-sm) cursor-pointer items-center rounded-none border-(length:--hh-hair) border-border bg-surface-2 px-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.06em] uppercase text-muted-foreground outline-none transition-colors duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft hover:text-(--hh-brand-text) focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
        >
          {expanded ? "[ LESS ]" : `[ +${hidden} MORE ]`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
