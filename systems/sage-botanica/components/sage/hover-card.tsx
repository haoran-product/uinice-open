"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Sage Botanica
 * Floating read-only botanical preview card (.sb-canopy: 14px/28px leaf-cut corners, canopy shadow, 18px pad) triggered
 * from a stem-underlined inline phrase. For interactive actions, prefer Dialog or Sheet.
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "cursor-pointer rounded-[6px] font-semibold text-(--sb-brand-text) underline decoration-primary/55 decoration-[1.5px] underline-offset-[4px] outline-none hover:decoration-primary focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-popup-open:decoration-primary",
        className
      )}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 10,
  align = "center",
  alignOffset = 0,
  ...props
}: PreviewCardPrimitive.Popup.Props &
  Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn(
            "sb-canopy z-50 w-[296px] max-w-(--available-width) origin-(--transform-origin) p-[18px] text-[13px] leading-[20px] outline-none transition-[opacity,scale] duration-[180ms] ease-(--sb-ease) data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
