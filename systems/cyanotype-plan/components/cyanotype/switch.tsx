"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Cyanotype Plan
 * Cyanotype Plan precision drafting toggle switch: slim 32×12px rail (--hb-well-deep off,
 * primary/45 on) with an overhanging 18×18px circular knob carrying --hb-knob-lift shadow (sm: 26×10 rail + 14px knob).
 *   <label className="flex items-center gap-2"><Switch defaultChecked />Weekly report</label>   size="sm" → compact.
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center overflow-visible rounded-full border border-(--hb-hair) bg-(--hb-well-deep) transition-[background-color,border-color] duration-140 ease-(--hb-ease) outline-none after:absolute after:-inset-x-2 after:-inset-y-2.5 focus-visible:outline-[1.5px] focus-visible:outline-offset-[4px] focus-visible:outline-primary aria-invalid:border-destructive data-checked:border-primary/60 data-checked:bg-primary/40 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:mx-[2px] data-[size=default]:my-[3px] data-[size=default]:h-[12px] data-[size=default]:w-[32px] data-[size=sm]:mx-[2px] data-[size=sm]:my-[2px] data-[size=sm]:h-[10px] data-[size=sm]:w-[26px] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full border border-(--hb-rule) bg-card  transition-[translate,background-color,border-color] duration-140 ease-(--hb-ease) group-data-[size=default]/switch:size-[18px] group-data-[size=default]/switch:-translate-x-[2px] group-data-[size=sm]/switch:size-[14px] group-data-[size=sm]/switch:-translate-x-[2px] data-checked:border-primary data-checked:bg-primary group-data-[size=default]/switch:data-checked:translate-x-[15px] group-data-[size=sm]/switch:data-checked:translate-x-[13px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
