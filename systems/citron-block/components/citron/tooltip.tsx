"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Citron Block
 * Solid citron neo-brutal tag measured from the kit: 32px height, 12px/6px padding, 5px corners,
 * 2px solid black border, 2px hard shadow, and 14px/20px DM Sans Bold pure black ink.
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
            "relative z-50 inline-flex min-h-[32px] w-fit max-w-xs origin-(--transform-origin) items-center gap-[8px] rounded-(--cb-radius) border-2 border-border bg-primary px-[12px] py-[6px] text-[14px] leading-[20px] font-bold text-primary-foreground shadow-cb-tight transition-[opacity,translate] duration-100 ease-cb has-data-[slot=kbd]:pr-[8px] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[20px]",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-[8px] rotate-45 border-border bg-primary data-[side=bottom]:-top-[5px] data-[side=bottom]:border-t-2 data-[side=bottom]:border-l-2 data-[side=left]:-right-[5px] data-[side=left]:border-t-2 data-[side=left]:border-r-2 data-[side=right]:-left-[5px] data-[side=right]:border-b-2 data-[side=right]:border-l-2 data-[side=top]:-bottom-[5px] data-[side=top]:border-r-2 data-[side=top]:border-b-2" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
