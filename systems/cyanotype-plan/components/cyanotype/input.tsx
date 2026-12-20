import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Cyanotype Plan
 * Cyanotype Plan drafting field (.hb-field): 42px height (--hb-h-ctl), 4px radius (--hb-r-ctl),
 * 1px solid rule border (--hb-rule), 14px horizontal padding, and crisp 1.5px primary focus outline (no soft halo).
 * InputGroup pairs an input with leading blueprint icons (1.5px stroke) and trailing Kbd key chips or tool buttons.
 */
const fieldBase =
  "hb-field h-(--hb-h-ctl) w-full min-w-0 px-[14px] text-[14px] leading-[20px] text-foreground placeholder:text-(--hb-ink-dim) disabled:cursor-not-allowed disabled:opacity-50"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "h-auto min-h-[92px] resize-y py-[10px] leading-[22px]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "hb-field flex h-(--hb-h-ctl) w-full items-center gap-(--hb-gap-tight) px-[14px] text-[14px] leading-[20px] text-(--hb-ink-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4 [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--hb-ink-dim)",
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
      className={cn("mb-[6px] block text-[12px] leading-[18px] font-semibold tracking-[0.01em] text-foreground select-none peer-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn("mt-[6px] font-hb-mono text-[11px] leading-[16px] text-muted-foreground data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
