"use client"

import * as React from "react"
import { PreviewCard } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * ChatSource · Helve Foundry
 * Swiss specimen citations beneath or inline within assistant replies: 28px .ha-pill chips with circular
 * monogram/favicon and IBM Plex Mono index, square-cut inline index cells, and a 2px carbon-crowned
 * .ha-menu-panel preview card with Archivo headline and hairline URL footer.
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
        "grid shrink-0 place-items-center overflow-hidden border border-(--ha-ink-line)/40 bg-(--ha-tray) font-ha-mono text-[10px] font-semibold text-foreground",
        size === "sm" ? "size-[18px] rounded-full" : "size-[24px] rounded-(--ha-ctl-r) border-(--ha-ink-line)"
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
        delay={220}
        closeDelay={120}
        aria-label={variant === "inline" ? label : undefined}
        className={cn(
          "ha-focus outline-none",
          variant === "chip" &&
            "ha-pill ha-press inline-flex h-[28px] max-w-[216px] min-w-0 shrink-0 items-center gap-[6px] rounded-full border border-(--ha-hair) bg-card pr-[10px] pl-[5px] text-[12px] tracking-normal text-foreground normal-case transition-colors duration-(--ha-quick) ease-ha hover:border-(--ha-ink-line) hover:bg-(--ha-tray) data-popup-open:border-(--ha-ink-line) data-popup-open:bg-(--ha-wash)",
          variant === "inline" &&
            "ha-num mx-[2px] inline-grid h-[18px] min-w-[18px] place-items-center rounded-(--ha-ctl-r) border border-(--ha-ink-line)/50 bg-(--ha-tray) px-[4px] align-[1px] font-ha-mono text-[10px] leading-none font-semibold text-foreground no-underline transition-colors duration-(--ha-quick) hover:border-foreground hover:bg-primary hover:text-primary-foreground data-popup-open:border-foreground data-popup-open:bg-primary data-popup-open:text-primary-foreground",
          className
        )}
        {...props}
      >
        {variant === "chip" ? (
          <>
            <SourceMark domain={domain} favicon={favicon} />
            <span className="min-w-0 truncate font-medium">{domain}</span>
            {index != null && <span className="ha-index ha-num text-[10px] text-(--ha-dim)">{index}</span>}
          </>
        ) : (
          (index ?? domain.charAt(0).toUpperCase())
        )}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" align="start" sideOffset={8} className="isolate z-50 outline-none">
          <PreviewCard.Popup
            data-slot="chat-source-card"
            className="ha-menu-panel grid w-[304px] origin-(--transform-origin) gap-[8px] p-[16px] text-popover-foreground transition-[opacity,scale] duration-(--ha-quick) ease-ha outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <span className="flex min-w-0 items-center gap-[8px] ha-hair-b pb-[8px] font-ha-mono text-[11px] text-(--ha-dim)">
              <SourceMark domain={domain} favicon={favicon} size="md" />
              <span className="min-w-0 flex-1 truncate">{domain}</span>
              {index != null && <span className="ha-index ha-num text-[10px]">{index}</span>}
            </span>
            <span className="ha-display line-clamp-2 text-[16px] leading-[1.2] text-foreground">{title}</span>
            {snippet != null && <span className="line-clamp-3 text-[13px] leading-[19px] text-muted-foreground">{snippet}</span>}
            <span className="truncate border-t border-(--ha-hair) pt-[8px] font-ha-mono text-[11px] text-(--ha-dim)">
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
      {label != null && <span className="ha-index mr-[2px] text-[10px] text-(--ha-dim)">{label}</span>}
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
          className="ha-btn-outline ha-focus inline-flex h-[28px] cursor-pointer items-center px-[10px] font-ha-mono text-[11px] font-medium"
        >
          {expanded ? "Show less" : `+${hidden} more`}
        </button>
      )}
    </div>
  )
}

export { ChatSource, ChatSources }
