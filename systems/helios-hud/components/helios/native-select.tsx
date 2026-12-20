import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Helios HUD
 * Native <select> inside a square console housing: 1.5px input frame, 0 radius, Azeret Mono 11px uppercase value.
 * The chevron sits in its own suffix cell on the right, split off by a 1px hairline.
 * Focus locks the full perimeter frame to primary gold; aria-invalid swaps the full frame and subtle wash to destructive.
 * Sizes: default is the 34px control height, sm is the 26px small-control height with a narrower cell.
 * Usage: <NativeSelect><NativeSelectOption value="sg">SG-01</NativeSelectOption></NativeSelect>
 */
function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}) {
  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      className={cn(
        "group/native-select relative flex w-full min-w-0 items-stretch rounded-none border-(length:--hh-frame) border-input bg-card text-foreground transition-[border-color,box-shadow,background-color] duration-150 ease-hh",
        "focus-within:border-primary focus-within:shadow-[inset_0_0_0_1px_var(--primary)]",
        "has-[select[aria-invalid=true]]:border-destructive has-[select[aria-invalid=true]]:bg-(--hh-danger-soft)/25 has-[select[aria-invalid=true]]:shadow-[inset_0_0_0_1px_var(--destructive)] has-[select:disabled]:opacity-40",
        "data-[size=default]:h-(--hh-ctl) data-[size=sm]:h-(--hh-ctl-sm)",
        className
      )}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "min-w-0 flex-1 cursor-pointer appearance-none bg-transparent px-(--hh-pad-chip) font-hh-mono text-hh-ctl tracking-[0.06em] uppercase outline-none disabled:cursor-not-allowed data-[size=sm]:text-hh-label",
          "[&>option]:bg-popover [&>option]:font-hh-mono [&>option]:normal-case [&>optgroup]:bg-popover [&>optgroup]:text-muted-foreground"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none grid w-(--hh-ctl) shrink-0 place-items-center border-l-(length:--hh-hair) border-border text-(--hh-brand-text) group-data-[size=sm]/native-select:w-(--hh-ctl-sm) [&_svg]:size-3"
      >
        <ChevronDownIcon />
      </span>
    </div>
  )
}

function NativeSelectOption({ ...props }: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" className={cn(className)} {...props} />
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup }
