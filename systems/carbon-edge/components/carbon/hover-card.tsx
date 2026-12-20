"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Carbon Edge
 * Measured IBM Carbon v11 Popover preview (.ce-float): 0px sharp 288px floating sheet with 16px internal padding, 1px structural border, and measured 0 2px 6px rgba(0,0,0,0.3) drop shadow.
 * Trigger uses IBM Blue link ink with crisp 2px inset focus outline.
 *   <HoverCard><HoverCardTrigger href="/customers/lena">Lena Fischer</HoverCardTrigger>
 *     <HoverCardContent>…avatar, name, two lines of context…</HoverCardContent></HoverCard>
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "ce-focus cursor-pointer rounded-none font-normal text-(--ce-brand-text) underline decoration-(--ce-brand)/50 decoration-1 underline-offset-2 outline-none hover:decoration-(--ce-brand) data-popup-open:decoration-(--ce-brand)",
        className
      )}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 6,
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
            "ce-float z-50 w-[288px] max-w-(--available-width) origin-(--transform-origin) p-4 text-[14px] leading-[20px] tracking-[0.16px] outline-none transition-opacity duration-110 ease-ce data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
