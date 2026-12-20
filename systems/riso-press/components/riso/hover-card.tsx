"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Riso Press
 * A clipping pinned beside a footnote: paper stock in a 2px ink frame with the 3px blue plate off register,
 * square cut, 300px wide, pad 18/14; the trigger is a link set on a 2px drum-2 under-rule. Previews only.
 * <HoverCard><HoverCardTrigger href="/press/lena">Lena Fischer</HoverCardTrigger><HoverCardContent>…</HoverCardContent></HoverCard>
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "cursor-pointer border-b-2 border-(--dr-ink-blue) font-semibold text-foreground no-underline outline-none hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-popup-open:border-primary data-popup-open:text-(--dr-brand-text)",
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
            "dr-overlay flex w-[300px] max-w-(--available-width) origin-(--transform-origin) flex-col gap-[10px] rounded-none px-[18px] py-[14px] text-[14px] leading-[1.5] outline-none duration-(--dr-medium) ease-dr-move data-ending-style:translate-y-[4px] data-ending-style:opacity-0 data-starting-style:translate-y-[4px] data-starting-style:opacity-0 motion-safe:transition-[opacity,translate]",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
