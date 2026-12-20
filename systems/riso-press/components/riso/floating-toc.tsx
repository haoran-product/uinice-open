"use client"

import * as React from "react"
import { ChevronDown, TextAlignStart } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * FloatingToc · Riso Press
 * Margin folio index with a 3px ink head rule and .dr-kicker heading; active section reverses to solid ink with a 6px drum-1 dot.
 * Collapses into a 30px .dr-plate button + .dr-overlay index sheet below `lg` (or always with `collapse="always"`).
 * <FloatingToc items={[{ id: "overview", label: "Overview" }, { id: "measures", label: "Measures", level: 2 }]} />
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
  /** "auto": trigger below lg · "always": trigger · "never": full index rail. */
  collapse?: "auto" | "always" | "never"
  /** Scroll offset in px for sticky headers. */
  offset?: number
  rootRef?: React.RefObject<HTMLElement | null>
}) {
  const [currentId, setCurrentId] = React.useState(items[0]?.id)
  const [expanded, setExpanded] = React.useState(false)
  const triggerWrapRef = React.useRef<HTMLDivElement>(null)
  const lockTimer = React.useRef(0)
  const idKey = items.map((i) => i.id).join("|")

  React.useEffect(() => {
    const nodes = idKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (!nodes.length) return
    const inView = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id)
          else inView.delete(entry.target.id)
        }
        const first = nodes.find((n) => inView.has(n.id))
        if (first && performance.now() > lockTimer.current) setCurrentId(first.id)
      },
      { root: rootRef?.current ?? null, rootMargin: `-${offset}px 0px -55% 0px` }
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [idKey, offset, rootRef])

  React.useEffect(() => {
    if (!expanded) return
    const closeOutside = (e: PointerEvent) => {
      if (!triggerWrapRef.current?.contains(e.target as Node)) setExpanded(false)
    }
    const closeEsc = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false)
    document.addEventListener("pointerdown", closeOutside)
    document.addEventListener("keydown", closeEsc)
    return () => {
      document.removeEventListener("pointerdown", closeOutside)
      document.removeEventListener("keydown", closeEsc)
    }
  }, [expanded])

  const jumpTo = (e: React.MouseEvent, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    setCurrentId(id)
    lockTimer.current = e.timeStamp + 900
    setExpanded(false)
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const container = rootRef?.current
    if (container) {
      container.scrollTo({
        top: target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - offset,
        behavior: smooth ? "smooth" : "auto",
      })
    } else {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: smooth ? "smooth" : "auto" })
    }
    history.replaceState(null, "", `#${id}`)
  }

  const indexList = (
    <ul className="grid divide-y divide-foreground/25 border-b border-foreground/25">
      {items.map((entry) => {
        const isCurrent = currentId === entry.id
        return (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              onClick={(e) => jumpTo(e, entry.id)}
              aria-current={isCurrent ? "location" : undefined}
              data-level={entry.level ?? 1}
              className="flex min-h-(--dr-ctl-h-sm) items-center gap-[8px] px-[10px] py-[4px] font-dr-mono text-[10px] font-bold tracking-[0.15em] text-muted-foreground uppercase transition-colors outline-none hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-[current]:bg-foreground aria-[current]:text-background data-[level=2]:pl-[22px]"
            >
              <span
                aria-hidden
                className={cn(
                  "size-[6px] shrink-0 rounded-full",
                  isCurrent ? "bg-primary" : "border border-foreground/40 bg-transparent"
                )}
              />
              <span className="truncate">{entry.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
  const activeItem = items.find((i) => i.id === currentId)

  return (
    <nav
      aria-label="Table of contents"
      data-slot="floating-toc"
      className={cn("sticky top-[24px] w-full max-w-[248px] self-start", className)}
      {...props}
    >
      {collapse !== "always" && (
        <div data-slot="floating-toc-list" className={cn("grid gap-[10px] border-t-[3px] border-(--dr-rule) pt-[12px]", collapse === "auto" && "hidden lg:grid")}>
          <span className="dr-kicker">{title}</span>
          {indexList}
        </div>
      )}
      {collapse !== "never" && (
        <div ref={triggerWrapRef} data-slot="floating-toc-pill" className={cn("relative w-fit", collapse === "auto" && "lg:hidden")}>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="dr-plate inline-flex h-(--dr-ctl-h-sm) max-w-full cursor-pointer items-center gap-[8px] rounded-none px-[12px] font-dr-mono text-[10px] font-bold tracking-[0.18em] uppercase outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
          >
            <TextAlignStart className="size-[12px] shrink-0 text-primary" aria-hidden />
            <span className="truncate">{activeItem?.label ?? title}</span>
            <ChevronDown className={cn("size-[12px] shrink-0 text-muted-foreground transition-transform", expanded && "rotate-180")} aria-hidden />
          </button>
          {expanded && (
            <div className="dr-overlay absolute top-full left-0 z-50 mt-[8px] w-[240px] rounded-none p-[12px]">
              <span className="dr-kicker mb-[8px] block">{title}</span>
              {indexList}
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export { FloatingToc }
export type { TocItem }
