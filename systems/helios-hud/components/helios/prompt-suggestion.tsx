"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Helios HUD
 * Tactical quick-directive triggers above a dispatch console.
 * chips = 38px (--hh-ctl-chip) 1.5px bracketed channel keys (.hh-brackets) with mono uppercase label.
 * cards = 1.5px bracketed (.hh-brackets) 2-column command tiles with a square .hh-icon-chip emblem and 20px tile padding.
 * Usage: <PromptSuggestions onSelect={send}><PromptSuggestion>RUN CALIBRATION</PromptSuggestion></PromptSuggestions>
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
          variant === "chips"
            ? "flex flex-wrap gap-(--hh-gap-led)"
            : "grid w-full grid-cols-1 gap-(--hh-gap-chip) sm:grid-cols-2",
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
          "hh-brackets hh-press grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-(--hh-gap-chip) gap-y-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card p-(--hh-pad-tile) text-left outline-none hover:border-primary hover:bg-surface-2 focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span aria-hidden className="hh-icon-chip row-span-2 size-(--hh-ctl) [&_svg]:size-4">
            {icon}
          </span>
        )}
        <span
          className={cn(
            "truncate font-hh-display text-hh-body font-bold tracking-[0.04em] uppercase text-foreground",
            icon == null && "col-span-2"
          )}
        >
          {heading}
        </span>
        {description != null && (
          <span
            className={cn(
              "line-clamp-2 font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground",
              icon == null && "col-span-2"
            )}
          >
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
        "hh-brackets hh-press inline-flex h-(--hh-ctl-chip) max-w-full cursor-pointer items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-input bg-card px-(--hh-pad-chip) font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase text-muted-foreground outline-none hover:border-primary hover:bg-soft hover:text-(--hh-brand-text) focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary [&_svg]:size-3.5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {icon != null && <span aria-hidden className="contents">{icon}</span>}
      <span className="truncate">{children}</span>
    </button>
  )
}

export { PromptSuggestions, PromptSuggestion }
