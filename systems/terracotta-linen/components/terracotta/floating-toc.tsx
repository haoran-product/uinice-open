"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Terracotta Linen
 * Sticky section index using warm terracotta-wash active rows framed by a full 0.5px hairline, deep terracotta ink, and double-ring focus.
 * Collapses below `lg` into an 8px-radius 0.5px-hairline trigger button that reveals a 12px-radius floating menu.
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
  /** Pixels from the top of the scroll area where a section counts as "in view". */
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
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: smooth ? "smooth" : "auto",
      })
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
            className="tl-focus relative flex min-h-(--tl-h-md) items-center rounded-[8px] px-[10px] py-(--tl-py-sm) text-(length:--tl-text-body) leading-(--tl-leading) text-(--tl-ink-2) transition-colors duration-(--tl-quick) ease-(--tl-ease) outline-none hover:bg-(--tl-linen) hover:text-foreground aria-[current]:bg-(--tl-wash) aria-[current]:font-medium aria-[current]:text-(--tl-wash-ink) aria-[current]:shadow-[inset_0_0_0_0.5px_var(--tl-wash-line)] data-[level=2]:pl-[20px]"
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
      className={cn("sticky top-[24px] w-full max-w-[224px] self-start", className)}
      {...props}
    >
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("grid gap-[8px]", collapse === "auto" && "hidden lg:grid")}>
          <span className="px-[10px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-3)">{title}</span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="tl-hair-btn tl-focus inline-flex h-(--tl-h-md) max-w-full cursor-pointer items-center gap-[8px] rounded-[8px] px-(--tl-px-md) text-(length:--tl-text-xs) leading-(--tl-leading) font-medium outline-none [&_svg]:stroke-[1.5]"
          >
            <TextAlignStart className="size-[16px] shrink-0 text-foreground" aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown
              className={cn("size-[16px] shrink-0 text-(--tl-ink-3) transition-transform duration-(--tl-quick)", open && "rotate-180")}
              aria-hidden
            />
          </button>
          {open && (
            <div className="absolute top-full left-0 z-50 mt-[8px] w-[224px] rounded-[12px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover p-[6px] text-popover-foreground shadow-tl-float">
              <span className="block px-[10px] pt-[6px] pb-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-3)">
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
