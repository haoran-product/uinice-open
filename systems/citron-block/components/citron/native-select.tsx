import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Citron Block
 * Native HTML <select> styled as a 40px neo-brutal field (.cb-field, 36px sm): 2px solid black border,
 * 5px radius, 14px/20px DM Sans Medium, hard offset focus outline, and a bold 16px trailing chevron.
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
      className={cn("group/native-select relative w-full min-w-0 has-[select:disabled]:opacity-50", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "cb-field w-full min-w-0 cursor-pointer appearance-none pr-[36px] pl-[12px] select-none disabled:cursor-not-allowed disabled:bg-paper-alt",
          "data-[size=default]:h-(--cb-h) data-[size=sm]:h-(--cb-h-sm) data-[size=sm]:pr-[32px] data-[size=sm]:pl-[10px]",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-ink-dim"
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        strokeWidth={2.25}
        className="pointer-events-none absolute top-1/2 right-[12px] size-[16px] -translate-y-1/2 text-foreground group-data-[size=sm]/native-select:right-[10px] group-data-[size=sm]/native-select:size-[14px]"
      />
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
