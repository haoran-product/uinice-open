"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Carbon Edge
 * Measured IBM Carbon v11 Toggle: 48x24px pill (sm 32x16px) with exact 3px inner padding, 18px (sm 10px) white circular thumb, Gray 50 (#8d8d8d) off track, Carbon Green 60 (#198038) on track, and crisp 2px solid focus outline.
 *   <label className="flex items-center gap-2"><Switch defaultChecked />Weekly report</label>   size="sm" → 32×16.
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-110 ease-ce outline-none after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ce-focus) aria-invalid:outline-2 aria-invalid:outline-(--ce-danger) data-checked:bg-(--ce-toggle-on) data-unchecked:bg-(--ce-toggle-off) data-disabled:cursor-not-allowed data-disabled:opacity-40 data-[size=default]:h-6 data-[size=default]:w-12 data-[size=sm]:h-4 data-[size=sm]:w-8 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-(--ce-toggle-knob) transition-transform duration-110 ease-ce group-data-[size=default]/switch:size-[18px] group-data-[size=sm]/switch:size-[10px] group-data-[size=default]/switch:data-checked:translate-x-6 group-data-[size=sm]/switch:data-checked:translate-x-4 motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
