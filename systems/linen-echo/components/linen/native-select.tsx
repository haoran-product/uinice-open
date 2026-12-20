/**
 * NativeSelect · Linen Echo
 * 40px 10px-radius native studio dropdown bordered by 10% black hairlines with a crisp
 * trailing chevron matching the inspector selector rows.
 */

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <div
      data-slot="native-select-wrapper"
      className="group relative inline-flex w-full items-center"
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "le-native-select le-focus",
          size === "sm"
            ? "h-[32px] rounded-[8px] pr-[30px] pl-[10px] text-[13px] leading-[20px]"
            : "h-[40px] rounded-[10px] pr-[36px] pl-[12px] text-[14px] leading-[20px]",
          className
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute right-[10px] size-[14px] text-(--le-muted) transition-colors duration-[75ms] group-hover:text-foreground"
      />
    </div>
  )
}

function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />
}

function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup }
