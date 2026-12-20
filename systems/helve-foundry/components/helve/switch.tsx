"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Helve Foundry
 * Flat 40×22px Swiss precision toggle (sm 34×18px): 2px micro-corner, 1px hairline track (.ha-switch-track), zero shadow.
 * Off = neutral well track with carbon block; On = flat cadmium cobalt-yellow track with deep carbon block shifted right.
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
        "ha-switch-track ha-focus peer group/switch inline-flex shrink-0 cursor-pointer items-center rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-(--ha-toggle-track) p-[2px] outline-none transition-[background-color,border-color] duration-(--ha-quick) ease-(--ha-ease) data-checked:border-transparent data-checked:bg-primary hover:border-foreground aria-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-40 h-[22px] w-[40px] data-[size=sm]:h-[18px] data-[size=sm]:w-[34px] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="ha-switch-knob pointer-events-none grid place-items-center rounded-[1px] bg-foreground data-checked:bg-primary-foreground transition-[translate,background-color] duration-(--ha-quick) ease-(--ha-ease) group-data-[size=default]/switch:size-[16px] group-data-[size=sm]/switch:size-[12px] group-data-[size=default]/switch:data-checked:translate-x-[18px] group-data-[size=sm]/switch:data-checked:translate-x-[16px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
