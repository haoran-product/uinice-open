"use client"

/**
 * Cell · Linen Echo
 * 16px optical-ring preference group (.le-ring-card) dividing 40px+ studio settings rows with
 * 7.5% black hairlines, 36x20 switches, 40px chevron selectors, and 4px-track dot sliders.
 */

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { CheckIcon } from "lucide-react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/linen/select"
import { Slider } from "@/components/linen/slider"
import { Switch } from "@/components/linen/switch"
import { cn } from "@/lib/utils"

type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
}

function CellGroup({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <section data-slot="cell-group" className={cn("flex flex-col gap-[8px] font-le-sans", className)} {...props}>
      {(title || description) && (
        <div className="px-[2px]">
          {title && (
            <h3 className="font-le-display text-[15px] leading-[20px] font-medium tracking-[-0.04px] text-foreground">
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-[2px] text-[13px] leading-[18px] text-(--le-muted)">{description}</p>
          )}
        </div>
      )}
      <div className="le-ring-card divide-y divide-(--le-hair) overflow-hidden">
        {children}
      </div>
    </section>
  )
}

function CellText({ label, description, icon }: CellBaseProps) {
  return (
    <div className="flex min-w-0 flex-1 items-start gap-[10px]">
      {icon && (
        <span className="le-tile-40 size-[32px] shrink-0 rounded-[10px] text-(--le-muted) [&_svg]:size-[15px]">
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="text-[14px] leading-[20px] font-medium text-foreground">{label}</div>
        {description && (
          <div className="mt-[2px] text-[13px] leading-[18px] text-(--le-muted)">
            {description}
          </div>
        )}
      </div>
    </div>
  )
}

function Cell({
  className,
  label,
  description,
  icon,
  trailing,
  children,
  ...props
}: React.ComponentProps<"div"> & CellBaseProps & { trailing?: React.ReactNode }) {
  return (
    <div
      data-slot="cell"
      className={cn(
        "flex items-center justify-between gap-[16px] px-[16px] py-[12px] transition-colors duration-[75ms] hover:bg-(--le-rail)",
        className
      )}
      {...props}
    >
      <CellText label={label} description={description} icon={icon} />
      {trailing ?? children}
    </div>
  )
}

function CellSwitch({
  className,
  label,
  description,
  icon,
  ...props
}: Omit<React.ComponentProps<typeof Switch>, "className"> & CellBaseProps & { className?: string }) {
  return (
    <div
      data-slot="cell-switch"
      className={cn("flex items-center justify-between gap-[16px] px-[16px] py-[12px]", className)}
    >
      <CellText label={label} description={description} icon={icon} />
      <Switch {...props} />
    </div>
  )
}

function CellSelect({
  className,
  label,
  description,
  icon,
  options,
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose...",
  disabled,
}: CellBaseProps & {
  className?: string
  options?: Array<{ value: string; label: React.ReactNode }>
  items?: Record<string, React.ReactNode> | Array<{ value: string; label: React.ReactNode }>
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string | null) => void
  placeholder?: string
  disabled?: boolean
}) {
  const list = React.useMemo(() => {
    if (options) return options
    if (!items) return []
    return Array.isArray(items)
      ? items
      : Object.entries(items).map(([k, v]) => ({ value: k, label: v }))
  }, [options, items])

  return (
    <div
      data-slot="cell-select"
      className={cn(
        "flex flex-col gap-[10px] px-[16px] py-[12px] sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <CellText label={label} description={description} icon={icon} />
      <div className="w-full sm:w-[220px]">
        <Select
          value={value}
          defaultValue={defaultValue}
          onValueChange={(val) => onValueChange?.(val == null ? null : String(val))}
          disabled={disabled}
        >
          <SelectTrigger size="sm" indicator="chevron-right">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {list.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

function CellSlider({
  className,
  label,
  description,
  icon,
  ...props
}: Omit<React.ComponentProps<typeof Slider>, "label" | "className"> &
  CellBaseProps & { className?: string }) {
  return (
    <div data-slot="cell-slider" className={cn("flex flex-col gap-[10px] px-[16px] py-[14px]", className)}>
      <CellText label={label} description={description} icon={icon} />
      <Slider showValue {...props} />
    </div>
  )
}

const DEFAULT_SWATCHES = ["#0f0f10", "#4b5563", "#007aff", "#7aa384", "#d49a6a", "#c47d90"]

function CellColorPicker({
  className,
  label,
  description,
  icon,
  colors = DEFAULT_SWATCHES,
  value,
  defaultValue = DEFAULT_SWATCHES[0],
  onValueChange,
  showInput = false,
}: CellBaseProps & {
  className?: string
  colors?: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (color: string) => void
  showInput?: boolean
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal

  function pick(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="cell-color-picker"
      className={cn(
        "flex flex-col gap-[10px] px-[16px] py-[12px] sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <CellText label={label} description={description} icon={icon} />
      <div className="flex items-center gap-[8px]">
        <RadioGroupPrimitive
          value={current}
          onValueChange={(v) => pick(String(v))}
          className="flex items-center gap-[6px]"
        >
          {colors.map((hex) => (
            <RadioPrimitive.Root
              key={hex}
              value={hex}
              aria-label={hex}
              style={{ backgroundColor: hex }}
              className="le-focus le-press inline-flex size-[22px] cursor-pointer items-center justify-center rounded-[6px] ring-1 ring-black/15 data-checked:ring-2 data-checked:ring-foreground data-checked:ring-offset-2 data-checked:ring-offset-card"
            >
              <RadioPrimitive.Indicator className="text-white">
                <CheckIcon className="size-[12px] stroke-[2.5]" />
              </RadioPrimitive.Indicator>
            </RadioPrimitive.Root>
          ))}
        </RadioGroupPrimitive>
        {showInput && (
          <input
            value={current}
            onChange={(e) => pick(e.target.value)}
            aria-label="Custom color hex"
            className="le-figure le-focus h-[28px] w-[78px] rounded-[8px] border border-(--le-edge) bg-card px-[8px] font-le-mono text-[12px] text-foreground"
          />
        )}
      </div>
    </div>
  )
}

export { CellGroup, Cell, CellSwitch, CellSelect, CellSlider, CellColorPicker }
