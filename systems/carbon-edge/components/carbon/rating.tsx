"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Carbon Edge
 * Five crisp rating cells: filled stars lock to IBM Blue (--ce-brand), unselected stars rest in Carbon Gray 30 (--ce-rule-subtle), each focusable star uses Carbon's 2px solid inset focus outline (.ce-focus).
 *   <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const sizes = { sm: "size-3.5", default: "size-4", lg: "size-5" } as const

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
        "ce-motion fill-current stroke-current stroke-[1.5]",
        on ? "text-(--ce-brand)" : "text-(--ce-rule-subtle)"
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
        className={cn("inline-flex items-center gap-1 rounded-none border border-transparent", className)}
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
      className={cn("inline-flex w-fit items-center gap-0.5 rounded-none border border-(--ce-rule) bg-(--ce-layer-01) p-0.5 data-disabled:opacity-40", className)}
      {...props}
    >
      {stars.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setHover(n)}
          className="ce-focus ce-motion grid size-(--ce-ctl-sm) cursor-pointer place-items-center rounded-none outline-none hover:bg-(--ce-layer-hover) data-checked:bg-(--ce-brand-tint) data-disabled:cursor-not-allowed"
        >
          <Star on={n <= shown} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
