"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Helve Foundry
 * Sticky 1px hairline .ha-callout-plate specimen index rail: --ha-tray header with Index label over
 * 34px hairline-divided links reversing solid carbon on active (zero left vertical bar). Below lg collapses
 * to an .ha-btn-outline trigger + .ha-menu-panel dropdown.
 */
type TocItem = { id: string; label: React.ReactNode; level?: 1 | 2 }

function FloatingToc({
  className,
  items,
  title = "On this page",
  collapse = "auto",
  offset = 24,
  rootRef,
  ...props
}: Omit<React.ComponentProps<"nav">, "title"> & {
  items: TocItem[]
  title?: React.ReactNode
  collapse?: "auto" | "always" | "never"
  offset?: number
  rootRef?: React.RefObject<HTMLElement | null>
}) {
  const [active, setActive] = React.useState(items[0]?.id)
  const [open, setOpen] = React.useState(false)
  const pillRef = React.useRef<HTMLDivElement>(null)
  const lockUntil = React.useRef(0)
  const ids = items.map((i) => i.id).join("|")

  React.useEffect(() => {
    const targets = ids
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (!targets.length) return
    const visible = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id)
          else visible.delete(e.target.id)
        }
        const first = targets.find((t) => visible.has(t.id))
        if (first && performance.now() > lockUntil.current) setActive(first.id)
      },
      { root: rootRef?.current ?? null, rootMargin: `-${offset}px 0px -55% 0px` }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [ids, offset, rootRef])

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!pillRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    setActive(id)
    lockUntil.current = e.timeStamp + 900
    setOpen(false)
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const root = rootRef?.current
    if (root) {
      root.scrollTo({ top: el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - offset, behavior: smooth ? "smooth" : "auto" })
    } else {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: smooth ? "smooth" : "auto" })
    }
    history.replaceState(null, "", `#${id}`)
  }

  const list = (
    <ul className="grid divide-y divide-(--ha-hair)/60">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? "location" : undefined}
            data-level={it.level ?? 1}
            className="ha-focus flex min-h-[34px] items-center rounded-(--ha-ctl-r) px-[12px] py-[6px] text-[13px] leading-[1.35] text-muted-foreground transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:bg-(--ha-tray) hover:text-foreground aria-[current]:bg-foreground aria-[current]:font-semibold aria-[current]:text-background data-[level=2]:pl-[22px]"
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav aria-label="Table of contents" data-slot="floating-toc" className={cn("sticky top-[24px] w-full max-w-[236px] self-start", className)} {...props}>
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("ha-callout-plate overflow-hidden", collapse === "auto" ? "hidden lg:grid" : "grid")}>
          <div className="flex items-center justify-between ha-strip px-[12px] py-[8px]">
            <span className="ha-meta text-foreground">{title}</span>
            <span aria-hidden className="ha-index text-[10px] text-(--ha-dim)">TOC</span>
          </div>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="ha-btn-outline ha-focus inline-flex h-(--ha-ctl-sm) max-w-full cursor-pointer items-center gap-[8px] px-[14px] ha-meta ha-tnum font-ha-mono text-[11.5px] font-medium"
          >
            <TextAlignStart className="size-[14px] shrink-0" strokeWidth={1.5} aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown className={cn("size-[14px] shrink-0 transition-transform duration-(--ha-quick)", open && "rotate-180")} strokeWidth={1.5} aria-hidden />
          </button>
          {open && (
            <div className="ha-menu-panel absolute top-full left-0 z-50 mt-[8px] w-[244px] p-0">
              <div className="ha-meta ha-strip px-[12px] py-[8px] text-foreground">{title}</div>
              {list}
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export { FloatingToc }
export type { TocItem }
