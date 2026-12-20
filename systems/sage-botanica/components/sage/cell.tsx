"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/sage/select"
import { Slider } from "@/components/sage/slider"
import { Switch } from "@/components/sage/switch"

/**
 * Cell · Sage Botanica
 * Individual 14px botanical setting rows stacked 10px apart (no boxed iOS divide-y cards, zero shadow),
 * headed by a 12px uppercase .sb-kicker label, with 38px 12px-radius sage-wash icon squircles.
 */
type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  /** Leading 18px icon drawn in a 38px 12px-radius sage squircle. */
  icon?: React.ReactNode
}

function CellGroup({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title?: React.ReactNode; description?: React.ReactNode }) {
  const id = React.useId()
  return (
    <div data-slot="cell-group-wrapper" className={cn("grid w-full gap-[10px]", className)} {...props}>
      {title ? (
        <div id={id} data-slot="cell-group-title" className="sb-kicker px-[4px]">
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="grid gap-[10px]"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-[4px] text-[12px] leading-[18px] text-(--sb-mist)">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function CellText({ label, description, icon, labelId, descriptionId }: CellBaseProps & { labelId?: string; descriptionId?: string }) {
  return (
    <>
      {icon ? (
        <span
          data-slot="cell-icon"
          className="grid size-[38px] shrink-0 place-items-center rounded-[12px] bg-(--sb-leaf) text-(--sb-brand-text) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate font-semibold text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-[12px] leading-[18px] text-(--sb-mist)">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass = "flex min-h-[60px] items-center gap-[14px] rounded-[14px] border border-(--sb-vein) bg-card px-[16px] py-[12px] text-[14px]"

function Cell({ className, label, description, icon, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(rowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-[8px] text-(--sb-mist)">
          {children}
        </div>
      ) : null}
    </div>
  )
}

function CellSwitch({ className, label, description, icon, ...props }: React.ComponentProps<typeof Switch> & CellBaseProps) {
  const id = React.useId()
  return (
    <label
      data-slot="cell"
      data-disabled={props.disabled || undefined}
      className={cn(rowClass, "cursor-pointer transition-colors duration-[180ms] select-none hover:bg-(--sb-dew)/65 data-disabled:cursor-not-allowed data-disabled:opacity-45", className)}
    >
      <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} descriptionId={description ? `${id}-d` : undefined} />
      <Switch
        aria-labelledby={`${id}-l`}
        aria-describedby={description ? `${id}-d` : undefined}
        className="ml-auto after:hidden"
        {...props}
      />
    </label>
  )
}

function CellSelect({
  className,
  label,
  description,
  icon,
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose",
  disabled,
}: CellBaseProps & {
  className?: string
  items: Record<string, React.ReactNode>
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: React.ReactNode
  disabled?: boolean
}) {
  const id = React.useId()
  return (
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn(rowClass, "data-disabled:opacity-45", className)}>
      <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} descriptionId={description ? `${id}-d` : undefined} />
      <Select
        items={items}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next as string | null)}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          data-slot="cell-select-trigger"
          aria-labelledby={`${id}-l`}
          aria-describedby={description ? `${id}-d` : undefined}
          className="ml-auto flex h-[36px] max-w-[55%] min-w-0 cursor-pointer items-center gap-[6px] rounded-[10px] bg-(--sb-leaf) px-[12px] text-[13px] font-medium text-(--sb-brand-text) transition-colors outline-none select-none hover:bg-(--sb-scoop) focus-visible:outline-[1.5px] focus-visible:outline-ring disabled:cursor-not-allowed data-popup-open:bg-(--sb-scoop)"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-[14px] shrink-0 stroke-[1.75]" />
        </SelectPrimitive.Trigger>
        <SelectContent align="end">
          {Object.entries(items).map(([v, text]) => (
            <SelectItem key={v} value={v}>
              {text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function CellSlider({ className, label, description, icon, showValue = true, ...props }: React.ComponentProps<typeof Slider> & CellBaseProps) {
  return (
    <div data-slot="cell" className={cn("grid gap-[10px] rounded-[14px] border border-(--sb-vein) bg-card px-[16px] py-[14px] text-[14px]", className)}>
      <div className="flex items-center gap-[14px]">
        {icon ? (
          <span className="grid size-[38px] shrink-0 place-items-center rounded-[12px] bg-(--sb-leaf) text-(--sb-brand-text) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]">
            {icon}
          </span>
        ) : null}
        <Slider label={label} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="text-[12px] leading-[18px] text-(--sb-mist)">{description}</span> : null}
    </div>
  )
}

const HEX = /^#?([0-9a-f]{6})$/i
const normalise = (hex: string) => {
  const m = HEX.exec(hex.trim())
  return m ? `#${m[1].toLowerCase()}` : null
}

function CellColorPicker({
  className,
  label,
  description,
  icon,
  colors,
  value: valueProp,
  defaultValue,
  onValueChange,
  showInput = true,
  disabled,
}: CellBaseProps & {
  className?: string
  colors: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  showInput?: boolean
  disabled?: boolean
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(normalise(defaultValue ?? colors[0] ?? "") ?? "")
  const value = valueProp !== undefined ? (normalise(valueProp) ?? valueProp) : inner
  const [draft, setDraft] = React.useState(value)
  const [seen, setSeen] = React.useState(value)
  if (seen !== value) {
    setSeen(value)
    setDraft(value)
  }
  const commit = (next: string) => {
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }
  const invalid = normalise(draft) === null

  return (
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[12px] rounded-[14px] border border-(--sb-vein) bg-card px-[16px] py-[14px] text-[14px] data-disabled:opacity-45", className)}>
      <div className="flex items-center gap-[14px]">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-[24px] shrink-0 rounded-[8px] border border-foreground/15"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-[12px]">
        <RadioGroupPrimitive
          aria-labelledby={`${id}-l`}
          value={colors.map((c) => normalise(c)).includes(value) ? value : null}
          onValueChange={(next) => commit(next as string)}
          disabled={disabled}
          className="flex flex-wrap items-center gap-[8px]"
        >
          {colors.map((c) => {
            const hex = normalise(c) ?? c
            return (
              <RadioPrimitive.Root
                key={hex}
                value={hex}
                aria-label={hex}
                data-slot="cell-color-swatch"
                className="relative size-[26px] cursor-pointer rounded-[9px] border border-foreground/15 transition-transform duration-[150ms] ease-(--sb-ease) outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-checked:scale-105 data-checked:outline-2 data-checked:outline-offset-2 data-checked:outline-primary data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="ml-auto flex h-[38px] w-[112px] items-center gap-[4px] rounded-[12px] border border-(--sb-stem) bg-card px-[12px] font-sb-mono text-[12px] text-(--sb-mist) tabular-nums transition-colors has-focus-visible:border-primary data-invalid:border-destructive"
          >
            #
            <input
              aria-label="Hex colour"
              aria-invalid={invalid || undefined}
              value={draft.replace(/^#/, "")}
              maxLength={6}
              disabled={disabled}
              spellCheck={false}
              onChange={(event) => {
                const raw = event.target.value.replace(/[^0-9a-f]/gi, "")
                setDraft(`#${raw}`)
                const next = normalise(raw)
                if (next) commit(next)
              }}
              onBlur={() => setDraft(value)}
              className="h-full min-w-0 flex-1 bg-transparent text-foreground outline-none"
            />
          </label>
        ) : null}
      </div>
    </div>
  )
}

export { CellGroup, Cell, CellSwitch, CellSelect, CellSlider, CellColorPicker }
