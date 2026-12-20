import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Riso Press
 * The browser's own <select> set as a form line: 38px (sm 30px), no box, 2px ink under-rule that turns drum-1 on focus,
 * and a solid 18px ink cell with the chevron knocked out. `className` goes on the wrapper; other props go on the <select>.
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
      className={cn("group/native-select relative w-full min-w-0 has-[select:disabled]:opacity-40", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "dr-line-field w-full min-w-0 cursor-pointer appearance-none pr-[28px] text-[14px] text-foreground outline-none disabled:cursor-not-allowed disabled:border-dashed data-[size=default]:h-(--dr-ctl-h) data-[size=sm]:h-(--dr-ctl-h-sm) data-[size=sm]:text-[12px]",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:font-dr-mono [&>optgroup]:text-(--dr-ink-blue)"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 grid size-[18px] -translate-y-1/2 place-items-center bg-foreground text-background group-focus-within/native-select:bg-primary"
      >
        <ChevronDownIcon className="size-[12px]" strokeWidth={3} />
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
