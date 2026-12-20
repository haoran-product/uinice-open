"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/riso/select"
import { Slider } from "@/components/riso/slider"
import { Switch } from "@/components/riso/switch"

/**
 * Cell · Riso Press
 * Ruled specification rows on a .dr-sheet (3px top ink rule, 1px 40% hairlines, 46px min row height).
 * Pairs 11px mono labels with Switch, Select, Slider, or spot-ink swatches (4px swatch corners + .dr-line-field hex input).
 * <CellGroup title="Press checks"><CellSwitch label="Auto knockout" defaultChecked /><CellSelect label="Stock" items={{ a: "170gsm" }} /></CellGroup>
 */
type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  /** Leading icon inside a 30px square paper plate. */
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
        <div id={id} data-slot="cell-group-title" className="dr-kicker">
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="dr-sheet divide-y divide-foreground/40 rounded-none border-b border-foreground/40"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="dr-folio text-muted-foreground">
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
          className="grid size-(--dr-ctl-h-sm) shrink-0 place-items-center rounded-none border-2 border-(--dr-rule) bg-surface-2 text-foreground [&_svg:not([class*='size-'])]:size-[14px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate font-dr-mono text-[11px] font-bold tracking-[0.14em] text-foreground uppercase">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-[13px] leading-[1.4] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const cellRow = "flex min-h-(--dr-ctl-h-lg) items-center gap-[12px] px-[18px] py-[10px] text-[14px]"

/** Plain ruled row with a trailing slot for badges, buttons, or tabular figures. */
function Cell({
  className,
  label,
  description,
  icon,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(cellRow, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-[8px] text-muted-foreground">
          {children}
        </div>
      ) : null}
    </div>
  )
}

/** Ruled toggle row wrapping the entire row as the Switch label. */
function CellSwitch({ className, label, description, icon, ...props }: React.ComponentProps<typeof Switch> & CellBaseProps) {
  const id = React.useId()
  return (
    <label
      data-slot="cell"
      data-disabled={props.disabled || undefined}
      className={cn(cellRow, "cursor-pointer select-none data-disabled:cursor-not-allowed data-disabled:opacity-40", className)}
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

/** Ruled row with a right-aligned form-line Select trigger. */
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn(cellRow, "data-disabled:opacity-40", className)}>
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
          className="dr-line-field ml-auto flex h-(--dr-ctl-h-sm) max-w-[55%] min-w-0 cursor-pointer items-center gap-[6px] px-[6px] font-dr-mono text-[11px] font-bold tracking-[0.1em] text-foreground uppercase select-none disabled:cursor-not-allowed"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-[12px] shrink-0 text-muted-foreground" />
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

/** Full-width Slider row with tabular mono readout. */
function CellSlider({ className, label, description, icon, showValue = true, ...props }: React.ComponentProps<typeof Slider> & CellBaseProps) {
  return (
    <div data-slot="cell" className={cn("grid gap-[8px] px-[18px] py-[12px] text-[14px]", className)}>
      <div className="flex items-center gap-[12px]">
        {icon ? (
          <span className="grid size-(--dr-ctl-h-sm) shrink-0 place-items-center rounded-none border-2 border-(--dr-rule) bg-surface-2 text-foreground [&_svg:not([class*='size-'])]:size-[14px]">
            {icon}
          </span>
        ) : null}
        <Slider label={label} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="dr-folio text-muted-foreground">{description}</span> : null}
    </div>
  )
}

const HEX_RE = /^#?([0-9a-f]{6})$/i
const cleanHex = (hex: string) => {
  const m = HEX_RE.exec(hex.trim())
  return m ? `#${m[1].toLowerCase()}` : null
}

/** Spot-ink swatch selector (4px swatch corners per spec) with a .dr-line-field hex input. */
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
  const [inner, setInner] = React.useState(cleanHex(defaultValue ?? colors[0] ?? "") ?? "")
  const value = valueProp !== undefined ? (cleanHex(valueProp) ?? valueProp) : inner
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
  const invalid = cleanHex(draft) === null

  return (
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[10px] px-[18px] py-[12px] text-[14px] data-disabled:opacity-40", className)}>
      <div className="flex items-center gap-[12px]">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-[23px] shrink-0 rounded-[4px] border-2 border-(--dr-rule)"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-[12px]">
        <RadioGroupPrimitive
          aria-labelledby={`${id}-l`}
          value={colors.map((c) => cleanHex(c)).includes(value) ? value : null}
          onValueChange={(next) => commit(next as string)}
          disabled={disabled}
          className="flex flex-wrap items-center gap-[8px]"
        >
          {colors.map((c) => {
            const hex = cleanHex(c) ?? c
            return (
              <RadioPrimitive.Root
                key={hex}
                value={hex}
                aria-label={hex}
                data-slot="cell-color-swatch"
                className="relative size-[23px] cursor-pointer rounded-[4px] border-2 border-(--dr-rule) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-checked:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-checked:ring-2 data-checked:ring-primary data-checked:ring-offset-1 data-disabled:cursor-not-allowed"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="dr-line-field dr-num ml-auto flex h-(--dr-ctl-h-sm) w-[104px] items-center gap-[4px] px-[4px] text-[11px] font-bold text-muted-foreground"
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
                const next = cleanHex(raw)
                if (next) commit(next)
              }}
              onBlur={() => setDraft(value)}
              className="h-full min-w-0 flex-1 bg-transparent text-foreground uppercase outline-none"
            />
          </label>
        ) : null}
      </div>
    </div>
  )
}

export { CellGroup, Cell, CellSwitch, CellSelect, CellSlider, CellColorPicker }
