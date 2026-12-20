"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Citron Block
 * Sticky section index led by a .cb-kicker label; the active section snaps into a 2px-bordered solid citron
 * stamp with a 2px hard shadow. Collapses below `lg` into a .cb-neutral button + .cb-overlay popover.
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
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? "location" : undefined}
            data-level={it.level ?? 1}
            className="flex min-h-[34px] items-center rounded-(--cb-radius) border-2 border-transparent px-[10px] py-[4px] text-[13px] leading-[18px] font-medium text-ink-dim transition-colors outline-none hover:border-border hover:bg-citron-tint hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-[current]:border-border aria-[current]:bg-primary aria-[current]:font-bold aria-[current]:text-primary-foreground aria-[current]:shadow-cb-tight data-[level=2]:pl-[22px]"
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav aria-label="Table of contents" data-slot="floating-toc" className={cn("sticky top-[24px] w-full max-w-[232px] self-start", className)} {...props}>
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("grid gap-[10px]", collapse === "auto" && "hidden lg:grid")}>
          <span className="cb-kicker px-[6px] text-foreground">{title}</span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="cb-neutral inline-flex h-(--cb-h-sm) max-w-full cursor-pointer items-center gap-[8px] px-[12px] text-[13px] font-bold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <TextAlignStart className="size-[14px] shrink-0 text-foreground" strokeWidth={2.25} aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown className={cn("size-[14px] shrink-0 text-foreground transition-transform", open && "rotate-180")} strokeWidth={2.25} aria-hidden />
          </button>
          {open && (
            <div className="cb-overlay absolute top-full left-0 z-50 mt-[8px] w-[240px] p-[8px]">
              <span className="cb-kicker mb-[6px] px-[6px] text-ink-dim">{title}</span>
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
