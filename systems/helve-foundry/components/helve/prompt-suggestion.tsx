"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Helve Foundry
 * Starter prompts above an empty composer in Swiss specimen geometry: chips = 35px square-cut .ha-btn-outline
 * buttons reversing carbon on hover; cards = two-column 2px carbon-crowned .ha-callout-plate grid with 34px
 * square .ha-badge-cell icon tiles and Archivo bold headings.
 */
type PromptSuggestionsContextValue = { variant: "chips" | "cards"; onSelect?: (value: string) => void }

const PromptSuggestionsContext = React.createContext<PromptSuggestionsContextValue>({ variant: "chips" })

function PromptSuggestions({
  className,
  variant = "chips",
  onSelect,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  variant?: "chips" | "cards"
  onSelect?: (value: string) => void
}) {
  const ctx = React.useMemo(() => ({ variant, onSelect }), [variant, onSelect])
  return (
    <PromptSuggestionsContext.Provider value={ctx}>
      <div
        data-slot="prompt-suggestions"
        data-variant={variant}
        role="group"
        aria-label={props["aria-label"] ?? "Suggestions"}
        className={cn(
          variant === "chips" ? "flex flex-wrap gap-[8px]" : "grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2",
          className
        )}
        {...props}
      />
    </PromptSuggestionsContext.Provider>
  )
}

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textOf).join("")
  return ""
}

function PromptSuggestion({
  className,
  value,
  icon,
  title,
  description,
  children,
  onClick,
  type = "button",
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "title"> & {
  value?: string
  icon?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  const { variant, onSelect } = React.useContext(PromptSuggestionsContext)
  const heading = title ?? children
  const text = value ?? textOf(heading)

  const handle = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e)
    if (!e.defaultPrevented && text) onSelect?.(text)
  }

  if (variant === "cards") {
    return (
      <button
        data-slot="prompt-suggestion"
        data-variant="card"
        type={type}
        onClick={handle}
        className={cn(
          "ha-callout-plate ha-focus ha-press group/prompt grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-[12px] gap-y-[4px] rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card p-[16px] text-left font-ha-sans shadow-none transition-colors duration-(--ha-quick) ease-ha outline-none hover:border-(--ha-ink-line) hover:bg-(--ha-tray) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="ha-badge-cell row-span-2 grid size-[34px] place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        <span
          className={cn(
            "ha-display truncate font-ha-display text-[16px] leading-[1.2] font-bold tracking-[-0.02em] text-foreground",
            icon == null && "col-span-2"
          )}
        >
          {heading}
        </span>
        <span
          aria-hidden
          className="font-ha-mono text-[11px] text-(--ha-dim) transition-colors duration-(--ha-quick) group-hover/prompt:text-foreground"
        >
          ↗
        </span>
        {description != null && (
          <span className={cn("col-span-2 line-clamp-2 text-[13px] leading-[18px] text-muted-foreground", icon == null && "col-span-3")}>
            {description}
          </span>
        )}
      </button>
    )
  }

  return (
    <button
      data-slot="prompt-suggestion"
      data-variant="chip"
      type={type}
      onClick={handle}
      className={cn(
        "ha-btn-outline ha-focus ha-press group/chip inline-flex h-(--ha-ctl-sm) max-w-full cursor-pointer items-center gap-[8px] rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card px-[14px] font-ha-sans text-[13px] font-medium text-foreground shadow-none transition-colors duration-(--ha-quick) ease-ha outline-none hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
        icon != null && "pl-[10px]",
        className
      )}
      {...props}
    >
      {icon != null && <span aria-hidden className="contents">{icon}</span>}
      <span className="truncate">{children}</span>
      <span aria-hidden className="font-ha-mono text-[10px] text-(--ha-dim) group-hover/chip:text-primary">
        →
      </span>
    </button>
  )
}

export { PromptSuggestions, PromptSuggestion }
