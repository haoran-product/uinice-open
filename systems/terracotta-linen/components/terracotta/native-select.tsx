import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Terracotta Linen
 * Native <select> matching warm-linen input geometry: 32px default (28px sm), 8px radius (6px sm), 0.5px 30%-ink
 * hairline, zero shadow, double-ring focus offset, and 1.5-stroke trailing chevron.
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
          "tl-focus w-full min-w-0 cursor-pointer appearance-none rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card pr-[34px] pl-[12px] text-(length:--tl-text-body) leading-(--tl-leading) text-foreground transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) outline-none select-none hover:border-(--tl-hair-strong) focus-visible:border-(--tl-hair-strong) disabled:cursor-not-allowed aria-invalid:border-(--tl-danger-border)",
          "data-[size=default]:h-(--tl-h-md) data-[size=sm]:h-(--tl-h-sm) data-[size=sm]:rounded-[6px] data-[size=sm]:pr-[28px] data-[size=sm]:pl-[10px] data-[size=sm]:text-(length:--tl-text-xs)",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-(--tl-ink-3)"
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 right-[10px] size-[16px] -translate-y-1/2 text-(--tl-ink-3) group-data-[size=sm]/native-select:right-[8px] group-data-[size=sm]/native-select:size-[14px]"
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
