"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Cyanotype Plan
 * Blueprint reference callout on Base UI PreviewCard: dashed blueprint underline trigger opening a floating
 * 8px .hb-overlay artboard card (20px padding, 2px top primary bar, 0 12px 48px float lift).
 *   <HoverCard><HoverCardTrigger href="/customers/lena">Hannah Lindholm</HoverCardTrigger>
 *     <HoverCardContent>…details…</HoverCardContent></HoverCard>
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "hb-press cursor-pointer rounded-(--hb-r-check) font-medium text-(--hb-brand-text) underline decoration-(--hb-dash) decoration-dashed decoration-1 underline-offset-[4px] outline-none transition-colors duration-(--hb-quick) ease-(--hb-ease) hover:decoration-primary hover:decoration-solid focus-visible:outline-[1.5px] focus-visible:outline-primary data-popup-open:decoration-primary data-popup-open:decoration-solid",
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
            "hb-overlay hb-node z-50 w-[304px] max-w-(--available-width) origin-(--transform-origin) border-t-2 border-t-primary p-(--hb-pad-node) font-hb-sans text-[14px] leading-[20px] outline-none transition-[opacity,scale] duration-(--hb-quick) ease-(--hb-ease) data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
