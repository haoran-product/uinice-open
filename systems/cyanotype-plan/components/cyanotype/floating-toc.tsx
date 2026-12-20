"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Cyanotype Plan
 * Sticky blueprint index panel (.hb-board on desktop):  10px mono header (.hb-coord) over 0.5px rule,
 * 32px rows locking full-perimeter border-primary + .hb-selected when active (zero left vertical bar).
 * Collapses into a 36px .hb-pill trigger opening an .hb-overlay sheet list below lg.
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
    <ul className="grid gap-[4px]">
      {items.map((it, idx) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? "location" : undefined}
            data-level={it.level ?? 1}
            className="flex min-h-[32px] items-center gap-[8px] rounded-(--hb-r-ctl) border border-transparent px-[10px] py-[4px] font-hb-sans text-[12px] leading-[18px] text-muted-foreground transition-[background-color,border-color,color] duration-140 outline-none hover:border-(--hb-hair) hover:bg-(--hb-well)/65 hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-primary aria-[current]:border-primary aria-[current]:bg-(--hb-select) aria-[current]:font-semibold aria-[current]:text-(--hb-select-ink) data-[level=2]:ps-[24px]"
          >
            <span className="hb-coord shrink-0 text-(--hb-ink-dim)" aria-hidden>
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="truncate">{it.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav aria-label="Table of contents" data-slot="floating-toc" className={cn("sticky top-[24px] w-full max-w-[244px] self-start", className)} {...props}>
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("hb-board grid gap-[8px] p-[12px]", collapse === "auto" && "hidden lg:grid")}>
          <span className="hb-coord hb-rule px-[8px] pb-[6px] text-(--hb-ink-dim)">{title}</span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="hb-tool hb-press inline-flex h-(--hb-h-ind) max-w-full cursor-pointer items-center gap-[8px] rounded-(--hb-r-pill) px-[14px] font-hb-mono text-[11px] font-semibold outline-none focus-visible:outline-[1.5px] focus-visible:outline-primary"
          >
            <TextAlignStart className="size-[14px] shrink-0 stroke-[1.5] text-(--hb-brand-text)" aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown className={cn("size-[14px] shrink-0 stroke-[1.5] text-(--hb-ink-dim) transition-transform duration-140", open && "rotate-180")} aria-hidden />
          </button>
          {open && (
            <div className="hb-overlay absolute top-full start-0 z-50 mt-[8px] w-[248px] border-t-2 border-t-primary p-[10px]">
              <span className="hb-coord hb-rule mb-[6px] block px-[8px] pb-[6px] text-(--hb-ink-dim)">{title}</span>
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
