"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cyanotype/button"

/**
 * Carousel · Cyanotype Plan
 * Blueprint scroll-snap viewport (.hb-board frame + 16px slide spacing), circular 36px .hb-indicator
 * previous/next discs, and a recessed .hb-tray pagination bar with expanding ruler ticks and mono sheet counter.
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
  const [state, setState] = React.useState({ index: 0, count: 0, canScrollPrev: false, canScrollNext: false })
  const vertical = orientation === "vertical"

  const slides = () => Array.from(viewportRef.current?.children ?? []) as HTMLElement[]

  const update = React.useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const pos = vertical ? el.scrollTop : el.scrollLeft
    const max = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth
    const items = Array.from(el.children) as HTMLElement[]
    let index = 0
    let best = Infinity
    items.forEach((it, i) => {
      const d = Math.abs((vertical ? it.offsetTop : it.offsetLeft) - pos)
      if (d < best) [best, index] = [d, i]
    })
    if (max > 0 && pos >= max - 1) index = items.length - 1
    setState((s) =>
      s.index === index && s.count === items.length && s.canScrollPrev === pos > 1 && s.canScrollNext === pos < max - 1
        ? s
        : { index, count: items.length, canScrollPrev: pos > 1, canScrollNext: pos < max - 1 }
    )
  }, [vertical])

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

  const indexRef = React.useRef(state.index)
  React.useEffect(() => {
    if (indexRef.current !== state.index) onIndexChange?.(state.index)
    indexRef.current = state.index
  }, [state.index, onIndexChange])

  const scrollTo = React.useCallback(
    (i: number) => {
      const el = viewportRef.current
      const target = slides()[Math.max(0, Math.min(i, slides().length - 1))]
      if (!el || !target) return
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      el.scrollTo({ [vertical ? "top" : "left"]: vertical ? target.offsetTop : target.offsetLeft, behavior: smooth ? "smooth" : "auto" })
    },
    [vertical]
  )

  const value: CarouselContextValue = {
    viewportRef,
    orientation,
    ...state,
    scrollTo,
    scrollPrev: () => scrollTo(state.index - 1),
    scrollNext: () => scrollTo(state.index + 1),
    update,
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const prev = vertical ? "ArrowUp" : "ArrowLeft"
    const next = vertical ? "ArrowDown" : "ArrowRight"
    if (e.key === prev) {
      e.preventDefault()
      value.scrollPrev()
    } else if (e.key === next) {
      e.preventDefault()
      value.scrollNext()
    }
  }

  return (
    <CarouselContext.Provider value={value}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        data-orientation={orientation}
        onKeyDownCapture={onKeyDown}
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
      className="hb-grid overflow-hidden rounded-(--hb-r-board) border border-(--hb-hair) [contain:inline-size] has-[[data-slot=carousel-content]:focus-visible]:border-primary has-[[data-slot=carousel-content]:focus-visible]:outline-[1.5px] has-[[data-slot=carousel-content]:focus-visible]:outline-primary"
    >
      <div
        ref={viewportRef}
        data-slot="carousel-content"
        tabIndex={0}
        className={cn(
          "relative flex snap-mandatory overflow-auto overscroll-contain outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          orientation === "horizontal" ? "-ms-(--hb-gap-node) snap-x" : "-mt-(--hb-gap-node) flex-col snap-y",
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
  const [n, setN] = React.useState(0)
  React.useEffect(() => {
    const el = ref.current
    if (el?.parentElement) setN(Array.prototype.indexOf.call(el.parentElement.children, el) + 1)
  }, [count])
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      aria-label={n ? `${n} of ${count}` : undefined}
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full snap-start",
        orientation === "horizontal" ? "ps-(--hb-gap-node)" : "pt-(--hb-gap-node)",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({ className, variant = "secondary", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollPrev, scrollPrev } = useCarousel()
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "hb-overlay hb-indicator absolute rounded-full border-(--hb-rule) hover:border-primary hover:bg-(--hb-select) hover:text-primary disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 start-[14px] -translate-y-1/2" : "top-[14px] start-1/2 -translate-x-1/2 rotate-90",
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

function CarouselNext({ className, variant = "secondary", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollNext, scrollNext } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "hb-overlay hb-indicator absolute rounded-full border-(--hb-rule) hover:border-primary hover:bg-(--hb-select) hover:text-primary disabled:opacity-0",
        orientation === "horizontal" ? "top-1/2 end-[14px] -translate-y-1/2" : "bottom-[14px] start-1/2 -translate-x-1/2 rotate-90",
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

/** Blueprint ruler pagination strip with expanding tick and mono sheet counter. */
function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { count, index, scrollTo } = useCarousel()
  return (
    <div data-slot="carousel-dots" className={cn("flex items-center justify-center pt-[14px]", className)} {...props}>
      <div className="hb-tray gap-[6px] px-[10px] py-[5px]">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index || undefined}
            onClick={() => scrollTo(i)}
            className="h-[4px] w-[10px] cursor-pointer rounded-(--hb-r-check) bg-(--hb-rule)/55 transition-[width,background-color] duration-140 ease-(--hb-ease) outline-none hover:bg-(--hb-dash) focus-visible:outline-[1.5px] focus-visible:outline-primary aria-current:w-[24px] aria-current:bg-primary motion-reduce:transition-none"
          />
        ))}
        {count > 0 && (
          <span className="hb-coord ms-[8px] text-(--hb-ink-dim)" aria-hidden>
            [{String(index + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}]
          </span>
        )}
      </div>
    </div>
  )
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots, useCarousel }
