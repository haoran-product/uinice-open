"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Helios HUD
 * Sticky HUD index rail inside a 1.5px bracketed frame (.hh-brackets) with `// INDEX` header,
 * Azeret Mono uppercase links, and full gold frame + amber wash (.hh-selected) tracking the section in view.
 * Below lg (or with collapse="always") folds into a single-chamfered (.hh-raised) trigger opening a bracketed popover.
 * Usage: <FloatingToc items={[{ id: "overview", label: "Overview" }, { id: "props", label: "Props", level: 2 }]} />
 */
type TocItem = { id: string; label: React.ReactNode; level?: 1 | 2 }

function FloatingToc({
  className,
  items,
  title = "INDEX",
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
      root.scrollTo({
        top: el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - offset,
        behavior: smooth ? "smooth" : "auto",
      })
    } else {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: smooth ? "smooth" : "auto" })
    }
    history.replaceState(null, "", `#${id}`)
  }

  const list = (
    <ul className="grid divide-y divide-border/70">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            onClick={(e) => go(e, it.id)}
            aria-current={active === it.id ? "location" : undefined}
            data-level={it.level ?? 1}
            className="flex min-h-[30px] items-center rounded-none px-(--hh-pad-chip) py-1 font-hh-mono text-hh-label tracking-[0.06em] uppercase text-muted-foreground transition-colors duration-(--hh-quick) ease-hh outline-none hover:bg-surface-2 hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary aria-[current]:hh-selected aria-[current]:font-bold aria-[current]:text-(--hh-brand-text) data-[level=2]:pl-[26px]"
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav
      aria-label="Table of contents"
      data-slot="floating-toc"
      className={cn("sticky top-[24px] w-full max-w-(--hh-rail-w) self-start", className)}
      {...props}
    >
      {collapse !== "always" && (
        <div
          data-slot="floating-toc-list"
          className={cn(
            "hh-brackets grid border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
            collapse === "auto" && "hidden lg:grid"
          )}
        >
          <span className="border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']">
            {title}
          </span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="hh-raised hh-press inline-flex h-(--hh-ctl) max-w-full cursor-pointer items-center gap-(--hh-gap-led) rounded-none px-(--hh-pad-chip) font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
          >
            <TextAlignStart className="size-3.5 shrink-0 text-(--hh-brand-text)" aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown
              className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-(--hh-hover)", open && "rotate-180")}
              aria-hidden
            />
          </button>
          {open && (
            <div className="hh-brackets absolute top-full left-0 z-50 mt-(--hh-gap-led) w-(--hh-rail-w) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover text-popover-foreground shadow-hh-overlay">
              <span className="block border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']">
                {title}
              </span>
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
