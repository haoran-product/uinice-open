"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Citron Block
 * Floating 16px-padded neo-brutal preview card (.cb-overlay) measured from the kit: 2px black border,
 * 5px corners, 4px 4px hard shadow, 14px/20px medium copy, triggered by a bold 2px-underlined link.
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "cursor-pointer rounded-(--cb-radius) px-[2px] font-bold text-foreground underline decoration-border decoration-2 underline-offset-[4px] transition-colors outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-popup-open:bg-primary data-popup-open:text-primary-foreground",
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
            "cb-overlay z-50 w-[280px] max-w-(--available-width) origin-(--transform-origin) p-[16px] text-[14px] leading-[20px] font-medium outline-none transition-[opacity,translate] duration-(--cb-quick) ease-cb data-ending-style:-translate-y-[4px] data-ending-style:opacity-0 data-starting-style:-translate-y-[4px] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
