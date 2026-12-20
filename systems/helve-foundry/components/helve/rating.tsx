"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Rating · Helve Foundry
 * Crisp foundry rating strip: filled marks flood cadmium yellow (--primary) framed in a 1.5px carbon stroke
 * for AAA legibility on archival paper; empty marks show bare hairline strokes. Interactive mode sets each star
 * inside a 28px square-cut cell (--ha-ctl-xs) with carbon focus outline.
 *   <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const starScale = { sm: "size-[14px]", default: "size-[17px]", lg: "size-[21px]" } as const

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

function SpecimenStar({ filled, size }: { filled: boolean; size: keyof typeof starScale }) {
  return (
    <StarIcon
      aria-hidden
      strokeWidth={1.5}
      className={cn(
        starScale[size],
        "transition-colors duration-(--ha-quick)",
        filled ? "fill-primary text-foreground" : "fill-transparent text-(--ha-dim)"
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
        className={cn(
          "inline-flex w-fit items-center gap-[4px] rounded-(--ha-ctl-r) ha-foundry-rule pb-[2px]",
          className
        )}
        {...props}
      >
        {slots.map((n) => (
          <SpecimenStar key={n} filled={n <= Math.round(score)} size={size} />
        ))}
        <span aria-hidden className="ha-num ml-[4px] font-ha-mono text-[10px] text-(--ha-dim)">
          [{score}/{max}]
        </span>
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
      className={cn(
        "ha-index-bar inline-flex w-fit items-center gap-[2px] rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-(--ha-tray)/65 p-[2px] data-disabled:opacity-45",
        className
      )}
      {...props}
    >
      {slots.map((n) => (
        <Radio.Root
          key={n}
          value={n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onMouseEnter={() => !disabled && setPreview(n)}
          className="ha-focus ha-press grid size-(--ha-ctl-xs) cursor-pointer place-items-center rounded-(--ha-ctl-r) border border-transparent bg-card/80 outline-none transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:border-(--ha-ink-line) hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-checked:border-(--ha-ink-line) data-checked:bg-(--ha-wash) data-disabled:cursor-not-allowed"
        >
          <SpecimenStar filled={n <= lit} size={size} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}

export { Rating }
