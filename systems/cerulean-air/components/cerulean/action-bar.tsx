"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cerulean/button"
import { Kbd } from "@/components/cerulean/kbd"

/**
 * ActionBar · Cerulean Air
 * Measured from Cerulean Air's frosted floating Tab Bar dock (.ca-dock, 24px backdrop blur, full pill, Elevation/Dock shadow)
 * or solid ocean-ink bar (tone="ink"), pairing a 24px ocean-ink count dot (.ca-index-dot) with pill actions and Esc clear.
 */
function ActionBar({
  className,
  open,
  count,
  label = "selected",
  tone = "frosted",
  onClear,
  contained = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  open: boolean
  count?: number
  label?: React.ReactNode
  tone?: "frosted" | "ink"
  onClear?: () => void
  contained?: boolean
}) {
  React.useEffect(() => {
    if (!open || !onClear) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) onClear()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClear])

  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      aria-hidden={!open || undefined}
      inert={!open}
      data-slot="action-bar"
      data-tone={tone}
      data-open={open || undefined}
      className={cn(
        "ca-dock inset-x-0 bottom-[24px] z-40 mx-auto w-fit max-w-[calc(100%-24px)] gap-[8px] border border-border/70 px-[10px] py-[6px] text-[13px] transition-[translate,opacity] duration-250 ease-ca motion-reduce:transition-none",
        tone === "ink" ? "border-transparent bg-foreground text-background" : "text-foreground",
        contained ? "absolute bottom-[16px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+28px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className={cn(
          "flex h-[36px] items-center gap-[8px] pr-[6px] pl-[6px] whitespace-nowrap",
          tone === "ink" ? "text-background/80" : "text-muted-foreground"
        )}
      >
        {count !== undefined && (
          <b className={cn("ca-index-dot min-w-[24px] px-[6px] font-normal", tone === "ink" && "bg-background text-foreground")}>
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-[6px] overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="ghost" size="sm" onClick={onClear} aria-label="Clear selection" className="gap-[6px] px-[10px]">
            <XIcon />
            <Kbd className="ml-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[20px] w-px shrink-0 bg-border/80", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
