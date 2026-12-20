"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/cyanotype/select"
import { Slider } from "@/components/cyanotype/slider"
import { Switch } from "@/components/cyanotype/switch"

/**
 * Cell · Cyanotype Plan
 * Blueprint specification rows inside an 8px .hb-board container split by 0.5px architectural hairlines:
 * optional 24px .hb-chrome title bar, 34px blueprint icon wells, 54px minimum row height, 20px side inset,
 * overhanging-knob CellSwitch, bordered CellSelect, dual-thickness CellSlider, and swatch CellColorPicker.
 *   <CellGroup title="Notifications">
 *     <CellSwitch label="Weekly report" description="Every Monday at 09:00" defaultChecked />
 *     <CellSelect label="Language" items={{ en: "English", de: "Deutsch" }} defaultValue="en" />
 *   </CellGroup>
 */
type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  /** Leading 16px icon set inside a 34px blueprint well badge. */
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
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="hb-board overflow-hidden"
      >
        {title ? (
          <div id={id} data-slot="cell-group-title" className="hb-chrome">
            <span className="hb-coord">Sheet A-204</span>
            <span className="truncate">{title}</span>
          </div>
        ) : null}
        <div className="divide-y-[0.5px] divide-(--hb-hair)">{children}</div>
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-[4px] font-hb-mono text-[11px] text-(--hb-ink-dim)">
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
          className="grid size-[34px] shrink-0 place-items-center rounded-(--hb-r-ctl) border border-(--hb-rule) bg-(--hb-well) text-(--hb-brand-text) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate text-[14px] font-semibold text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-[12px] leading-[18px] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass = "flex min-h-[54px] items-center gap-(--hb-gap-tight) px-(--hb-pad-node) py-[12px] font-hb-sans text-[14px]"

function Cell({
  className,
  label,
  description,
  icon,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(rowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ms-auto flex shrink-0 items-center gap-(--hb-gap-tight) font-hb-mono text-[12px] text-muted-foreground">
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
      className={cn(rowClass, "cursor-pointer select-none data-disabled:cursor-not-allowed data-disabled:opacity-45", className)}
    >
      <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} descriptionId={description ? `${id}-d` : undefined} />
      <Switch
        aria-labelledby={`${id}-l`}
        aria-describedby={description ? `${id}-d` : undefined}
        className="ms-auto after:hidden"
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
          className="hb-tool ms-auto flex h-(--hb-h-sm) max-w-[55%] min-w-0 cursor-pointer items-center gap-[6px] px-[10px] font-hb-mono text-[12px] outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-primary disabled:cursor-not-allowed data-popup-open:border-primary data-popup-open:bg-(--hb-select)"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-[14px] shrink-0 stroke-[1.5] text-(--hb-ink-dim)" />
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
    <div data-slot="cell" className={cn("grid gap-(--hb-gap-tight) px-(--hb-pad-node) py-[14px] text-[14px]", className)}>
      <div className="flex items-center gap-(--hb-gap-tight)">
        {icon ? (
          <span className="grid size-[34px] shrink-0 place-items-center rounded-(--hb-r-ctl) border border-(--hb-rule) bg-(--hb-well) text-(--hb-brand-text) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]">
            {icon}
          </span>
        ) : null}
        <Slider label={<span className="font-semibold">{label}</span>} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="text-[12px] leading-[18px] text-muted-foreground">{description}</span> : null}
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[12px] px-(--hb-pad-node) py-[14px] text-[14px] data-disabled:opacity-45", className)}>
      <div className="flex items-center gap-(--hb-gap-tight)">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ms-auto size-[22px] shrink-0 rounded-(--hb-r-ctl) border border-(--hb-rule)"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-(--hb-gap-tight)">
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
                className="relative size-[24px] cursor-pointer rounded-(--hb-r-ctl) border border-(--hb-rule) transition-[outline-color,transform] duration-140 ease-(--hb-ease) outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary data-checked:outline-2 data-checked:outline-offset-2 data-checked:outline-primary data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="hb-field ms-auto flex h-(--hb-h-sm) w-[112px] items-center gap-[4px] px-[10px] font-hb-mono text-[12px] text-(--hb-ink-dim) tabular-nums data-invalid:border-destructive"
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
