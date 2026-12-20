"use client"

/**
 * FloatingToc · Linen Echo
 * Minimal section outline nav using 30px 8px-radius rows that highlight via 4.3% black wash
 * and ink weight (strictly zero left vertical bars).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type TocItem = {
  id: string
  title?: React.ReactNode
  label?: React.ReactNode
  level?: number
}

function FloatingToc({
  items,
  activeId: controlledActive,
  title = "On this page",
  collapse: _collapse,
  rootRef: _rootRef,
  offset: _offset,
  className,
  onSelect,
}: {
  items: TocItem[]
  activeId?: string
  title?: React.ReactNode
  collapse?: boolean | string
  rootRef?: React.RefObject<HTMLElement | null>
  offset?: number
  className?: string
  onSelect?: (id: string) => void
}) {
  const [internal, setInternal] = React.useState(items[0]?.id ?? "")
  const active = controlledActive ?? internal

  return (
    <nav
      data-slot="floating-toc"
      aria-label={typeof title === "string" ? title : "Table of contents"}
      className={cn("flex w-full max-w-[224px] flex-col gap-[6px] font-le-sans", className)}
    >
      {title && (
        <div className="px-[10px] text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)">
          {title}
        </div>
      )}
      <ul className="flex flex-col gap-[2px]">
        {items.map((item) => {
          const isCurrent = active === item.id
          const indent = item.level && item.level > 2 ? "pl-[20px]" : "pl-[10px]"
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isCurrent ? "location" : undefined}
                onClick={(e) => {
                  if (onSelect) {
                    e.preventDefault()
                    onSelect(item.id)
                  }
                  if (controlledActive === undefined) setInternal(item.id)
                }}
                className={cn(
                  "le-focus flex min-h-[30px] items-center rounded-[8px] pr-[10px] text-[13px] leading-[18px] transition-colors duration-[75ms]",
                  indent,
                  isCurrent
                    ? "bg-(--le-wash) font-medium text-foreground"
                    : "font-normal text-(--le-muted) hover:bg-(--le-wash) hover:text-foreground"
                )}
              >
                <span className="truncate">{item.title ?? item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { FloatingToc, type TocItem }
