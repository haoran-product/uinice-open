"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/carbon/button"
import { Kbd } from "@/components/carbon/kbd"

/**
 * ActionBar · Carbon Edge
 * Measured IBM Carbon v11 solid IBM Blue batch-action toolbar (.ce-table-batch): 48px tall, 0px sharp corners, white ink with measured 0 2px 6px rgba(0,0,0,0.3) drop shadow, crisp translucent 1px dividers, and flush Esc clear control.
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
  /** Number shown before the label in tabular figures. */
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
        "ce-table-batch inset-x-0 bottom-6 z-40 mx-auto flex h-(--ce-row-lg) w-fit max-w-[calc(100%-24px)] items-center gap-0 text-[14px] leading-[18px] tracking-[0.16px] shadow-ce-float transition-[translate,opacity] duration-150 ease-ce motion-reduce:transition-none",
        contained ? "absolute bottom-4" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+24px)] opacity-0",
        className
      )}
      {...props}
    >
      <span data-slot="action-bar-count" className="ce-num flex h-full items-center gap-2 px-4 whitespace-nowrap font-semibold text-primary-foreground">
        {count !== undefined && <b className="font-semibold">{count}</b>}
        <span className="font-normal">{label}</span>
      </span>
      <ActionBarSeparator />
      <div
        data-slot="action-bar-actions"
        className="flex h-full items-center gap-1 overflow-x-auto px-2 [&_button]:text-primary-foreground [&_button:hover]:bg-(--ce-brand-hover)"
      >
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button
            variant="ghost"
            size="lg"
            onClick={onClear}
            aria-label="Clear selection"
            className="h-full gap-2 px-4 text-primary-foreground hover:bg-(--ce-brand-hover)"
          >
            <XIcon />
            <Kbd className="ml-0 hidden border-white/30 bg-white/10 text-primary-foreground sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-5 w-px shrink-0 bg-white/25", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
