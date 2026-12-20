"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Cerulean Air
 * Borderless 24px pure white section index rail with 10px Micro heading and 14px-rounded --ca-tint active rows
 * accented by a 6px cerulean dot; below lg collapses into a frosted .ca-dock pill opening a 24px .ca-float popover.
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
      {items.map((it) => {
        const isCurrent = active === it.id
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              onClick={(e) => go(e, it.id)}
              aria-current={isCurrent ? "location" : undefined}
              data-level={it.level ?? 1}
              className="flex min-h-[36px] items-center gap-[8px] rounded-[14px] px-[12px] py-[6px] text-[13px] leading-[1.35] text-muted-foreground transition-colors duration-150 ease-ca outline-none hover:bg-(--ca-sunken) hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-ring aria-[current]:bg-(--ca-tint) aria-[current]:text-(--ca-tint-ink) data-[level=2]:pl-[24px]"
            >
              <span
                aria-hidden
                className={cn("size-[6px] shrink-0 rounded-full transition-colors", isCurrent ? "bg-(--ca-cerulean)" : "bg-(--ca-well)")}
              />
              <span className="min-w-0 truncate">{it.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
  const current = items.find((i) => i.id === active)

  return (
    <nav aria-label="Table of contents" data-slot="floating-toc" className={cn("sticky top-[24px] w-full max-w-[248px] self-start", className)} {...props}>
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("ca-card grid gap-[10px] p-[18px]", collapse === "auto" && "hidden lg:grid")}>
          <span className="ca-micro px-[10px] uppercase">{title}</span>
          {list}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={pillRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="ca-dock ca-press inline-flex h-[42px] max-w-full cursor-pointer items-center gap-[8px] border border-border/80 px-[16px] text-[13px] font-normal text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
          >
            <TextAlignStart className="size-[15px] shrink-0 text-(--ca-cerulean)" strokeWidth={1.35} aria-hidden />
            <span className="truncate">{current?.label ?? title}</span>
            <ChevronDown className={cn("size-[15px] shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180")} strokeWidth={1.35} aria-hidden />
          </button>
          {open && (
            <div className="ca-float absolute top-full left-0 z-50 mt-[10px] w-[248px] rounded-[24px] p-[12px]">
              <span className="ca-micro block px-[10px] pt-[4px] pb-[8px] uppercase">{title}</span>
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
