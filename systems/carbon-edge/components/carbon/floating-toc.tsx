"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Carbon Edge
 * Sticky IBM Carbon v11 section outline: 32px flush rows where the active section takes Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-nav-active). Below lg it folds into a 0px sharp 32px Gray 80 trigger opening a .ce-float menu.
 *   <FloatingToc items={[{ id: "overview", label: "Overview" }, { id: "props", label: "Props", level: 2 }]} />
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
  /** "auto": trigger below lg · "always": trigger · "never": full list. */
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
    <ul className="grid divide-y divide-(--ce-rule)/60 border-y border-(--ce-rule)">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? "location" : undefined}
            data-level={it.level ?? 1}
            className={cn(
              "ce-focus ce-motion flex min-h-(--ce-row-sm) items-center rounded-none px-4 py-1 text-[14px] leading-[18px] tracking-[0.16px] text-(--ce-ink-secondary) outline-none hover:bg-(--ce-layer-hover) hover:text-foreground data-[level=2]:pl-7",
              active === it.id && "ce-nav-active"
            )}
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav aria-label="Table of contents" data-slot="floating-toc" className={cn("sticky top-6 w-full max-w-60 self-start", className)} {...props}>
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("grid gap-2", collapse === "auto" && "hidden lg:grid")}>
          <span className="ce-label font-semibold text-(--ce-ink-helper)">{title}</span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="ce-secondary ce-motion inline-flex h-(--ce-ctl-sm) max-w-full cursor-pointer items-center gap-2 rounded-none px-4 text-[14px] leading-[18px] tracking-[0.16px] outline-none"
          >
            <TextAlignStart className="size-4 shrink-0 stroke-[1.5]" aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown className={cn("size-4 shrink-0 stroke-[1.5] transition-transform", open && "rotate-180")} aria-hidden />
          </button>
          {open && (
            <div className="ce-float absolute top-full left-0 z-50 mt-0 w-60 py-2">
              <span className="ce-label block px-4 py-1.5 font-semibold text-(--ce-ink-helper)">{title}</span>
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
