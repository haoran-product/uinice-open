"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Helios HUD
 * Telemetry preview probe on Base UI PreviewCard: opens when the pointer rests on the trigger link or the link gets keyboard focus.
 * Trigger: inline link with a dashed cyan underline that turns solid amber while the probe is open.
 * Content: 288px popover panel with a 1.5px amber leader line pointing at the trigger, 1.5px frame, four corner brackets, 3px amber top rail, 20px padding, hard offset overlay shadow, no radius.
 * Text inside defaults to 13px Archivo; put a mono ID line first (e.g. "OP-114 // CUSTOMER") to match the HUD header style.
 * For previews only; put real actions in a Popover or Dialog.
 *   <HoverCard><HoverCardTrigger href="/customers/lena">Lena Fischer</HoverCardTrigger>
 *     <HoverCardContent>…avatar, name, two lines of context…</HoverCardContent></HoverCard>
 * Open delay is on the trigger: `<HoverCardTrigger delay={300} closeDelay={150} />` (defaults 600 / 300 ms).
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "cursor-pointer rounded-none font-medium text-foreground underline decoration-(--hh-cyan) decoration-dashed decoration-(length:--hh-hair) underline-offset-4 outline-none hover:text-(--hh-brand-text) hover:decoration-solid focus-visible:outline-(length:--hh-frame) focus-visible:outline-offset-2 focus-visible:outline-ring data-popup-open:text-(--hh-brand-text) data-popup-open:decoration-primary data-popup-open:decoration-solid",
        className
      )}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  children,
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
            "hh-brackets hh-rail-top z-50 w-72 max-w-(--available-width) origin-(--transform-origin) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-pad-tile) font-hh-sans text-hh-body text-popover-foreground shadow-hh-overlay outline-none transition-[opacity,translate] duration-(--hh-quick) ease-hh data-ending-style:translate-y-0.5 data-ending-style:opacity-0 data-starting-style:translate-y-0.5 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <PreviewCardPrimitive.Arrow
            data-slot="hover-card-leader"
            className="bg-primary data-[side=bottom]:-top-2 data-[side=bottom]:h-2 data-[side=bottom]:w-(--hh-frame) data-[side=top]:-bottom-2 data-[side=top]:h-2 data-[side=top]:w-(--hh-frame) data-[side=left]:-right-2 data-[side=left]:h-(--hh-frame) data-[side=left]:w-2 data-[side=right]:-left-2 data-[side=right]:h-(--hh-frame) data-[side=right]:w-2"
          />
          {children}
        </PreviewCardPrimitive.Popup>
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
