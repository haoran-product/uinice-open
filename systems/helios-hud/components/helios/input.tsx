import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Helios HUD
 * Console entry slot: 34px tall (--hh-ctl), 1.5px instrument frame, 14px side pad, square corners, card fill.
 * Typed values read in Azeret Mono 13px; placeholders are uppercase mono 10.5px with 0.06em tracking, like a dim readout.
 * Focus locks the full perimeter frame to primary gold; aria-invalid swaps the full frame and subtle wash to crimson.
 * Textarea shares the frame and grows from 88px; InputGroup adds a 1px-ruled prefix cell (mono tag or icon) on the left.
 * Label is a mono uppercase channel tag; FieldHelp is a mono readout line under the field that turns crimson with `error`.
 * Usage: <Label htmlFor="node">Node ID</Label><Input id="node" placeholder="NODE-04" />
 */
const frame =
  "hh-field w-full min-w-0 rounded-none border-(length:--hh-frame) border-input bg-card px-(--hh-pad-chip) font-hh-mono text-hh-body text-foreground outline-none transition-[border-color,box-shadow,background-color] duration-(--hh-hover) ease-hh placeholder:font-hh-mono placeholder:text-hh-label placeholder:tracking-[0.06em] placeholder:uppercase placeholder:text-(--hh-faint) hover:border-muted-foreground focus-visible:border-primary focus-visible:shadow-[inset_0_0_0_1px_var(--primary)] disabled:cursor-not-allowed disabled:border-dashed disabled:opacity-45 aria-invalid:border-destructive aria-invalid:bg-(--hh-danger-soft)/25 aria-invalid:shadow-[inset_0_0_0_1px_var(--destructive)]"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(frame, "h-(--hh-ctl) py-0", className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(frame, "h-auto min-h-22 resize-y py-(--hh-gap-led) leading-[1.55]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "hh-field flex h-(--hh-ctl) w-full items-stretch rounded-none border-(length:--hh-frame) border-input bg-card font-hh-mono text-hh-label tracking-[0.06em] uppercase text-muted-foreground focus-within:border-primary focus-within:shadow-[inset_0_0_0_1px_var(--primary)] has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:bg-(--hh-danger-soft)/25 has-[[aria-invalid=true]]:shadow-[inset_0_0_0_1px_var(--destructive)]",
        "[&>:not(input)]:flex [&>:not(input)]:shrink-0 [&>:not(input)]:items-center [&>:not(input)]:gap-(--hh-gap-led) [&>:not(input)]:px-(--hh-pad-chip) [&>:not(input):first-child]:border-r [&>:not(input):first-child]:border-border [&>:not(input):last-child]:border-l [&>:not(input):last-child]:border-border [&_svg:not([class*='size-'])]:size-3.5",
        "[&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:px-(--hh-pad-chip) [&>input]:text-hh-body [&>input]:tracking-normal [&>input]:normal-case [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-hh-label [&>input]:placeholder:tracking-[0.06em] [&>input]:placeholder:uppercase [&>input]:placeholder:text-(--hh-faint)",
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
      className={cn(
        "mb-(--hh-gap-led) flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase text-muted-foreground select-none before:h-px before:w-(--hh-tick) before:bg-primary peer-disabled:opacity-50",
        className
      )}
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
        "mt-(--hh-gap-led) font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground before:mr-(--hh-gap-led) before:content-['//'] before:text-(--hh-faint) data-error:text-destructive data-error:before:content-['!!'] data-error:before:text-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
