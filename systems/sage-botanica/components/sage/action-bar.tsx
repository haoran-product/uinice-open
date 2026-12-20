"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/sage/button"
import { Kbd } from "@/components/sage/kbd"

/**
 * ActionBar · Sage Botanica
 * Floating selection toolbar echoing Sage Botanica's 54px checkout bar: asymmetric `rounded-[14px] rounded-bl-[28px]`
 * `.sb-canopy` surface (`shadow-sb-canopy`), 21px solid sage count pill (`.sb-pill`), 38px actions, and a right-edge
 * parabolic `.sb-scoop` dismiss bay with `Esc` keycap.
 */
function ActionBar({
  className,
  open,
  count,
  label = "selected",
  onClear,
  contained = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  open: boolean
  count?: number
  label?: React.ReactNode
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
      data-open={open || undefined}
      className={cn(
        "sb-canopy inset-x-0 bottom-[22px] z-40 mx-auto flex min-h-[54px] w-fit max-w-[calc(100%-24px)] items-center gap-[10px] overflow-hidden rounded-[14px] rounded-bl-[28px] border border-(--sb-vein) bg-popover pl-[14px] text-[13px] shadow-sb-canopy transition-[translate,opacity] duration-[240ms] ease-(--sb-ease) motion-reduce:transition-none",
        !onClear && "pr-[14px]",
        contained ? "absolute bottom-[16px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+28px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="flex items-center gap-[8px] py-[10px] pr-[6px] font-medium whitespace-nowrap text-(--sb-mist)"
      >
        {count !== undefined && (
          <b className="sb-pill min-w-[26px] font-sb-display tabular-nums">
            {count}
          </b>
        )}
        <span className="sb-kicker text-(--sb-leaf-ink)">{label}</span>
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-[6px] overflow-x-auto py-[8px]">
        {children}
      </div>
      {onClear && (
        <div className="sb-scoop ml-[4px] flex self-stretch items-center rounded-l-[56px] rounded-r-none bg-(--sb-leaf) pr-[12px] pl-[18px]">
          <Button
            variant="ghost"
            size="xs"
            onClick={onClear}
            aria-label="Clear selection"
            className="gap-[6px] px-[8px] text-(--sb-brand-text) hover:bg-(--sb-scoop)"
          >
            <XIcon />
            <Kbd className="ml-0 hidden bg-card sm:inline-flex">Esc</Kbd>
          </Button>
        </div>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[24px] w-px shrink-0 bg-(--sb-vein)", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
