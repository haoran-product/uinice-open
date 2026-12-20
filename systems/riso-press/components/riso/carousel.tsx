"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/riso/button"

/**
 * Carousel · Riso Press
 * Native CSS scroll-snap proof strip: square-cut viewport with an 18px gutter, square .dr-plate prev/next controls,
 * and registration-bar indicators (28×4px active drum-1 bar, 10×4px ink ticks).
 * <Carousel><CarouselContent><CarouselItem>…</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /><CarouselDots /></Carousel>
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
  if (!ctx) throw new Error("useCarousel must be used within <Carousel />")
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
    const childrenList = Array.from(el.children) as HTMLElement[]
    let nearest = 0
    let minDiff = Infinity
    childrenList.forEach((node, i) => {
      const diff = Math.abs((isVert ? node.offsetTop : node.offsetLeft) - pos)
      if (diff < minDiff) [minDiff, nearest] = [diff, i]
    })
    if (limit > 0 && pos >= limit - 1) nearest = childrenList.length - 1
    setSnap((prev) =>
      prev.index === nearest &&
      prev.count === childrenList.length &&
      prev.canScrollPrev === (pos > 1) &&
      prev.canScrollNext === (pos < limit - 1)
        ? prev
        : { index: nearest, count: childrenList.length, canScrollPrev: pos > 1, canScrollNext: pos < limit - 1 }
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
      const node = list[Math.max(0, Math.min(targetIdx, list.length - 1))]
      if (!el || !node) return
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      el.scrollTo({
        [isVert ? "top" : "left"]: isVert ? node.offsetTop : node.offsetLeft,
        behavior: smooth ? "smooth" : "auto",
      })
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
      className="overflow-hidden rounded-none [contain:inline-size] has-[[data-slot=carousel-content]:focus-visible]:outline-2 has-[[data-slot=carousel-content]:focus-visible]:outline-offset-2 has-[[data-slot=carousel-content]:focus-visible]:outline-(--dr-ink-blue)"
    >
      <div
        ref={viewportRef}
        data-slot="carousel-content"
        tabIndex={0}
        className={cn(
          "relative flex snap-mandatory overflow-auto overscroll-contain outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          orientation === "horizontal" ? "-ml-[18px] snap-x" : "-mt-[18px] flex-col snap-y",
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
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", orientation === "horizontal" ? "pl-[18px]" : "pt-[18px]", className)}
      {...props}
    />
  )
}

function CarouselPrevious({ className, variant = "secondary", size = "icon-sm", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollPrev, scrollPrev } = useCarousel()
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute rounded-none disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 left-[12px] -translate-y-1/2" : "top-[12px] left-1/2 -translate-x-1/2 rotate-90",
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

function CarouselNext({ className, variant = "secondary", size = "icon-sm", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollNext, scrollNext } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute rounded-none disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 right-[12px] -translate-y-1/2" : "bottom-[12px] left-1/2 -translate-x-1/2 rotate-90",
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

/** Registration bar indicators: 10×4px ink ticks; active sheet widens to a 28×4px drum-1 bar. */
function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { count, index, scrollTo } = useCarousel()
  return (
    <div data-slot="carousel-dots" className={cn("flex items-center justify-center gap-[4px] pt-[12px]", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === index || undefined}
          onClick={() => scrollTo(i)}
          className="h-[4px] w-[10px] cursor-pointer rounded-none bg-foreground/30 transition-[width,background-color] duration-(--dr-medium) ease-dr outline-none hover:bg-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-current:w-[28px] aria-current:bg-primary motion-reduce:transition-none"
        />
      ))}
    </div>
  )
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots, useCarousel }
