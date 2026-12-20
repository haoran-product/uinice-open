import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Carbon Edge
 * Native browser <select> styled as a measured IBM Carbon v11 bottom-bordered layer field (.ce-field): 40px default / 32px sm height, 0px corners, 16px left padding, 2px solid focus/invalid inset outline.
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
          "ce-field w-full min-w-0 cursor-pointer appearance-none rounded-none border-0 border-b border-b-(--ce-field-line) bg-(--ce-field) pr-10 pl-4 font-ce-sans text-[14px] leading-[18px] font-normal tracking-[0.16px] text-foreground transition-colors duration-(--ce-quick) ease-ce outline-none select-none hover:bg-(--ce-field-hover) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--ce-focus) aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-(--ce-danger) disabled:cursor-not-allowed",
          "data-[size=default]:h-(--ce-ctl-md) data-[size=sm]:h-(--ce-ctl-sm)",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-(--ce-ink-secondary)"
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 stroke-[1.5] text-foreground"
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
