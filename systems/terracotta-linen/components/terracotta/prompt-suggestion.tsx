"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Terracotta Linen
 * Starter prompts above an empty composer: `chips` renders 32px 8px-radius 0.5px-hairline action chips (`.tl-hair-btn`),
 * while `cards` arranges flat 10px-radius `.tl-frame` cards with 8px linen icon tiles and 1.4-leading copy.
 *   <PromptSuggestions onSelect={setDraft}>
 *     <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
 *     <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
 *   </PromptSuggestions>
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
          variant === "chips" ? "flex flex-wrap gap-(--tl-gap-sm)" : "grid w-full grid-cols-1 gap-(--tl-gap-md) sm:grid-cols-2",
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
          "tl-frame tl-press tl-focus grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[2px] p-[14px] text-left outline-none transition-[border-color,background-color] duration-(--tl-quick) ease-(--tl-ease) hover:border-(--tl-hair-mid) hover:bg-(--tl-linen)",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="row-span-2 grid size-[32px] place-items-center rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-(--tl-ink-2) [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        <span className={cn("truncate text-(length:--tl-text-body) leading-(--tl-leading) font-medium text-foreground", icon == null && "col-span-2")}>
          {heading}
        </span>
        {description != null && (
          <span className={cn("line-clamp-2 text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)", icon == null && "col-span-2")}>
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
        "tl-hair-btn tl-press tl-focus inline-flex h-(--tl-h-md) max-w-full cursor-pointer items-center gap-(--tl-gap-xs) rounded-(--tl-r-ctrl) px-(--tl-px-md) text-(length:--tl-text-sm) leading-(--tl-leading) text-(--tl-ink-2) outline-none hover:text-foreground [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
        icon != null && "pl-[10px]",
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
