"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Terracotta Linen
 * Crisp 6px-radius reversed warm-charcoal label (12px / 1.4, 8px horizontal padding, zero shadow) paired with a
 * subtle arrow and optional inline Kbd hint.
 */
function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 6,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "tl-folio-tip relative z-50 inline-flex w-fit max-w-[260px] origin-(--transform-origin) items-center gap-(--tl-gap-xs) rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-hair-strong) bg-foreground px-[9px] py-(--tl-py-xs) font-tl-sans text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-background transition-[opacity,scale] duration-(--tl-quick) ease-(--tl-ease) has-data-[slot=kbd]:pr-[4px] data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[16px] **:data-[slot=kbd]:border-background/20 **:data-[slot=kbd]:bg-background/15 **:data-[slot=kbd]:text-background",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-[6px] rotate-45 bg-foreground data-[side=bottom]:-top-[3px] data-[side=inline-end]:-left-[3px] data-[side=inline-start]:-right-[3px] data-[side=left]:-right-[3px] data-[side=right]:-left-[3px] data-[side=top]:-bottom-[3px]" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
