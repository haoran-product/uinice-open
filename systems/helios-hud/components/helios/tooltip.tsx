"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

/**
 * Tooltip · Helios HUD
 * Square readout tag: --popover ground, 1.5px primary-rimmed frame, four-corner brackets and a hard offset overlay shadow (no clip-path, so the shadow survives).
 * Text is Azeret Mono 10.5px uppercase with 0.06em tracking.
 * Height floors at the 26px small-control size; padding is the 14px chip inset. Opens instantly (delay 0) and fades on exit.
 * Usage: <Tooltip><TooltipTrigger>…</TooltipTrigger><TooltipContent>NODE-04 // ONLINE</TooltipContent></Tooltip>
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
            "hh-brackets z-50 flex min-h-(--hh-ctl-sm) max-w-(--hh-readout-w) origin-(--transform-origin) items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-primary/70 bg-popover px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-label tracking-[0.06em] text-popover-foreground uppercase shadow-hh-overlay transition-[opacity,translate] duration-100 ease-hh data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-(--hh-gap-led) data-[side=top]:data-starting-style:translate-y-(--hh-gap-led) motion-reduce:transition-none **:data-[slot=kbd]:ms-(--hh-gap-led)",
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
