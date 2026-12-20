"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Sage Botanica
 * Botanical star rating echoing Sage Botanica's Screen 2 star badges: solid primary sage stars over `--sb-scoop`
 * resting stars, seated in a 21px (`rounded-[12px]`) sage-wash pill when read-only or 30px mini-squircle targets when interactive.
 *   <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const sizes = { sm: "size-[14px]", default: "size-[16px]", lg: "size-[20px]" } as const

type RatingProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  name?: string
  size?: keyof typeof sizes
}

function Star({ on, size }: { on: boolean; size: keyof typeof sizes }) {
  return (
    <StarIcon
      aria-hidden
      className={cn(
        sizes[size],
        "fill-current stroke-current stroke-[1.5] transition-colors duration-[150ms] ease-(--sb-ease)",
        on ? "text-primary" : "text-(--sb-scoop)"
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
        className={cn(
          "inline-flex w-fit items-center gap-[3px] rounded-[12px] bg-(--sb-leaf) px-[8px] py-[4px]",
          className
        )}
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
      className={cn("inline-flex w-fit items-center gap-[4px] data-disabled:opacity-45", className)}
      {...props}
    >
      {stars.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setHover(n)}
          className="sb-press grid size-[30px] cursor-pointer place-items-center rounded-[10px] transition-colors duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-disabled:cursor-not-allowed"
        >
          <Star on={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
