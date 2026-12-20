"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Carbon Edge
 * Starter prompts above an empty composer in sharp 0px Carbon geometry:
 * `chips` renders 32px sharp 0px bordered prompt buttons (`h-(--ce-ctl-sm) px-4`, flat `--ce-layer-01` hover step);
 * `cards` renders a 2-column hairline grid of `.ce-tile-click` 16px-padded Carbon tiles with a sharp icon cell, semibold title, and 12px description.
 * Clicking any item calls `onSelect(value)` on the group (`value` defaults to title/text).
 *   const [draft, setDraft] = useState("")
 *   <PromptSuggestions onSelect={setDraft}>
 *     <PromptSuggestion>Why did refunds go up?</PromptSuggestion>
 *     <PromptSuggestion icon={<MailIcon />} value="Draft a renewal reminder email">Renewal email</PromptSuggestion>
 *   </PromptSuggestions>
 *   <PromptSuggestions variant="cards" onSelect={send}>
 *     <PromptSuggestion icon={<ChartColumnIcon />} title="Weekly revenue" description="Compare with last week" />
 *   </PromptSuggestions>
 *   <PromptInput value={draft} onValueChange={setDraft}>…</PromptInput>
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
          variant === "chips" ? "flex flex-wrap gap-2" : "grid w-full grid-cols-1 gap-px border border-(--ce-rule) bg-(--ce-rule) sm:grid-cols-2",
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
          "ce-tile-click ce-focus grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 rounded-none p-4 text-left",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="row-span-2 grid size-8 place-items-center rounded-none border border-(--ce-rule) bg-(--ce-layer-02) text-(--ce-brand) [&_svg]:size-4"
          >
            {icon}
          </span>
        )}
        <span className={cn("truncate text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-foreground", icon == null && "col-span-2")}>{heading}</span>
        {description != null && (
          <span className={cn("ce-label line-clamp-2 text-muted-foreground", icon == null && "col-span-2")}>{description}</span>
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
        "ce-focus inline-flex h-(--ce-ctl-sm) max-w-full cursor-pointer items-center gap-2 rounded-none border border-(--ce-rule) bg-(--ce-layer-01) px-4 text-[14px] leading-[18px] tracking-[0.16px] text-foreground transition-colors duration-100 ease-ce hover:border-(--ce-rule-strong) hover:bg-(--ce-layer-hover) [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-(--ce-brand)",
        icon != null && "pl-3",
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
