import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Sage Botanica
 * Native <select> styled to Sage Botanica's 46px stem-outlined search field (sm 38px), 14px corners, 16px side pad, zero shadow.
 * Ideal for mobile forms and long option lists; `className` applies to the outer wrapper.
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
      className={cn("group/native-select relative w-full min-w-0 has-[select:disabled]:opacity-45", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "w-full min-w-0 cursor-pointer appearance-none rounded-[14px] border border-(--sb-stem) bg-card pr-[40px] pl-[16px] text-[14px] text-foreground transition-[border-color,background-color] duration-[180ms] ease-(--sb-ease) outline-none select-none focus-visible:border-primary focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-(--sb-dew) aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive",
          "data-[size=default]:h-[46px] data-[size=sm]:h-[38px] data-[size=sm]:pr-[34px] data-[size=sm]:pl-[14px] data-[size=sm]:text-[13px]",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-(--sb-mist)"
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 right-[14px] size-[18px] -translate-y-1/2 text-(--sb-mist) group-data-[size=sm]/native-select:right-[12px] group-data-[size=sm]/native-select:size-[16px]"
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
