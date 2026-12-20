"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Cerulean Air
 * 46×26px full-pill capsule switch (sm 34×20px): --ca-well sky track when off, solid cerulean when on,
 * and a crisp white floating thumb with Elevation/Soft lift and a delicate 6px cerulean status dot when checked.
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-200 ease-ca outline-none after:absolute after:-inset-[6px] focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:outline-[1.5px] aria-invalid:outline-destructive data-checked:bg-primary data-unchecked:bg-(--ca-well) data-disabled:cursor-not-allowed data-disabled:opacity-45 data-[size=default]:h-[26px] data-[size=default]:w-[46px] data-[size=sm]:h-[20px] data-[size=sm]:w-[34px] motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none grid place-items-center rounded-full bg-white shadow-ca-soft transition-[translate,background-color] duration-200 ease-ca after:block after:rounded-full after:bg-transparent after:transition-colors group-data-[size=default]/switch:size-[20px] group-data-[size=default]/switch:after:size-[6px] group-data-[size=sm]/switch:size-[14px] group-data-[size=sm]/switch:after:size-[4px] data-checked:bg-primary-foreground data-checked:after:bg-(--ca-cerulean) group-data-[size=default]/switch:data-checked:translate-x-[20px] group-data-[size=sm]/switch:data-checked:translate-x-[14px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
