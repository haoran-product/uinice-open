"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Carbon Edge
 * Measured IBM Carbon v11 high-contrast tooltip: inverted Gray 80 (#393939 light / #f4f4f4 dark), 2px crisp micro-corner, 16px horizontal padding, 12px/16px +0.32px tracking, and matching directional caret.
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
            "ce-label relative z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-2 rounded-[2px] border border-(--ce-shell-border) bg-(--ce-hc-bg) px-4 py-2 font-ce-sans text-[12px] leading-[16px] font-normal tracking-[0.32px] text-(--ce-hc-fg) shadow-ce-float transition-opacity duration-(--ce-fast) ease-ce has-data-[slot=kbd]:pr-2 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0 motion-reduce:transition-none **:data-[slot=kbd]:ml-1 **:data-[slot=kbd]:h-4",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-2 rotate-45 bg-(--ce-hc-bg) data-[side=bottom]:-top-1 data-[side=inline-end]:-left-1 data-[side=inline-start]:-right-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
