import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NativeSelect · Cerulean Air
 * Native <select> shaped as Cerulean Air's 40px full-pill capsule (sm 34px) with a 24px circular --ca-sunken chevron well,
 * 1px --ca-line-strong border, 16px left padding, and 1.5px offset cerulean focus outline.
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
          "ca-capsule w-full min-w-0 cursor-pointer appearance-none rounded-full pr-[42px] pl-[16px] text-[14px] font-normal text-foreground outline-none select-none focus-visible:border-ring focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive",
          "data-[size=default]:h-[40px] data-[size=sm]:h-[34px] data-[size=sm]:pr-[36px] data-[size=sm]:pl-[14px] data-[size=sm]:text-[13px]",
          "[&>option]:bg-popover [&>option]:text-popover-foreground [&>optgroup]:bg-popover [&>optgroup]:text-muted-foreground"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8px] grid size-[24px] -translate-y-1/2 place-items-center rounded-full bg-(--ca-sunken) text-muted-foreground group-data-[size=sm]/native-select:right-[6px] group-data-[size=sm]/native-select:size-[22px]"
      >
        <ChevronDownIcon className="size-[14px]" strokeWidth={1.35} />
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
