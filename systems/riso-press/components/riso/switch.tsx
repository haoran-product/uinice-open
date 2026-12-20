"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Riso Press
 * A type-case slot: a rectangular 2px ink frame with a square ink slug that slides across; on, the slot fills
 * with drum-1 ink and the slug turns paper. default 44×23, sm 34×18; hit area padded to 32px tall.
 * <Switch defaultChecked aria-label="Overprint" />  <Switch size="sm" />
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-none border-2 border-(--dr-rule) bg-transparent p-[2px] outline-none after:absolute after:-inset-y-[6px] after:inset-x-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-invalid:border-destructive data-checked:border-foreground data-checked:bg-(--dr-switch-on) data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40 data-[size=default]:h-(--dr-ctl-h-xs) data-[size=default]:w-[44px] data-[size=sm]:h-[18px] data-[size=sm]:w-[34px]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block aspect-square h-full rounded-none bg-foreground transition-[translate] duration-(--dr-quick) ease-dr-move data-checked:bg-(--dr-switch-thumb) group-data-[size=default]/switch:data-checked:translate-x-[21px] group-data-[size=sm]/switch:data-checked:translate-x-[16px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
