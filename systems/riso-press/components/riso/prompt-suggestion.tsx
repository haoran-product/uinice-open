"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Riso Press
 * Starter ink recipes above the reply slip: `chips` prints 30px 1.5px line pills (.dr-tag);
 * `cards` sets a 2-column grid of square-cut 2px-framed press slips with a 30px icon tile and mono title.
 * <PromptSuggestions onSelect={send}><PromptSuggestion>Check ink coverage</PromptSuggestion></PromptSuggestions>
 */
type SuggestionsContextValue = { variant: "chips" | "cards"; onSelect?: (value: string) => void }

const SuggestionsContext = React.createContext<SuggestionsContextValue>({ variant: "chips" })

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
    <SuggestionsContext.Provider value={ctx}>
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
    </SuggestionsContext.Provider>
  )
}

function readLabel(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(readLabel).join("")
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
  /** Prompt text passed to onSelect. Defaults to title or chip copy. */
  value?: string
  icon?: React.ReactNode
  /** cards: bold mono title (children also accepted). */
  title?: React.ReactNode
  /** cards: supporting body line. */
  description?: React.ReactNode
}) {
  const { variant, onSelect } = React.useContext(SuggestionsContext)
  const heading = title ?? children
  const payload = value ?? readLabel(heading)

  const choose = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e)
    if (!e.defaultPrevented && payload) onSelect?.(payload)
  }

  if (variant === "cards") {
    return (
      <button
        data-slot="prompt-suggestion"
        data-variant="card"
        type={type}
        onClick={choose}
        className={cn(
          "dr-plate dr-press grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[4px] rounded-none p-[14px] text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="row-span-2 grid size-(--dr-ctl-h-sm) place-items-center rounded-none border-2 border-(--dr-rule) bg-surface-2 text-primary [&_svg]:size-[14px]"
          >
            {icon}
          </span>
        )}
        <span className={cn("truncate font-dr-mono text-[11px] font-bold tracking-[0.14em] text-foreground uppercase", icon == null && "col-span-2")}>
          {heading}
        </span>
        {description != null && (
          <span className={cn("line-clamp-2 text-[13px] leading-[1.45] text-muted-foreground", icon == null && "col-span-2")}>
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
      onClick={choose}
      className={cn(
        "dr-tag dr-press min-h-(--dr-ctl-h-sm) max-w-full cursor-pointer px-[12px] text-[10px] text-foreground transition-colors outline-none hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg]:size-[12px] [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {icon != null && (
        <span aria-hidden className="contents">
          {icon}
        </span>
      )}
      <span className="truncate">{children}</span>
    </button>
  )
}

export { PromptSuggestions, PromptSuggestion }
