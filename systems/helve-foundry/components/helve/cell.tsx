"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/helve/select"
import { Slider } from "@/components/helve/slider"
import { Switch } from "@/components/helve/switch"

/**
 * Cell · Helve Foundry
 * Settings ledger inside a 2px carbon-crowned .ha-callout-plate divided by 1px --ha-hair rules: 54px rows
 * (--ha-win-h), 32px square icon tiles on --ha-tray, IBM Plex Mono section headers, square-cut color
 * swatches, and baseline .ha-rule-field hex inputs.
 */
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
}: Omit<React.ComponentProps<"div">, "title"> & { title?: React.ReactNode; description?: React.ReactNode }) {
  const id = React.useId()
  return (
    <div data-slot="cell-group-wrapper" className={cn("grid w-full gap-[8px]", className)} {...props}>
      {title ? (
        <div
          id={id}
          data-slot="cell-group-title"
          className="ha-index flex items-center justify-between ha-foundry-rule px-[2px] pb-[4px] font-ha-mono text-[10px] text-(--ha-dim)"
        >
          <span>{title}</span>
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="ha-callout-plate divide-y divide-(--ha-hair) overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card shadow-none"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-[2px] ha-meta ha-tnum font-ha-mono text-[11.5px] text-(--ha-dim)">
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
          className="ha-badge-cell grid size-[32px] shrink-0 place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate text-[15px] leading-[21px] font-medium text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-[13px] leading-[18px] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const cellRowClass = "flex min-h-(--ha-win-h) items-center gap-[14px] px-[18px] py-[10px] text-[15px]"

function Cell({ className, label, description, icon, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(cellRowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-[10px] text-(--ha-dim)">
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
      className={cn(
        cellRowClass,
        "cursor-pointer select-none transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:bg-(--ha-tray) data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
    >
      <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} descriptionId={description ? `${id}-d` : undefined} />
      <Switch aria-labelledby={`${id}-l`} aria-describedby={description ? `${id}-d` : undefined} className="ml-auto after:hidden" {...props} />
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn(cellRowClass, "data-disabled:opacity-50", className)}>
      <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} descriptionId={description ? `${id}-d` : undefined} />
      <Select items={items} value={value} defaultValue={defaultValue} onValueChange={(next) => onValueChange?.(next as string | null)} disabled={disabled}>
        <SelectPrimitive.Trigger
          data-slot="cell-select-trigger"
          aria-labelledby={`${id}-l`}
          aria-describedby={description ? `${id}-d` : undefined}
          className="ha-focus -mr-[6px] ml-auto flex h-(--ha-ctl-sm) max-w-[55%] min-w-0 cursor-pointer items-center gap-[6px] rounded-(--ha-ctl-r) border border-transparent px-[10px] font-ha-mono text-[13px] text-muted-foreground transition-colors duration-(--ha-quick) ease-(--ha-ease) outline-none select-none hover:border-(--ha-hair) hover:bg-(--ha-tray) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed data-popup-open:border-(--ha-ink-line) data-popup-open:bg-(--ha-tray) data-popup-open:text-foreground"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-[14px] shrink-0 stroke-[1.5]" />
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
    <div data-slot="cell" className={cn("grid gap-[10px] px-[18px] py-[14px] text-[15px]", className)}>
      <div className="flex items-center gap-[14px]">
        {icon ? (
          <span className="ha-badge-cell grid size-[32px] shrink-0 place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground [&_svg]:size-[16px] [&_svg]:stroke-[1.5]">
            {icon}
          </span>
        ) : null}
        <Slider label={<span className="font-medium">{label}</span>} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="text-[13px] text-muted-foreground">{description}</span> : null}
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[12px] px-[18px] py-[14px] text-[15px] data-disabled:opacity-50", className)}>
      <div className="flex items-center gap-[14px]">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span aria-hidden="true" data-slot="cell-color-preview" className="ml-auto size-[22px] shrink-0 rounded-(--ha-ctl-r) border border-(--ha-ink-line)" style={{ backgroundColor: value }} />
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
                className="ha-focus relative size-[24px] cursor-pointer rounded-(--ha-ctl-r) border border-(--ha-ink-line) transition-transform duration-(--ha-quick) ease-(--ha-ease) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-checked:outline-2 data-checked:outline-offset-2 data-checked:outline-foreground data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="ha-rule-field ml-auto flex h-(--ha-ctl-sm) w-[108px] items-center gap-[4px] border-b border-(--ha-ink-line) px-[4px] font-ha-mono text-[13px] ha-tnum text-(--ha-dim) data-invalid:border-b-destructive"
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
