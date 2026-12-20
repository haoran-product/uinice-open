import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Cyanotype Plan
 * Browser-native <select> styled as a Cyanotype Plan .hb-field (42px default / 30px sm, 4px radius,
 * 1px solid rule border) with a recessed blueprint chevron socket and crisp 1.5px primary focus lock.
 *   <NativeSelect defaultValue="sg" aria-label="Region"><NativeSelectOption value="sg">Singapore</NativeSelectOption>…</NativeSelect>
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
          "hb-field w-full min-w-0 cursor-pointer appearance-none pe-(--hb-h-ctl) ps-(--hb-pad-btn) font-hb-sans text-[14px] leading-[20px] text-foreground select-none disabled:cursor-not-allowed",
          "data-[size=default]:h-(--hb-h-ctl) data-[size=sm]:h-(--hb-h-sm) data-[size=sm]:pe-(--hb-h-sm) data-[size=sm]:ps-(--hb-gap-item) data-[size=sm]:font-hb-mono data-[size=sm]:text-[11px]",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-muted-foreground"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="hb-tool pointer-events-none absolute top-1/2 end-[8px] grid size-[24px] -translate-y-1/2 place-items-center bg-(--hb-well) text-(--hb-brand-text) group-data-[size=sm]/native-select:end-[4px] group-data-[size=sm]/native-select:size-[20px]"
      >
        <ChevronDownIcon strokeWidth={1.5} className="size-[14px] group-data-[size=sm]/native-select:size-[12px]" />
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
