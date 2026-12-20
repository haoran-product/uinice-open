"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Riso Press
 * Five ink-stamped stars (14 / 18 / 22 px): filled marks flood drum-1 carmine over a 2px ink stroke, empty marks show paper stock.
 * Static image when `readOnly`; interactive radio group with hover preview and 2px blue focus outline otherwise.
 * <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const starScale = { sm: "size-[14px]", default: "size-[18px]", lg: "size-[22px]" } as const

type RatingProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  name?: string
  size?: keyof typeof starScale
}

function StampStar({ filled, size }: { filled: boolean; size: keyof typeof starScale }) {
  return (
    <StarIcon
      aria-hidden
      strokeWidth={2}
      className={cn(
        starScale[size],
        "transition-colors duration-(--dr-quick)",
        filled ? "fill-primary text-(--dr-rule)" : "fill-transparent text-foreground/40"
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
  const [preview, setPreview] = React.useState<number | null>(null)
  const score = value ?? inner
  const slots = Array.from({ length: max }, (_, i) => i + 1)

  if (readOnly) {
    return (
      <div
        data-slot="rating"
        role="img"
        aria-label={`${score} out of ${max} stars`}
        className={cn("inline-flex items-center gap-[4px]", className)}
        {...props}
      >
        {slots.map((n) => (
          <StampStar key={n} filled={n <= Math.round(score)} size={size} />
        ))}
      </div>
    )
  }

  const lit = preview ?? score

  return (
    <RadioGroup<number>
      data-slot="rating"
      name={name}
      disabled={disabled}
      value={score > 0 ? score : (null as unknown as number)}
      onValueChange={(v) => {
        if (value === undefined) setInner(v)
        onValueChange?.(v)
      }}
      onMouseLeave={() => setPreview(null)}
      className={cn("inline-flex w-fit items-center gap-[4px] data-disabled:opacity-40", className)}
      {...props}
    >
      {slots.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setPreview(n)}
          className="dr-press grid size-(--dr-ctl-h-xs) cursor-pointer place-items-center rounded-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-disabled:cursor-not-allowed"
        >
          <StampStar filled={n <= lit} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
