"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/terracotta/button"
import { Kbd } from "@/components/terracotta/kbd"

/**
 * ActionBar · Terracotta Linen
 * Floating 12px-radius bulk action tray with a 0.5px warm-charcoal hairline and measured float shadow.
 * Shows a 6px-squircle terracotta count chip, action slot separated by 0.5px vertical hairlines, and an Esc-bound clear trigger.
 *   <ActionBar open={ids.length > 0} count={ids.length} onClear={() => setIds([])}>
 *     <Button variant="secondary" size="sm">Export</Button><ActionBarSeparator /><Button variant="ghost" size="sm">Delete</Button>
 *   </ActionBar>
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
  /** Number shown before the label, in a 6px-squircle terracotta count badge. */
  count?: number
  label?: React.ReactNode
  /** Called by the clear button and by Esc. */
  onClear?: () => void
  /** Position inside the nearest `relative` parent instead of the viewport. */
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
        "tl-action-rail tl-folio-bar inset-x-0 bottom-[24px] z-40 mx-auto w-fit max-w-[calc(100%-24px)] font-tl-sans transition-[translate,opacity] duration-200 ease-(--tl-ease) motion-reduce:transition-none",
        contained ? "absolute bottom-[16px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+24px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="flex h-(--tl-h-md) items-center gap-(--tl-gap-sm) pr-[6px] pl-[10px] whitespace-nowrap text-(--tl-ink-2)"
      >
        {count !== undefined && (
          <b className="tl-clay inline-grid h-[22px] min-w-[22px] place-items-center rounded-(--tl-r-tag) px-[6px] font-tl-mono text-(length:--tl-text-xs) font-semibold tabular-nums">
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-(--tl-gap-xs) overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            aria-label="Clear selection"
            className="gap-(--tl-gap-xs) px-(--tl-px-sm) text-(--tl-ink-2) hover:text-foreground [&_svg]:stroke-[1.5]"
          >
            <XIcon className="size-[16px]" />
            <Kbd className="ml-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="action-bar-separator"
      className={cn("h-[20px] w-[0.5px] shrink-0 bg-(--tl-hair)", className)}
      {...props}
    />
  )
}

export { ActionBar, ActionBarSeparator }
