import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Riso Press
 * A form line, not a box: 38px tall, no frame, 2px ink rule underneath that turns drum-1 on focus (.dr-line-field).
 * Label is an 11px mono +18% kicker; help text is a 10px mono folio line. Textarea is ruled every 21px like ledger paper.
 * <Label htmlFor="t">Edition</Label><Input id="t" placeholder="No. 07" /><FieldHelp>Printed on the colophon</FieldHelp>
 */
const lineBase =
  "dr-line-field h-(--dr-ctl-h) w-full min-w-0 px-0 pt-[6px] font-dr-sans text-[14px] leading-[1.5] text-foreground outline-none placeholder:font-dr-mono placeholder:text-[11px] placeholder:tracking-[0.18em] placeholder:text-faint placeholder:uppercase disabled:cursor-not-allowed disabled:border-dashed disabled:opacity-50"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(lineBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        lineBase,
        "h-auto min-h-[126px] resize-y bg-[repeating-linear-gradient(to_bottom,transparent_0_20px,color-mix(in_srgb,var(--dr-rule)_40%,transparent)_20px_21px)] bg-local leading-[21px]",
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
        "dr-line-field flex h-(--dr-ctl-h) w-full items-end gap-[10px] pb-[8px] text-muted-foreground [&_svg:not([class*='size-'])]:size-[14px] [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-[14px] [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:font-dr-mono [&>input]:placeholder:text-[11px] [&>input]:placeholder:tracking-[0.18em] [&>input]:placeholder:text-faint [&>input]:placeholder:uppercase",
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
      className={cn("dr-kicker mb-[4px] flex select-none peer-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn("dr-folio mt-[6px] data-error:font-bold data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
