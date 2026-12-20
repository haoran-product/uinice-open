"use client"

/**
 * ActionBar · Linen Echo
 * Floating 16px-radius studio selection dock elevated by the 6-layer shadow stack (.le-float-6),
 * with tabular Fragment Mono count pill, hairline dividers, and compact 32px outline actions.
 */

import * as React from "react"
import { XIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { Kbd } from "@/components/linen/kbd"
import { cn } from "@/lib/utils"

function ActionBar({
  className,
  open = true,
  contained = false,
  count,
  label = "Selected",
  onClear,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  open?: boolean
  contained?: boolean
  count?: number
  label?: React.ReactNode
  onClear?: () => void
}) {
  if (!open) return null

  return (
    <div
      data-slot="action-bar"
      role="toolbar"
      aria-label="Selection actions"
      className={cn(
        "le-dock-capsule",
        !contained && "fixed bottom-[20px] left-1/2 z-40 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {count !== undefined && (
        <span className="inline-flex items-center gap-[6px] text-[13px] font-medium text-foreground">
          <span className="le-dock-count">{count}</span>
          <span>{label}</span>
        </span>
      )}
      {count !== undefined && children && <ActionBarSeparator />}
      <div className="flex items-center gap-[6px]">{children}</div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="ghost" size="icon-xs" onClick={onClear} aria-label="Clear selection">
            <XIcon />
          </Button>
          <Kbd className="hidden sm:inline-flex">Esc</Kbd>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="action-bar-separator"
      aria-hidden="true"
      className={cn("le-dock-sep", className)}
      {...props}
    />
  )
}

export { ActionBar, ActionBarSeparator }
