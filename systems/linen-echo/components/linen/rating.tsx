"use client"

/**
 * Rating · Linen Echo
 * Minimal monochrome star rating built on Base UI RadioGroup with crisp near-black (#0F0F10)
 * filled stars, 75ms hover preview, and clean 6px focus pads.
 */

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type RatingProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  name?: string
  size?: "sm" | "default" | "lg"
}

function Rating({
  className,
  value: controlled,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  disabled = false,
  name,
  size = "default",
  ...props
}: RatingProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const current = controlled ?? internal
  const shown = hovered ?? current

  function select(next: number) {
    if (readOnly || disabled) return
    if (controlled === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const iconSize = size === "sm" ? "size-[14px]" : size === "lg" ? "size-[22px]" : "size-[18px]"

  return (
    <div data-slot="rating" className={cn("inline-flex items-center", className)} {...props}>
      <RadioGroupPrimitive
        name={name}
        value={String(current)}
        disabled={disabled || readOnly}
        onValueChange={(v) => select(Number(v))}
        onMouseLeave={() => setHovered(null)}
        className="inline-flex items-center gap-[3px]"
      >
        {Array.from({ length: max }, (_, idx) => {
          const star = idx + 1
          const active = star <= shown
          return (
            <RadioPrimitive.Root
              key={star}
              value={String(star)}
              aria-label={`${star} of ${max} stars`}
              onMouseEnter={() => !readOnly && !disabled && setHovered(star)}
              className={cn(
                "le-rating-star le-focus",
                active ? "text-foreground" : "text-(--le-edge-strong) hover:text-(--le-muted)"
              )}
            >
              <StarIcon className={cn(iconSize, active && "fill-current")} />
            </RadioPrimitive.Root>
          )
        })}
      </RadioGroupPrimitive>
    </div>
  )
}

export { Rating }
