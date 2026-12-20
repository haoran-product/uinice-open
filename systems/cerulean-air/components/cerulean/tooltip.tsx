"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Cerulean Air
 * Full-pill ocean-ink callout (.ca-callout-pill, 12px regular text, shadow-ca-dock) matching Cerulean Air's floating map callouts,
 * or tone="light" for a crisp white 16px .ca-float hover pill.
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
  tone = "ink",
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & {
    tone?: "ink" | "light"
  }) {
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
          data-tone={tone}
          className={cn(
            "relative z-50 inline-flex w-fit max-w-[280px] origin-(--transform-origin) items-center gap-[6px] text-[12px] leading-[1.35] font-normal transition-[opacity,scale] duration-150 ease-ca has-data-[slot=kbd]:pr-[8px] data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
            tone === "light"
              ? "ca-float rounded-full px-[14px] py-[7px] text-foreground **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[18px]"
              : "ca-callout-pill shadow-ca-dock **:data-[slot=kbd]:ml-[4px] **:data-[slot=kbd]:h-[18px] **:data-[slot=kbd]:border-transparent **:data-[slot=kbd]:bg-background/15 **:data-[slot=kbd]:text-background",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow
            className={cn(
              "size-[7px] rotate-45 data-[side=bottom]:-top-[3.5px] data-[side=inline-end]:-left-[3.5px] data-[side=inline-start]:-right-[3.5px] data-[side=left]:-right-[3.5px] data-[side=right]:-left-[3.5px] data-[side=top]:-bottom-[3.5px]",
              tone === "light" ? "bg-popover" : "bg-foreground"
            )}
          />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
