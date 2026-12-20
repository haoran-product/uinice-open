import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Helve Foundry
 * Native browser <select> styled as a flat 1px hairline .ha-rule-field control (34px sm / 38px default,
 * 2px micro-corner, 14px Inter copy) with a clean trailing chevron.
 */
function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      className={cn("group/native-select relative w-full min-w-0 has-[select:disabled]:opacity-45", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className="ha-rule-field ha-focus w-full min-w-0 cursor-pointer appearance-none pr-[34px] pl-[12px] text-[14px] leading-none text-foreground outline-none select-none disabled:cursor-not-allowed data-[size=default]:h-[38px] data-[size=sm]:h-(--ha-ctl-sm) data-[size=sm]:text-[13px] [&>optgroup]:bg-popover [&>option]:bg-popover"
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[10px] grid -translate-y-1/2 place-items-center text-(--ha-dim)"
      >
        <ChevronDownIcon strokeWidth={1.5} className="size-[15px]" />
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
