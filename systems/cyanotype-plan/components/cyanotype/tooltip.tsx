"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Cyanotype Plan
 * High-contrast Prussian blueprint coordinate badge (.hb-plate micro tag: 4px radius --hb-r-ctl, 1px
 * --hb-hero-border, IBM Plex Mono 11px) with directional pointer arrow. Wrap the app or toolbar in TooltipProvider once.
 *   <Tooltip><TooltipTrigger render={<Button variant="secondary" size="icon-sm" />}><CopyIcon /></TooltipTrigger><TooltipContent>Copy link</TooltipContent></Tooltip>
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
            "hb-plate relative z-50 inline-flex w-fit max-w-[280px] origin-(--transform-origin) items-center gap-[6px] rounded-(--hb-r-ctl) px-[10px] py-[5px] font-hb-mono text-[11px] leading-[15px] shadow-(--hb-float) transition-[opacity,scale] duration-100 ease-(--hb-ease) has-data-[slot=kbd]:pe-[5px] data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ms-[4px] **:data-[slot=kbd]:h-[18px] **:data-[slot=kbd]:border-(--hb-hero-border)/60 **:data-[slot=kbd]:bg-transparent **:data-[slot=kbd]:text-(--hb-hero-muted)",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-[7px] rotate-45 bg-(--hb-hero-bg) data-[side=bottom]:-top-[4px] data-[side=inline-end]:-start-[4px] data-[side=inline-start]:-end-[4px] data-[side=left]:-end-[4px] data-[side=right]:-start-[4px] data-[side=top]:-bottom-[4px]" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
