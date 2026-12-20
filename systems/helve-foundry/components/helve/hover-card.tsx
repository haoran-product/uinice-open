"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Helve Foundry
 * 2px carbon-crowned .ha-menu-panel preview sheet (304px wide, 18px padding) with crisp hairline frame and
 * --ha-float elevation. Trigger renders an ink baseline rule turning cadmium yellow on hover or open.
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "ha-focus cursor-pointer rounded-(--ha-ctl-r) border-b border-(--ha-ink-line) pb-px font-medium text-foreground transition-colors duration-(--ha-quick) ease-ha hover:border-b-primary hover:bg-(--ha-wash)/45 data-popup-open:border-b-primary data-popup-open:bg-(--ha-wash)/60",
        className
      )}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  ...props
}: PreviewCardPrimitive.Popup.Props & Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="isolate z-50">
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn(
            "ha-menu-panel z-50 w-[304px] max-w-(--available-width) origin-(--transform-origin) border border-(--ha-ink-line) bg-popover p-[18px] text-[14px] leading-[1.48] text-popover-foreground shadow-(--ha-float) outline-none transition-[opacity,scale] duration-(--ha-quick) ease-ha data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
