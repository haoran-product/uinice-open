"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

/**
 * HoverCard · Cerulean Air
 * 24px floating preview panel (.ca-float, p 20px, Elevation/Float shadow; or tone="atmos" for luminous cerulean preview),
 * triggered from a calm sky-tinted inline link pill.
 */
function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn(
        "cursor-pointer rounded-full px-[6px] py-[1px] font-medium text-(--ca-tint-ink) underline decoration-(--ca-line-strong) decoration-1 underline-offset-[4px] outline-none transition-colors hover:bg-(--ca-tint)/60 hover:decoration-(--ca-cerulean) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-popup-open:bg-(--ca-tint)",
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
  tone = "default",
  ...props
}: PreviewCardPrimitive.Popup.Props &
  Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & {
    tone?: "default" | "atmos"
  }) {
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
          data-tone={tone}
          className={cn(
            "z-50 w-[304px] max-w-(--available-width) origin-(--transform-origin) rounded-[24px] p-[20px] text-[13px] outline-none transition-[opacity,scale] duration-200 ease-ca data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none",
            tone === "atmos" ? "ca-atmos shadow-ca-dock" : "ca-float",
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
