"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Terracotta Linen
 * Five 1.5-stroke editorial rating marks inside a calm `.tl-folio-well` strip: selected marks fill matte terracotta clay;
 * unselected marks stay crisp 40%-ink charcoal outlines. Interactive mode uses Base UI RadioGroup.
 */
const markSizes = { sm: "size-[15px]", default: "size-[18px]", lg: "size-[22px]" } as const

type RatingProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  name?: string
  size?: keyof typeof markSizes
}

function EditorialStar({ active, size }: { active: boolean; size: keyof typeof markSizes }) {
  return (
    <StarIcon
      aria-hidden
      strokeWidth={1.5}
      className={cn(
        markSizes[size],
        "transition-colors duration-(--tl-quick)",
        active ? "fill-primary stroke-primary" : "fill-transparent stroke-(--tl-hair-strong)"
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
  const steps = Array.from({ length: max }, (_, i) => i + 1)

  if (readOnly) {
    return (
      <div
        data-slot="rating"
        role="img"
        aria-label={`${current} out of ${max} stars`}
        className={cn("tl-folio-chip px-(--tl-px-sm) py-(--tl-py-xs)", className)}
        {...props}
      >
        {steps.map((n) => (
          <EditorialStar key={n} active={n <= Math.round(current)} size={size} />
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
      className={cn("tl-folio-well inline-flex w-fit items-center gap-[4px] px-(--tl-px-sm) py-[5px] data-disabled:opacity-45", className)}
      {...props}
    >
      {steps.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setHover(n)}
          className="tl-press tl-focus grid cursor-pointer place-items-center rounded-(--tl-r-xs) p-[2px] outline-none data-disabled:cursor-not-allowed"
        >
          <EditorialStar active={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
