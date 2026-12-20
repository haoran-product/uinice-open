"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Helve Foundry
 * Square-cut reversed carbon placard (.ha-plate, 0px corners, 11px IBM Plex Mono +0.04em) with a 6px carbon
 * pointer diamond and compact inline Kbd badges.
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
}: TooltipPrimitive.Popup.Props & Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="isolate z-50">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "ha-tooltip-plate relative z-50 inline-flex w-fit max-w-[280px] origin-(--transform-origin) items-center gap-[8px] rounded-(--ha-ctl-r) bg-(--ha-plate-bg) px-[10px] py-[5px] font-ha-mono text-[11px] leading-[1.3] font-medium text-(--ha-plate-ink) shadow-(--ha-float) transition-[opacity,scale] duration-(--ha-quick) ease-(--ha-ease) data-ending-style:scale-[0.96] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.96] data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[16px] **:data-[slot=kbd]:border-white/20 **:data-[slot=kbd]:bg-white/10 **:data-[slot=kbd]:text-white",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-[6px] rotate-45 bg-(--ha-plate-bg) data-[side=bottom]:-top-[3px] data-[side=inline-end]:-left-[3px] data-[side=inline-start]:-right-[3px] data-[side=left]:-right-[3px] data-[side=right]:-left-[3px] data-[side=top]:-bottom-[3px]" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
