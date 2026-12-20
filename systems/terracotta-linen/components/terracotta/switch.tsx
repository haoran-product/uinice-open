"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Terracotta Linen
 * Measured toggle switch: 36×20px default (28×16px sm) pill track on warm linen with a 0.5px 30%-ink
 * hairline when off, switching to solid matte terracotta with zero border when on. Crisp 15px (11px sm) thumb, zero shadow.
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
        "tl-focus peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-(--tl-linen) p-[2px] transition-[background-color,border-color] duration-(--tl-quick) ease-(--tl-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] hover:border-(--tl-hair-strong) aria-invalid:border-(--tl-danger-border) data-checked:border-transparent data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 data-[size=default]:h-[20px] data-[size=default]:w-[36px] data-[size=sm]:h-[16px] data-[size=sm]:w-[28px] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full border-(length:--tl-hair-w) border-(--tl-hair) bg-card transition-[translate,background-color,border-color] duration-(--tl-quick) ease-(--tl-ease) group-data-[size=default]/switch:size-[15px] group-data-[size=sm]/switch:size-[11px] data-checked:border-transparent data-checked:bg-white group-data-[size=default]/switch:data-checked:translate-x-[16px] group-data-[size=sm]/switch:data-checked:translate-x-[12px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
