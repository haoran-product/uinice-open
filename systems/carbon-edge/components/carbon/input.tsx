import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Carbon Edge
 * Measured IBM Carbon v11 bottom-bordered layer field (.ce-field): 40px tall, 0px sharp corners, 16px horizontal padding, Gray 10 (#f4f4f4 / #262626) fill with 1px bottom border (#8d8d8d).
 * Focus renders a crisp 2px solid inset IBM Blue frame; invalid state renders a 2px solid Carbon Red inset frame. Label and FieldHelp use Carbon 12px/16px +0.32px label-01 metrics.
 */
const fieldBase =
  "ce-field h-(--ce-ctl-md) w-full min-w-0 px-4 text-[14px] leading-[18px] font-normal tracking-[0.16px] placeholder:text-(--ce-ink-placeholder) disabled:cursor-not-allowed disabled:opacity-45"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "h-auto min-h-[104px] resize-y py-[11px] leading-[20px]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "ce-field flex h-(--ce-ctl-md) w-full items-center gap-2 px-4 text-[14px] leading-[18px] tracking-[0.16px] text-(--ce-ink-helper) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4 [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--ce-ink-placeholder)",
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
      className={cn("ce-label mb-2 block text-(--ce-ink-secondary) select-none peer-disabled:opacity-45", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn("ce-label mt-1 text-(--ce-ink-helper) data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
