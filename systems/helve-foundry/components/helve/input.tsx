import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Helve Foundry
 * Flat 36px precision Swiss hairline field (.ha-rule-field): 2px micro-corner, pure card ground,
 * refined 1px stone perimeter (--ha-ink-line) stepping to crisp carbon + flat 2px cadmium focus outline.
 * Textarea uses a matching 1px hairline frame with 14px padding; Label uses clean sentence-case mono metadata.
 */
const ruleFieldBase =
  "ha-rule-field h-[36px] w-full min-w-0 px-[12px] text-[14px] leading-none text-foreground placeholder:text-(--ha-dim) disabled:cursor-not-allowed disabled:opacity-45"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(ruleFieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "ha-rule-field min-h-[112px] w-full min-w-0 resize-y p-[14px] text-[14px] leading-[1.5] text-foreground outline-none placeholder:text-(--ha-dim) disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "ha-rule-field flex h-[36px] w-full items-center gap-[8px] px-[10px] text-[14px] text-(--ha-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px] [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-[14px] [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--ha-dim)",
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
      className={cn("ha-meta mb-[6px] block font-medium text-foreground select-none peer-disabled:opacity-45", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn(
        "mt-[6px] font-ha-mono text-[11.5px] leading-[16px] text-muted-foreground data-error:font-medium data-error:text-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
