"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Cyanotype Plan
 * Blueprint 5-star precision gauge housed in a recessed .hb-tray slot (4px radius, 1px hairline):
 * active stars fill with primary blueprint ink, inactive stars hold crisp 1.5px drafted outlines (--hb-rule).
 *   <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const sizes = { sm: "size-[14px]", default: "size-[18px]", lg: "size-[22px]" } as const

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

function BlueprintStar({ on, size }: { on: boolean; size: keyof typeof sizes }) {
  return (
    <StarIcon
      aria-hidden
      strokeWidth={1.5}
      className={cn(
        sizes[size],
        "transition-colors duration-(--hb-quick) ease-(--hb-ease)",
        on ? "fill-primary stroke-primary" : "fill-transparent stroke-(--hb-rule)"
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
        className={cn("hb-pill w-fit gap-[5px] border-(--hb-hair) bg-(--hb-well)/60 px-[9px] py-[4px]", className)}
        {...props}
      >
        {stars.map((n) => (
          <BlueprintStar key={n} on={n <= Math.round(current)} size={size} />
        ))}
        <span className="hb-coord ms-[4px] text-(--hb-ink-dim)">{current}/{max}</span>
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
        "hb-tray w-fit gap-[2px] px-[6px] py-[3px] data-disabled:opacity-45",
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
          className="hb-press grid cursor-pointer place-items-center rounded-(--hb-r-ctl) border border-transparent p-[3px] outline-none transition-[background-color,border-color] duration-(--hb-quick) ease-(--hb-ease) hover:border-primary/55 hover:bg-(--hb-select)/65 focus-visible:outline-[1.5px] focus-visible:outline-offset-0 focus-visible:outline-primary data-disabled:cursor-not-allowed"
        >
          <BlueprintStar on={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
