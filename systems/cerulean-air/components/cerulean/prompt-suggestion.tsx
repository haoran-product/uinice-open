"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Cerulean Air
 * Starter prompts rendered as 36px full-pill white capsules (variant="chips") or 24px borderless white insight tiles (variant="cards")
 * with 32px circular atmospheric gradient icons (.ca-atmos-dot) and 15px Outfit Medium headings.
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
          "ca-press grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[4px] rounded-[24px] bg-card px-[20px] py-[18px] text-left outline-none transition-[box-shadow,background-color] duration-200 ease-ca hover:shadow-ca-soft focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="ca-atmos-dot row-span-2 grid size-[32px] place-items-center rounded-full [&_svg]:size-[15px] [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        <span className={cn("truncate font-ca-display text-[15px] leading-[1.35] font-medium text-foreground", icon == null && "col-span-2")}>{heading}</span>
        {description != null && (
          <span className={cn("line-clamp-2 text-[12px] leading-[1.4] text-muted-foreground", icon == null && "col-span-2")}>{description}</span>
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
        "ca-capsule ca-press inline-flex h-[36px] max-w-full cursor-pointer items-center gap-[8px] px-[14px] text-[13px] font-normal text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg]:text-(--ca-tint-ink)",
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
