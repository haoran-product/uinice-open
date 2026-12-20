import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Citron Block
 * 40px neo-brutal text field (.cb-field): 2px solid black border, 5px corners, 12px/8px padding, 14px/20px DM Sans Medium.
 * Focus draws a crisp 2px offset outline and 2px hard shadow instead of a soft ring; invalid fills with error tint.
 * Label sits above in 14px bold (`heading-sm`); Textarea starts at 80px tall; InputGroup wraps leading/trailing addons with 8px gap.
 */
const fieldClasses =
  "cb-field h-(--cb-h) w-full min-w-0 px-[12px] py-[8px] placeholder:font-medium placeholder:text-ink-quiet disabled:cursor-not-allowed disabled:bg-paper-alt disabled:opacity-55"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldClasses, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClasses, "h-auto min-h-[80px] resize-y leading-[22px]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "cb-field flex h-(--cb-h) w-full items-center gap-[8px] px-[12px] py-[8px] text-ink-dim [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[16px] [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-[14px] [&>input]:leading-[20px] [&>input]:font-medium [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-ink-quiet",
        className
      )}
      {...props}
    />
  )
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("mb-[8px] block text-[14px] leading-[16px] font-bold text-foreground select-none peer-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn("mt-[6px] text-[12px] leading-[16px] font-medium text-ink-dim data-error:font-bold data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
