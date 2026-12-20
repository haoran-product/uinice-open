"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Riso Press
 * A tiny ink stat band: solid ink fill with a 3px drum-1 top rule, pad 6/12,
 * mono 9px bold +18% caps, square cut, no arrow and no shadow.
 * <Tooltip><TooltipTrigger>Run</TooltipTrigger><TooltipContent>Press run · 1,200</TooltipContent></Tooltip>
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
            "dr-stat-band max-w-[260px] origin-(--transform-origin) rounded-none font-dr-mono text-[9px] leading-[1.3] font-bold tracking-[0.18em] uppercase duration-(--dr-quick) data-ending-style:translate-y-[2px] data-ending-style:opacity-0 data-instant:duration-0 data-starting-style:translate-y-[2px] data-starting-style:opacity-0 motion-safe:transition-[opacity,translate] [&_[data-slot=kbd]]:ms-[4px]",
            className
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
