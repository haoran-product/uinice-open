"use client"

/**
 * Carousel · Linen Echo
 * 24px showcase banner rail (.le-banner-card) with snap-aligned slides, 32px 10px-radius
 * bordered arrow triggers (.le-outline-btn), and 6px hairline progress-bar slide tabs.
 */

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

type CarouselCtxValue = {
  orientation: "horizontal" | "vertical"
  viewportRef: React.RefObject<HTMLDivElement | null>
  count: number
  setCount: (n: number) => void
  index: number
  scrollTo: (i: number) => void
  scrollBy: (delta: number) => void
}

const CarouselCtx = React.createContext<CarouselCtxValue | null>(null)

function useCarousel() {
  const ctx = React.useContext(CarouselCtx)
  if (!ctx) throw new Error("Carousel subcomponents must be used inside <Carousel>")
  return ctx
}

function Carousel({
  className,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [count, setCount] = React.useState(0)
  const [index, setIndex] = React.useState(0)

  const scrollTo = React.useCallback(
    (target: number) => {
      const el = viewportRef.current
      if (!el || count <= 0) return
      const clamped = Math.max(0, Math.min(count - 1, target))
      setIndex(clamped)
      const child = el.children[clamped] as HTMLElement | undefined
      if (child) {
        if (orientation === "vertical") el.scrollTo({ top: child.offsetTop, behavior: "smooth" })
        else el.scrollTo({ left: child.offsetLeft, behavior: "smooth" })
      }
    },
    [count, orientation]
  )

  const scrollBy = React.useCallback(
    (delta: number) => {
      scrollTo(index + delta)
    },
    [index, scrollTo]
  )

  return (
    <CarouselCtx.Provider value={{ orientation, viewportRef, count, setCount, index, scrollTo, scrollBy }}>
      <div
        data-slot="carousel"
        data-orientation={orientation}
        role="region"
        aria-roledescription="carousel"
        className={cn("group/carousel relative flex w-full flex-col gap-[10px] font-le-sans", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselCtx.Provider>
  )
}

function CarouselContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { orientation, viewportRef, setCount } = useCarousel()
  const total = React.Children.count(children)

  React.useEffect(() => {
    setCount(total)
  }, [total, setCount])

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      className={cn(
        "flex snap-mandatory overflow-auto rounded-[24px] scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        orientation === "vertical" ? "flex-col snap-y gap-[10px]" : "flex-row snap-x gap-[12px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start overflow-hidden rounded-[24px]", className)}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { index, scrollBy } = useCarousel()
  return (
    <Button
      data-slot="carousel-previous"
      type="button"
      variant={variant}
      size={size}
      disabled={index <= 0}
      aria-label="Previous banner"
      onClick={() => scrollBy(-1)}
      className={cn("le-outline-btn size-[32px] rounded-[10px] p-0", className)}
      {...props}
    >
      <ChevronLeftIcon className="size-[15px]" />
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { index, count, scrollBy } = useCarousel()
  return (
    <Button
      data-slot="carousel-next"
      type="button"
      variant={variant}
      size={size}
      disabled={count > 0 && index >= count - 1}
      aria-label="Next banner"
      onClick={() => scrollBy(1)}
      className={cn("le-outline-btn size-[32px] rounded-[10px] p-0", className)}
      {...props}
    >
      <ChevronRightIcon className="size-[15px]" />
    </Button>
  )
}

function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { count, index, scrollTo } = useCarousel()
  if (count <= 1) return null
  return (
    <div
      data-slot="carousel-dots"
      role="tablist"
      aria-label="Showcase banners"
      className={cn("inline-flex items-center justify-center gap-[5px] py-[2px]", className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={`Banner ${i + 1}`}
          onClick={() => scrollTo(i)}
          className={cn(
            "le-focus h-[5px] cursor-pointer rounded-full transition-[width,background-color] duration-[150ms] ease-(--le-ease)",
            i === index ? "w-[24px] bg-(--le-ink)" : "w-[8px] bg-(--le-edge-strong) hover:bg-(--le-muted)"
          )}
        />
      ))}
    </div>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  useCarousel,
}
