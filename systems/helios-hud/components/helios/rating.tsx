"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Rating · Helios HUD
 * Precision signal-bar meter (zero rounded stars): sharp 0px framed telemetry cells that illuminate in tactical gold
 * up to the chosen level, paired with a bracketed tabular `[ N / MAX ]` Azeret Mono readout.
 * Interactive mode is a full keyboard-accessible RadioGroup; readOnly renders a static role="img" meter.
 * Usage: <Rating value={4} readOnly />  <Rating defaultValue={3} onValueChange={setScore} />
 */
const sizes = {
  sm: "h-(--hh-ctl-xs) w-[14px]",
  default: "h-(--hh-ctl-sm) w-[18px]",
  lg: "h-(--hh-ctl) w-[22px]",
} as const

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

function Pip({ on, size }: { on: boolean; size: keyof typeof sizes }) {
  return (
    <span
      aria-hidden
      data-lit={on || undefined}
      className={cn(
        sizes[size],
        "relative grid place-items-center rounded-none border-(length:--hh-frame) transition-colors duration-(--hh-quick) ease-hh",
        on
          ? "border-(--hh-em-border) bg-primary text-primary-foreground"
          : "border-border bg-surface-2 text-faint hover:border-input"
      )}
    >
      <i className="block h-[55%] w-[3px] bg-current opacity-85" />
    </span>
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
        aria-label={`${current} out of ${max}`}
        className={cn("inline-flex items-center gap-(--hh-gap-led)", className)}
        {...props}
      >
        <span className="inline-flex items-center gap-[3px]">
          {steps.map((n) => (
            <Pip key={n} on={n <= Math.round(current)} size={size} />
          ))}
        </span>
        <span className="font-hh-mono text-hh-meta font-semibold tracking-[0.06em] text-muted-foreground tabular-nums">
          [{current}/{max}]
        </span>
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
      className={cn("inline-flex w-fit items-center gap-(--hh-gap-led) data-disabled:opacity-40", className)}
      {...props}
    >
      <span className="inline-flex items-center gap-[3px]">
        {steps.map((n) => (
          <Radio.Root
            key={n}
            value={n}
            aria-label={`${n} of ${max}`}
            onMouseEnter={() => !disabled && setHover(n)}
            className="hh-press grid cursor-pointer place-items-center rounded-none outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-offset-2 focus-visible:outline-primary data-disabled:cursor-not-allowed"
          >
            <Pip on={n <= shown} size={size} />
          </Radio.Root>
        ))}
      </span>
      <span className="font-hh-mono text-hh-meta font-semibold tracking-[0.06em] text-(--hh-brand-text) tabular-nums">
        [{shown}/{max}]
      </span>
    </RadioGroup>
  )
}

export { Rating }
