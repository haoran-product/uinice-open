"use client"

/**
 * PromptSuggestion · Linen Echo
 * Measured 32px 8px-radius bordered quick-prompt chips (.le-chip-row) and 16px optical-ring
 * starter cards featuring the 40x40px 12px-radius studio icon tile (.le-tile-40).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type SuggestionCtxValue = {
  variant: "chips" | "cards"
  onSelect?: (value: string) => void
}

const SuggestionCtx = React.createContext<SuggestionCtxValue>({ variant: "chips" })

function readLabel(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(readLabel).join("")
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode }
    return readLabel(props.children)
  }
  return ""
}

function PromptSuggestions({
  className,
  variant = "chips",
  onSelect,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  variant?: "chips" | "cards"
  onSelect?: (value: string) => void
}) {
  return (
    <SuggestionCtx.Provider value={{ variant, onSelect }}>
      <div
        data-slot="prompt-suggestions"
        data-variant={variant}
        className={cn(
          "font-le-sans",
          variant === "cards"
            ? "grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4"
            : "flex flex-wrap items-center gap-[8px]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SuggestionCtx.Provider>
  )
}

function PromptSuggestion({
  className,
  value,
  description,
  icon,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button"> & {
  value?: string
  description?: React.ReactNode
  icon?: React.ReactNode
}) {
  const { variant, onSelect } = React.useContext(SuggestionCtx)
  const resolved = value ?? readLabel(children).trim()

  return (
    <button
      type="button"
      data-slot="prompt-suggestion"
      onClick={(e) => {
        onClick?.(e)
        onSelect?.(resolved)
      }}
      className={cn(
        "le-focus le-press cursor-pointer text-left font-le-sans",
        variant === "cards"
          ? "le-ring-card flex flex-col gap-[10px] p-[14px] transition-colors duration-[75ms] hover:bg-(--le-rail)"
          : "le-chip-row",
        className
      )}
      {...props}
    >
      {icon && (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center",
            variant === "cards"
              ? "le-tile-40 [&_svg]:size-[18px]"
              : "text-(--le-muted) [&_svg]:size-[14px]"
          )}
        >
          {icon}
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-[2px]">
        <span
          className={cn(
            "font-medium text-foreground",
            variant === "cards" ? "text-[14px] leading-[20px]" : "text-[13px] leading-[20px]"
          )}
        >
          {children}
        </span>
        {description && variant === "cards" && (
          <span className="line-clamp-2 text-[12px] leading-[17px] text-(--le-muted)">
            {description}
          </span>
        )}
      </span>
    </button>
  )
}

export { PromptSuggestions, PromptSuggestion }
