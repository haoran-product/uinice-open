import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Cerulean Air
 * 40px full-pill white field measured from Cerulean Air's filter/date capsule: 1px --ca-line-strong border, 16px side padding, 14px regular text, --ca-muted-2 placeholder.
 * Focus uses a crisp 1.5px offset cerulean outline (no blurred ring-3). Textarea uses 18px corners for multi-line breathing room.
 */
const fieldBase =
  "h-[40px] w-full min-w-0 rounded-full border border-(--ca-line-strong) bg-card px-[16px] text-[14px] leading-[1.45] font-normal text-foreground transition-[border-color,background-color] duration-200 ease-ca outline-none placeholder:text-(--ca-muted-2) focus-visible:border-ring focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "h-auto min-h-[96px] resize-y rounded-[18px] px-[16px] py-[12px] leading-[1.5]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "flex h-[40px] w-full items-center gap-[8px] rounded-full border border-(--ca-line-strong) bg-card px-[14px] text-[14px] text-(--ca-muted-2) transition-[border-color] duration-200 ease-ca has-[input:focus-visible]:border-ring has-[input:focus-visible]:outline-[1.5px] has-[input:focus-visible]:outline-offset-[2px] has-[input:focus-visible]:outline-ring has-[[aria-invalid=true]]:border-destructive [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px] [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--ca-muted-2)",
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
        "mb-[6px] block font-ca-display text-[12px] leading-[1.35] font-medium text-muted-foreground select-none peer-disabled:opacity-45",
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
      className={cn("mt-[6px] px-[4px] text-[12px] leading-[1.35] text-(--ca-muted-2) data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
