"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Cyanotype Plan
 * Blueprint starter prompts above an empty composer. `chips` render as 30px bordered .hb-pill capsules;
 * `cards` render as a two-column grid of 8px .hb-board drafting cards with 36px .hb-indicator icon tiles
 * and Space Grotesk titles. Clicking one calls `onSelect(value)` on the group.
 *   <PromptSuggestions onSelect={setDraft}><PromptSuggestion>Why did refunds go up?</PromptSuggestion></PromptSuggestions>
 *   <PromptSuggestions variant="cards" onSelect={send}><PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" /></PromptSuggestions>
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
          variant === "chips" ? "flex flex-wrap gap-(--hb-gap-tight)" : "grid w-full grid-cols-1 gap-(--hb-gap-tight) sm:grid-cols-2",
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
  /** Text handed to onSelect. Defaults to the title or the chip text. */
  value?: string
  icon?: React.ReactNode
  /** cards: the bold line (children work too). */
  title?: React.ReactNode
  /** cards: the muted second line. */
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
          "hb-board hb-press grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[2px] p-[16px] text-start outline-none hover:border-primary hover:bg-(--hb-select)/25 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="hb-indicator row-span-2 size-(--hb-h-ind) border border-(--hb-rule) bg-(--hb-well) text-(--hb-brand-text) [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        <span className={cn("hb-display truncate text-[15px] leading-[20px] text-foreground", icon == null && "col-span-2")}>
          {heading}
        </span>
        {description != null && (
          <span className={cn("line-clamp-2 text-[12px] leading-[17px] text-muted-foreground", icon == null && "col-span-2")}>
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
        "hb-pill hb-press h-(--hb-h-sm) max-w-full cursor-pointer border border-(--hb-rule) bg-card px-[14px] text-muted-foreground outline-none hover:border-primary hover:bg-(--hb-select) hover:text-(--hb-select-ink) focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
        icon != null && "ps-[10px]",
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
