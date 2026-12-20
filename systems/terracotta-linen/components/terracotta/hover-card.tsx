"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Terracotta Linen
 * 12px-radius preview surface bounded by a 0.5px 30%-ink hairline with measured float elevation (0 2px 8px) and
 * 16px interior padding; trigger links carry a 0.5px warm underline that turns terracotta on hover or open.
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "tl-focus cursor-pointer rounded-(--tl-r-xs) font-medium text-foreground underline decoration-(--tl-wash-line) decoration-[0.5px] underline-offset-[4px] outline-none hover:text-(--tl-brand-text) hover:decoration-primary data-popup-open:text-(--tl-brand-text) data-popup-open:decoration-primary",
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
            "tl-folio-card tl-frame z-50 w-[296px] max-w-(--available-width) origin-(--transform-origin) rounded-(--tl-r-menu) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover p-(--tl-pad-card) font-tl-sans text-(length:--tl-text-body) leading-(--tl-leading) text-popover-foreground shadow-tl-float outline-none transition-[opacity,scale] duration-(--tl-quick) ease-(--tl-ease) data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
