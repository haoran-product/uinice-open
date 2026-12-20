"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * PromptSuggestions · Sage Botanica
 * Starter prompt chips (38px 12px-radius stem-outlined botanical buttons) or 2-column Sage Botanica tonal sage-wash
 * cards (14px corners, 24px bottom-left leaf swoop, 38px misty-white icon squircle, zero shadow).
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
          variant === "chips" ? "flex flex-wrap gap-[10px]" : "grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2",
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
          "sb-press grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[3px] rounded-[14px] rounded-bl-[24px] bg-(--sb-leaf) p-[16px] text-left text-(--sb-leaf-ink) transition-colors duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--sb-scoop) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden
            className="row-span-2 grid size-[38px] place-items-center rounded-[12px] bg-card text-(--sb-brand-text) [&_svg]:size-[18px] [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        <span className={cn("truncate font-sb-display text-[14px] leading-[20px] font-semibold", icon == null && "col-span-2")}>{heading}</span>
        {description != null && (
          <span className={cn("line-clamp-2 text-[12px] leading-[18px] text-(--sb-mist)", icon == null && "col-span-2")}>{description}</span>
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
        "sb-press inline-flex h-[38px] max-w-full cursor-pointer items-center gap-[8px] rounded-[12px] border border-(--sb-stem) bg-card px-[14px] text-[13px] font-medium text-foreground transition-[color,background-color,border-color] duration-[180ms] ease-(--sb-ease) outline-none hover:border-primary hover:bg-(--sb-leaf) hover:text-(--sb-brand-text) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg]:text-(--sb-brand-text)",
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
