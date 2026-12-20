"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helve/button"

/**
 * Carousel · Helve Foundry
 * Native CSS scroll-snap specimen strip: 1px hairline viewport with 16px slide gutter, 39px circular .ha-orb
 * navigation controls, and flat 0px slide rules paired with an IBM Plex Mono folio readout 01/04.
 *   <Carousel><CarouselContent><CarouselItem>…</CarouselItem>…</CarouselContent><CarouselPrevious /><CarouselNext /><CarouselDots /></Carousel>
 */
type CarouselContextValue = {
  viewportRef: React.RefObject<HTMLDivElement | null>
  orientation: "horizontal" | "vertical"
  index: number
  count: number
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollTo: (index: number) => void
  scrollPrev: () => void
  scrollNext: () => void
  update: () => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error("Place carousel parts inside <Carousel />.")
  return ctx
}

function Carousel({
  className,
  orientation = "horizontal",
  onIndexChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  onIndexChange?: (index: number) => void
}) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null)
  const [snap, setSnap] = React.useState({ index: 0, count: 0, canScrollPrev: false, canScrollNext: false })
  const isVert = orientation === "vertical"

  const getSlides = () => Array.from(viewportRef.current?.children ?? []) as HTMLElement[]

  const update = React.useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const pos = isVert ? el.scrollTop : el.scrollLeft
    const limit = isVert ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth
    const list = Array.from(el.children) as HTMLElement[]
    let nearest = 0
    let best = Infinity
    list.forEach((node, i) => {
      const d = Math.abs((isVert ? node.offsetTop : node.offsetLeft) - pos)
      if (d < best) [best, nearest] = [d, i]
    })
    if (limit > 0 && pos >= limit - 1) nearest = list.length - 1
    setSnap((prev) =>
      prev.index === nearest &&
      prev.count === list.length &&
      prev.canScrollPrev === (pos > 1) &&
      prev.canScrollNext === (pos < limit - 1)
        ? prev
        : { index: nearest, count: list.length, canScrollPrev: pos > 1, canScrollNext: pos < limit - 1 }
    )
  }, [isVert])

  React.useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    update()
    el.addEventListener("scroll", update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener("scroll", update)
      ro.disconnect()
    }
  }, [update])

  const lastIndex = React.useRef(snap.index)
  React.useEffect(() => {
    if (lastIndex.current !== snap.index) onIndexChange?.(snap.index)
    lastIndex.current = snap.index
  }, [snap.index, onIndexChange])

  const scrollTo = React.useCallback(
    (targetIdx: number) => {
      const el = viewportRef.current
      const list = getSlides()
      const target = list[Math.max(0, Math.min(targetIdx, list.length - 1))]
      if (!el || !target) return
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      el.scrollTo({ [isVert ? "top" : "left"]: isVert ? target.offsetTop : target.offsetLeft, behavior: smooth ? "smooth" : "auto" })
    },
    [isVert]
  )

  const ctxValue: CarouselContextValue = {
    viewportRef,
    orientation,
    ...snap,
    scrollTo,
    scrollPrev: () => scrollTo(snap.index - 1),
    scrollNext: () => scrollTo(snap.index + 1),
    update,
  }

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const prevKey = isVert ? "ArrowUp" : "ArrowLeft"
    const nextKey = isVert ? "ArrowDown" : "ArrowRight"
    if (e.key === prevKey) {
      e.preventDefault()
      ctxValue.scrollPrev()
    } else if (e.key === nextKey) {
      e.preventDefault()
      ctxValue.scrollNext()
    }
  }

  return (
    <CarouselContext.Provider value={ctxValue}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-orientation={orientation}
        onKeyDownCapture={handleKey}
        className={cn("group/carousel relative", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { viewportRef, orientation, update } = useCarousel()
  React.useEffect(update, [children, update])
  return (
    <div
      data-slot="carousel-viewport"
      className="overflow-hidden rounded-(--ha-ctl-r) [contain:inline-size] has-[[data-slot=carousel-content]:focus-visible]:outline-2 has-[[data-slot=carousel-content]:focus-visible]:outline-offset-2 has-[[data-slot=carousel-content]:focus-visible]:outline-primary"
    >
      <div
        ref={viewportRef}
        data-slot="carousel-content"
        tabIndex={0}
        className={cn(
          "relative flex snap-mandatory overflow-auto overscroll-contain outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          orientation === "horizontal" ? "-ml-[16px] snap-x" : "-mt-[16px] flex-col snap-y",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation, count } = useCarousel()
  const ref = React.useRef<HTMLDivElement>(null)
  const [pos, setPos] = React.useState(0)
  React.useEffect(() => {
    const el = ref.current
    if (el?.parentElement) setPos(Array.prototype.indexOf.call(el.parentElement.children, el) + 1)
  }, [count])
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      aria-label={pos ? `${pos} of ${count}` : undefined}
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", orientation === "horizontal" ? "pl-[16px]" : "pt-[16px]", className)}
      {...props}
    />
  )
}

function CarouselPrevious({ className, variant = "outline", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollPrev, scrollPrev } = useCarousel()
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "ha-orb absolute disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 left-[14px] -translate-y-1/2" : "top-[14px] left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({ className, variant = "outline", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollNext, scrollNext } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "ha-orb absolute disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 right-[14px] -translate-y-1/2" : "bottom-[14px] left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

/** Flat 0px specimen rule ticks paired with a IBM Plex Mono folio readout. */
function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { count, index, scrollTo } = useCarousel()
  const pad = (n: number) => String(n).padStart(2, "0")
  return (
    <div data-slot="carousel-dots" className={cn("flex items-center justify-between gap-[12px] border-t border-(--ha-hair) pt-[12px]", className)} {...props}>
      <div className="flex items-center gap-[6px]">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index || undefined}
            onClick={() => scrollTo(i)}
            className="h-[3px] w-[14px] cursor-pointer rounded-(--ha-ctl-r) bg-(--ha-well) transition-[width,background-color] duration-(--ha-medium) ease-ha outline-none hover:bg-(--ha-dim) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-current:w-[34px] aria-current:bg-primary motion-reduce:transition-none"
          />
        ))}
      </div>
      {count > 0 && (
        <span aria-hidden className="ha-index ha-num text-[11px] text-(--ha-dim)">
          {pad(index + 1)}/{pad(count)}
        </span>
      )}
    </div>
  )
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots, useCarousel }
