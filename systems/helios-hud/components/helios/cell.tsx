"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/helios/select"
import { Slider } from "@/components/helios/slider"
import { Switch } from "@/components/helios/switch"

/**
 * Cell · Helios HUD
 * MFD calibration parameter rows inside a 1.5px bracketed matrix (.hh-brackets) divided by 1px hairlines.
 * CellGroup prefixes its title with `//`; each row highlights with a surface-2 wash on hover and pairs
 * a framed .hh-icon-chip, mono uppercase label + description, and right-aligned control or tabular readout.
 * Usage: <CellGroup title="BUS PROTECTION"><CellSwitch label="STRICT CRC32" defaultChecked /></CellGroup>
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
    <div data-slot="cell-group-wrapper" className={cn("grid w-full gap-(--hh-gap-led)", className)} {...props}>
      {title ? (
        <div
          id={id}
          data-slot="cell-group-title"
          className="px-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-muted-foreground before:mr-1 before:text-primary before:content-['//']"
        >
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="hh-brackets divide-y divide-border overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-1 font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground">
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
        <span data-slot="cell-icon" className="hh-icon-chip [&_svg:not([class*='size-'])]:size-3.5">
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span id={labelId} data-slot="cell-label" className="truncate font-hh-mono text-hh-ctl font-semibold tracking-[0.05em] uppercase text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass =
  "flex min-h-[52px] items-center gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-gap-chip) font-hh-sans text-hh-body transition-colors duration-(--hh-quick) ease-hh hover:bg-surface-2/80"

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
        <div
          data-slot="cell-trailing"
          className="ml-auto flex shrink-0 items-center gap-(--hh-gap-led) font-hh-mono text-hh-ctl text-(--hh-brand-text) tabular-nums"
        >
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
      className={cn(rowClass, "cursor-pointer select-none data-disabled:cursor-not-allowed data-disabled:opacity-40", className)}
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
  placeholder = "CHOOSE",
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn(rowClass, "data-disabled:opacity-40", className)}>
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
          className="hh-field ml-auto flex h-(--hh-ctl-sm) max-w-[55%] min-w-0 cursor-pointer items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-hair) border-input bg-surface-2 px-(--hh-gap-led) font-hh-mono text-hh-label font-semibold tracking-[0.05em] uppercase text-(--hh-brand-text) outline-none select-none hover:border-primary focus-visible:border-primary disabled:cursor-not-allowed data-popup-open:border-primary data-popup-open:bg-soft"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-3 shrink-0" />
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
    <div data-slot="cell" className={cn("grid gap-(--hh-gap-led) px-(--hh-pad-tile) py-(--hh-gap-chip) font-hh-sans text-hh-body", className)}>
      <div className="flex items-center gap-(--hh-gap-chip)">
        {icon ? (
          <span className="hh-icon-chip [&_svg:not([class*='size-'])]:size-3.5">{icon}</span>
        ) : null}
        <Slider label={label} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="font-hh-mono text-hh-meta text-muted-foreground">{description}</span> : null}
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
    <div
      data-slot="cell"
      data-disabled={disabled || undefined}
      className={cn("grid gap-(--hh-gap-chip) px-(--hh-pad-tile) py-(--hh-gap-chip) font-hh-sans text-hh-body data-disabled:opacity-40", className)}
    >
      <div className="flex items-center gap-(--hh-gap-chip)">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-(--hh-ctl-xs) shrink-0 rounded-none border-(length:--hh-frame) border-border"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-(--hh-gap-chip)">
        <RadioGroupPrimitive
          aria-labelledby={`${id}-l`}
          value={colors.map((c) => normalise(c)).includes(value) ? value : null}
          onValueChange={(next) => commit(next as string)}
          disabled={disabled}
          className="flex flex-wrap items-center gap-(--hh-gap-led)"
        >
          {colors.map((c) => {
            const hex = normalise(c) ?? c
            return (
              <RadioPrimitive.Root
                key={hex}
                value={hex}
                aria-label={hex}
                data-slot="cell-color-swatch"
                className="relative size-(--hh-ctl-sm) cursor-pointer rounded-none border-(length:--hh-hair) border-border transition-shadow duration-(--hh-quick) ease-hh outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-checked:shadow-[0_0_0_2px_var(--card),0_0_0_3.5px_var(--primary)] data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="hh-field ml-auto flex h-(--hh-ctl-sm) w-[112px] items-center gap-1 rounded-none border-(length:--hh-frame) border-input bg-card px-(--hh-gap-led) font-hh-mono text-hh-label text-faint tabular-nums data-invalid:border-destructive"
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
              className="h-full min-w-0 flex-1 bg-transparent text-foreground uppercase outline-none"
            />
          </label>
        ) : null}
      </div>
    </div>
  )
}

export { CellGroup, Cell, CellSwitch, CellSelect, CellSlider, CellColorPicker }
