"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/terracotta/select"
import { Slider } from "@/components/terracotta/slider"
import { Switch } from "@/components/terracotta/switch"

/**
 * Cell · Terracotta Linen
 * Grouped settings rows inside a 10px-radius 0.5px-hairline .tl-frame container (zero shadow), split by 0.5px
 * horizontal ink hairlines and generous 20px horizontal / 14px vertical padding for list views.
 * Includes CellSwitch, CellSelect, CellSlider (3px track), and CellColorPicker (32px mono hex input).
 */
type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  /** Leading 16px 1.5-stroke icon in a 32px warm linen tile. */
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
    <div data-slot="cell-group-wrapper" className={cn("grid w-full gap-[8px]", className)} {...props}>
      {title ? (
        <div id={id} data-slot="cell-group-title" className="px-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) font-semibold text-(--tl-ink-2)">
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="tl-frame divide-y-[0.5px] divide-(--tl-hair) overflow-hidden"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">
          {description}
        </p>
      ) : null}
    </div>
  )
}

/** Label + description block shared by every row. */
function CellText({ label, description, icon, labelId, descriptionId }: CellBaseProps & { labelId?: string; descriptionId?: string }) {
  return (
    <>
      {icon ? (
        <span
          data-slot="cell-icon"
          className="grid size-[32px] shrink-0 place-items-center rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate font-medium text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass = "flex min-h-[56px] items-center gap-[12px] px-[20px] py-[14px] text-(length:--tl-text-body) leading-(--tl-leading)"

/** A plain row. `children` is the trailing slot (a Badge, a Button, a tabular value…). */
function Cell({ className, label, description, icon, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(rowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-[8px] text-(--tl-ink-3)">
          {children}
        </div>
      ) : null}
    </div>
  )
}

/** Row with a Switch. Clicking anywhere on the row toggles it. */
function CellSwitch({ className, label, description, icon, ...props }: React.ComponentProps<typeof Switch> & CellBaseProps) {
  const id = React.useId()
  return (
    <label
      data-slot="cell"
      data-disabled={props.disabled || undefined}
      className={cn(rowClass, "cursor-pointer select-none hover:bg-(--tl-linen)/60 data-disabled:cursor-not-allowed data-disabled:opacity-45", className)}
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

/** Row with a hairline trailing select trigger opening the 12px Select popover. */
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
  /** value → label */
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
          className="tl-focus -mr-[6px] ml-auto flex h-(--tl-h-md) max-w-[55%] min-w-0 cursor-pointer items-center gap-(--tl-gap-xs) rounded-[8px] border-(length:--tl-hair-w) border-transparent px-[10px] text-(length:--tl-text-body) leading-(--tl-leading) text-(--tl-ink-2) transition-colors outline-none select-none hover:border-(--tl-hair) hover:bg-(--tl-stone) hover:text-foreground disabled:cursor-not-allowed data-popup-open:border-(--tl-hair-mid) data-popup-open:bg-(--tl-stone) data-popup-open:text-foreground"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" strokeWidth={1.5} className="size-[14px] shrink-0" />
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

/** Row with a full-width 3px-track Slider and right-aligned tabular mono value. */
function CellSlider({ className, label, description, icon, showValue = true, ...props }: React.ComponentProps<typeof Slider> & CellBaseProps) {
  return (
    <div data-slot="cell" className={cn("grid gap-[8px] px-[20px] py-[14px] text-(length:--tl-text-body) leading-(--tl-leading)", className)}>
      <div className="flex items-center gap-[12px]">
        {icon ? (
          <span className="grid size-[32px] shrink-0 place-items-center rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]">
            {icon}
          </span>
        ) : null}
        <Slider label={<span className="text-(length:--tl-text-body) font-medium">{label}</span>} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</span> : null}
    </div>
  )
}

const HEX = /^#?([0-9a-f]{6})$/i
const normalise = (hex: string) => {
  const m = HEX.exec(hex.trim())
  return m ? `#${m[1].toLowerCase()}` : null
}

/** Row with colour swatches (a radio group) and a 32px hairline hex field. */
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
  /** Swatches, "#rrggbb". */
  colors: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Show the hex field next to the swatches. */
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[12px] px-[20px] py-[14px] text-(length:--tl-text-body) leading-(--tl-leading) data-disabled:opacity-45", className)}>
      <div className="flex items-center gap-[12px]">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-[20px] shrink-0 rounded-[6px] border-(length:--tl-hair-w) border-(--tl-hair-mid)"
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
                className="tl-focus relative size-[24px] cursor-pointer rounded-[6px] border-(length:--tl-hair-w) border-(--tl-hair-mid) transition-transform duration-(--tl-quick) ease-(--tl-ease) outline-none data-checked:scale-105 data-checked:outline-2 data-checked:outline-offset-2 data-checked:outline-primary data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="ml-auto flex h-(--tl-h-md) w-[108px] items-center gap-[4px] rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card px-[10px] font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) tabular-nums text-(--tl-ink-3) transition-[border-color] has-focus-visible:border-(--tl-hair-strong) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--tl-focus) data-invalid:border-(--tl-danger-border)"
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
