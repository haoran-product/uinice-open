"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Citron Block
 * Neo-brutal starter prompts above a composer: chips = 36px 5px-radius bordered neutral blocks
 * (`cb-neutral`, not rounded pills) that sink into their shadow on hover; cards = two-column grid
 * of 2px-bordered `cb-block cb-sink` cards with a 36×36px citron-yellow framed icon tile.
 *   <PromptSuggestions onSelect={setDraft}>
 *     <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
 *     <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
 *   </PromptSuggestions>
 *   <PromptSuggestions variant="cards" onSelect={send}>
 *     <PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" />
 *   </PromptSuggestions>
 */
type PromptSuggestionsContextValue = {
  variant: "chips" | "cards"
  onSelect?: (value: string) => void
}

const PromptSuggestionsContext = React.createContext<PromptSuggestionsContextValue>({
  variant: "chips",
})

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
            ? "flex flex-wrap gap-[8px]"
            : "grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2",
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
          "cb-block cb-sink grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[4px] bg-card p-[14px] text-left outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="cb-frame row-span-2 grid size-[36px] place-items-center bg-primary text-primary-foreground [&_svg]:size-[17px]"
          >
            {icon}
          </span>
        )}
        <span
          className={cn(
            "truncate text-[14px] leading-[20px] font-bold text-ink",
            icon == null && "col-span-2"
          )}
        >
          {heading}
        </span>
        {description != null && (
          <span
            className={cn(
              "line-clamp-2 text-[12px] leading-[18px] text-ink-dim",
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
        "cb-neutral inline-flex h-(--cb-h-sm) max-w-full cursor-pointer items-center gap-[8px] px-[12px] text-[13px] font-bold text-ink outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&_svg]:size-[15px] [&_svg]:shrink-0",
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
