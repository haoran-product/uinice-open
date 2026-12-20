"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

/**
 * Switch · Helios HUD
 * Hardware rocker: square 1.5px-framed housing, 20px tall (Relic xs control), with a square actuator block.
 * The housing prints mono I / O legends that the actuator covers; checked lights the housing gold and
 * turns the actuator into a solid gold block with a 1px grip line.
 * size="sm" is a 16px compact rocker without legends (table rows, dense settings).
 * Usage: <Switch defaultChecked size="sm" />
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-stretch border-(length:--hh-frame) border-input bg-(--hh-switch-track) p-[2px] transition-colors duration-120 ease-hh outline-none after:absolute after:-inset-x-2 after:-inset-y-1.5 focus-visible:outline-(length:--hh-frame) focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-ring aria-invalid:border-destructive data-checked:border-primary data-checked:bg-soft data-disabled:cursor-not-allowed data-disabled:opacity-45 data-[size=default]:h-(--hh-ctl-xs) data-[size=default]:w-10 data-[size=sm]:h-4 data-[size=sm]:w-8 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-[7px] font-hh-mono text-hh-micro font-bold text-faint group-data-checked/switch:text-(--hh-brand-text) group-data-[size=sm]/switch:hidden"
      >
        <span>I</span>
        <span>O</span>
      </span>
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none relative block h-full rounded-none border border-input bg-card transition-[translate,background-color,border-color] duration-120 ease-hh after:absolute after:inset-y-[3px] after:left-1/2 after:w-px after:bg-input group-data-[size=default]/switch:w-4 group-data-[size=sm]/switch:w-[11px] data-checked:border-(--hh-em-border) data-checked:bg-primary data-checked:after:bg-primary-foreground group-data-[size=default]/switch:data-checked:translate-x-[17px] group-data-[size=sm]/switch:data-checked:translate-x-[14px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
