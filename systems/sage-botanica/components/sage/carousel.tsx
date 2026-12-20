"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/sage/button"

/**
 * Carousel · Sage Botanica
 * Native CSS scroll-snap carousel calibrated to Sage Botanica: asymmetric `rounded-[14px] rounded-bl-[28px]` slide
 * viewport, 45×45px (`rounded-[15px]`) `.sb-squircle` navigation tiles, and a `--sb-leaf` indicator pill tray
 * holding Sage Botanica's `15×5px` elongated active capsule beside `5×5px` resting dots.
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
      className="overflow-hidden rounded-[14px] rounded-bl-[28px] [contain:inline-size] has-[[data-slot=carousel-content]:focus-visible]:outline-[1.5px] has-[[data-slot=carousel-content]:focus-visible]:outline-offset-[2px] has-[[data-slot=carousel-content]:focus-visible]:outline-ring"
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
        orientation === "horizontal" ? "pl-[16px]" : "pt-[16px]",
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
        "sb-squircle absolute size-[45px] rounded-[15px] border border-(--sb-vein) bg-card/95 text-(--sb-brand-text) shadow-sb-canopy hover:bg-(--sb-leaf) disabled:opacity-0",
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

function CarouselNext({ className, variant = "secondary", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, canScrollNext, scrollNext } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "sb-squircle absolute size-[45px] rounded-[15px] border border-(--sb-vein) bg-card/95 text-(--sb-brand-text) shadow-sb-canopy hover:bg-(--sb-leaf) disabled:opacity-0",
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

/** Sage Botanica carousel indicators: 15×5px active elongated pill beside 5×5px quiet dots in a sage-wash tray. */
function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { count, index, scrollTo } = useCarousel()
  return (
    <div data-slot="carousel-dots" className={cn("flex justify-center pt-[14px]", className)} {...props}>
      <div className="inline-flex items-center gap-[7px] rounded-[12px] bg-(--sb-leaf)/80 px-[10px] py-[6px]">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index || undefined}
            onClick={() => scrollTo(i)}
            className="h-[5px] w-[5px] cursor-pointer rounded-full bg-(--sb-scoop) transition-[width,background-color] duration-[220ms] ease-(--sb-ease) outline-none hover:bg-(--sb-stem) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-current:w-[15px] aria-current:bg-primary motion-reduce:transition-none"
          />
        ))}
      </div>
    </div>
  )
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots, useCarousel }
