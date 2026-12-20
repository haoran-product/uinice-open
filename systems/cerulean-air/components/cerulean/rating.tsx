"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Cerulean Air
 * Five lightweight 1.35px stroke stars nestled in a pill-shaped --ca-sunken sky-mist capsule;
 * selected stars light up cerulean (--ca-cerulean), empty stars sit softly in --ca-well.
 */
const sizes = { sm: "size-[15px]", default: "size-[18px]", lg: "size-[22px]" } as const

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
      strokeWidth={1.35}
      className={cn(
        sizes[size],
        "transition-[color,fill,scale] duration-150 ease-ca",
        on ? "fill-(--ca-cerulean) text-(--ca-cerulean)" : "fill-(--ca-well) text-(--ca-well)"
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
        className={cn("inline-flex w-fit items-center gap-[5px] rounded-full bg-(--ca-sunken) px-[10px] py-[6px]", className)}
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
      className={cn(
        "inline-flex w-fit items-center gap-[4px] rounded-full bg-(--ca-sunken) px-[8px] py-[5px] data-disabled:opacity-45",
        className
      )}
      {...props}
    >
      {stars.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setHover(n)}
          className="ca-press grid cursor-pointer place-items-center rounded-full p-[3px] outline-none transition-colors hover:bg-card focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-disabled:cursor-not-allowed"
        >
          <Star on={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
