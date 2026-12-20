"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Sage Botanica
 * Compact 12px-radius botanical canopy pill (matching Sage Botanica's rating capsule radius) in deep leaf ink with light text,
 * canopy shadow, and 12px medium copy. Wrap the app or toolbar once in TooltipProvider.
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
  sideOffset = 8,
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
            "relative z-50 inline-flex w-fit max-w-[260px] origin-(--transform-origin) items-center gap-[6px] rounded-[12px] bg-foreground px-[11px] py-[6px] text-[12px] leading-none font-medium text-background shadow-sb-canopy transition-[opacity,scale] duration-[150ms] ease-(--sb-ease) has-data-[slot=kbd]:pr-[6px] data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[18px] **:data-[slot=kbd]:bg-background/15 **:data-[slot=kbd]:text-background",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-[8px] rotate-45 bg-foreground data-[side=bottom]:-top-[4px] data-[side=inline-end]:-left-[4px] data-[side=inline-start]:-right-[4px] data-[side=left]:-right-[4px] data-[side=right]:-left-[4px] data-[side=top]:-bottom-[4px]" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
