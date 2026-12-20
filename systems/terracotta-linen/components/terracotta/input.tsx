import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/**
 * Input · Terracotta Linen
 * Measured warm-linen text input & textarea: 32px default single-line field (8px radius, 12px horizontal padding,
 * 0.5px 30%-ink hairline, zero shadow, 14px / 1.4 type, tertiary charcoal placeholder). Focus draws a 2px offset
 * terracotta ring (.tl-focus); error turns the hairline crimson. Textarea starts at 132px tall with 16px all-around padding.
 * InputGroup pairs an input with 16px 1.5-stroke leading icons or trailing shortcuts.
 */
const fieldBase =
  "tl-focus h-[32px] w-full min-w-0 rounded-[8px] border-[0.5px] border-(--tl-hair-mid) bg-card px-[12px] text-[14px] leading-[1.4] text-foreground transition-[border-color] duration-150 ease-(--tl-ease) outline-none placeholder:text-(--tl-ink-3) hover:border-(--tl-hair-strong) focus-visible:border-(--tl-hair-strong) disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-(--tl-danger-border) aria-invalid:focus-visible:outline-(--tl-danger-border)"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <InputPrimitive type={type} data-slot="input" className={cn(fieldBase, className)} {...props} />
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldBase, "h-auto min-h-[132px] resize-y p-[16px] leading-[1.4]", className)}
      {...props}
    />
  )
}

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "flex h-[32px] w-full items-center gap-[8px] rounded-[8px] border-[0.5px] border-(--tl-hair-mid) bg-card px-[10px] text-[14px] leading-[1.4] text-(--tl-ink-3) transition-[border-color] duration-150 ease-(--tl-ease) hover:border-(--tl-hair-strong) has-[input:focus-visible]:border-(--tl-hair-strong) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-(--tl-focus) has-[[aria-invalid=true]]:border-(--tl-danger-border) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px] [&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:bg-transparent [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-(--tl-ink-3)",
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
        "mb-[6px] block text-[12px] leading-[1.4] font-semibold text-(--tl-ink-2) select-none peer-disabled:opacity-45",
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
        "mt-[6px] text-[12px] leading-[1.4] text-(--tl-ink-3) data-error:text-(--tl-danger-ink)",
        className
      )}
      {...props}
    />
  )
}

export { Input, Textarea, InputGroup, Label, FieldHelp }
