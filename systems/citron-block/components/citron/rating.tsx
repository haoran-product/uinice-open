"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Citron Block
 * Bold 2px black-outlined neo-brutal star scale echoing the kit's Stars sheet: filled stars carry solid citron fill
 * with crisp black outline; empty stars carry card fill with black outline. Interactive radio group or readOnly img.
 */
const starSizes = { sm: "size-[18px]", default: "size-[22px]", lg: "size-[28px]" } as const

type RatingProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  name?: string
  size?: keyof typeof starSizes
}

function Star({ on, size }: { on: boolean; size: keyof typeof starSizes }) {
  return (
    <StarIcon
      aria-hidden
      strokeWidth={2.2}
      className={cn(
        starSizes[size],
        "stroke-border transition-colors duration-100",
        on ? "fill-primary" : "fill-card"
      )}
    />
  )
}

function Rating({
  className,
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  disabled = false,
  name,
  size = "default",
  ...props
}: RatingProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number | null>(null)
  const current = value ?? inner
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  if (readOnly) {
    return (
      <div
        data-slot="rating"
        role="img"
        aria-label={`${current} out of ${max} stars`}
        className={cn("inline-flex items-center gap-[4px]", className)}
        {...props}
      >
        {stars.map((n) => (
          <Star key={n} on={n <= Math.round(current)} size={size} />
        ))}
      </div>
    )
  }

  const shown = hover ?? current

  return (
    <RadioGroup<number>
      data-slot="rating"
      name={name}
      disabled={disabled}
      value={current > 0 ? current : (null as unknown as number)}
      onValueChange={(v) => {
        if (value === undefined) setInner(v)
        onValueChange?.(v)
      }}
      onMouseLeave={() => setHover(null)}
      className={cn("inline-flex w-fit items-center gap-[4px] data-disabled:opacity-50", className)}
      {...props}
    >
      {stars.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setHover(n)}
          className="grid cursor-pointer place-items-center rounded-(--cb-radius) transition-transform duration-100 outline-none hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-disabled:cursor-not-allowed motion-reduce:hover:translate-none"
        >
          <Star on={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
