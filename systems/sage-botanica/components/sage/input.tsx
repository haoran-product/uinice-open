import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Sage Botanica
 * Measured from Sage Botanica's search bar (337×46, r=14, 1px stem stroke, 16px side pad):
 * 46px tall, 14px corners, crisp 1px --sb-stem outline on misty card with zero shadow, 14px regular text, mist placeholder.
 * Focus shifts border to herbal sage + crisp 1.5px outline (no blurry ring). Label renders Sage Botanica's 12px uppercase kicker.
 */
const fieldBase =
  "h-[46px] w-full min-w-0 rounded-[14px] border border-(--sb-stem) bg-card px-[16px] text-[14px] leading-none font-normal text-foreground transition-[border-color,background-color] duration-[180ms] ease-(--sb-ease) outline-none placeholder:text-(--sb-mist) focus-visible:border-primary focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-(--sb-dew) disabled:opacity-55 aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldBase,
        "h-auto min-h-[96px] resize-y rounded-bl-[24px] py-[12px] leading-[22px]",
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
        "flex h-[46px] w-full items-center gap-[10px] rounded-[14px] border border-(--sb-stem) bg-card px-[16px] text-[14px] text-(--sb-mist) transition-[border-color,background-color] duration-[180ms] ease-(--sb-ease) has-[input:focus-visible]:border-primary has-[input:focus-visible]:outline-[1.5px] has-[input:focus-visible]:outline-offset-[2px] has-[input:focus-visible]:outline-ring has-[[aria-invalid=true]]:border-destructive [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px] [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--sb-mist)",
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
      className={cn("sb-kicker mb-[8px] block select-none peer-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function FieldHelp({ className, error = false, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn("mt-[6px] text-[12px] leading-[18px] text-(--sb-mist) data-error:font-medium data-error:text-destructive", className)}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
