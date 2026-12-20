"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Sage Botanica
 * Botanical toggle: 44×24px capsule track (32×18px for sm) with an 18px rounded-squircle thumb (8px radius, zero shadow).
 * Off rests in tonal scoop wash (--sb-scoop); on fills herbal sage primary with misty-card thumb.
 */
function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-[180ms] ease-(--sb-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:outline-[1.5px] aria-invalid:outline-destructive data-checked:bg-primary data-unchecked:bg-(--sb-scoop) data-disabled:cursor-not-allowed data-disabled:opacity-45 data-[size=default]:h-[24px] data-[size=default]:w-[44px] data-[size=sm]:h-[18px] data-[size=sm]:w-[32px] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-[8px] bg-card transition-[translate,background-color] duration-[180ms] ease-(--sb-ease) group-data-[size=default]/switch:size-[18px] group-data-[size=sm]/switch:size-[12px] group-data-[size=sm]/switch:rounded-[5px] data-checked:bg-primary-foreground group-data-[size=default]/switch:data-checked:translate-x-[20px] group-data-[size=sm]/switch:data-checked:translate-x-[14px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
