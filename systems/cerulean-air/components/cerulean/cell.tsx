"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/cerulean/select"
import { Slider } from "@/components/cerulean/slider"
import { Switch } from "@/components/cerulean/switch"

/**
 * Cell · Cerulean Air
 * Borderless pure white 24px settings container holding airy 56px rows separated by soft sky hairlines,
 * paired with 32px 10px-rounded sunken icon badges, 10px Micro group headings, 46×26 capsule switches, and 34px pill triggers.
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
        <div id={id} data-slot="cell-group-title" className="ca-micro px-[10px] uppercase">
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="divide-y divide-border/70 overflow-hidden rounded-[24px] bg-card"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="px-[10px] text-[12px] text-(--ca-muted-2)">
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
          className="grid size-[32px] shrink-0 place-items-center rounded-[10px] bg-(--ca-sunken) text-foreground [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span id={labelId} data-slot="cell-label" className="truncate font-ca-display text-[15px] font-medium text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="text-[12px] leading-[1.35] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass = "flex min-h-[58px] items-center gap-[12px] px-[22px] py-[14px] text-[14px]"

function Cell({ className, label, description, icon, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(rowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-[8px] text-muted-foreground">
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
          className="ml-auto flex h-[34px] max-w-[55%] min-w-0 cursor-pointer items-center gap-[6px] rounded-full border border-transparent bg-(--ca-sunken) px-[12px] text-[13px] text-foreground transition-[background-color,border-color] duration-200 ease-ca outline-none select-none hover:border-(--ca-line-strong) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed data-popup-open:border-ring data-popup-open:bg-(--ca-tint) data-popup-open:text-(--ca-tint-ink)"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" strokeWidth={1.35} className="size-[14px] shrink-0 text-muted-foreground" />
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
    <div data-slot="cell" className={cn("grid gap-[10px] px-[22px] py-[16px] text-[14px]", className)}>
      <div className="flex items-center gap-[12px]">
        {icon ? (
          <span className="grid size-[32px] shrink-0 place-items-center rounded-[10px] bg-(--ca-sunken) text-foreground [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]">
            {icon}
          </span>
        ) : null}
        <Slider label={<span className="font-ca-display text-[15px] font-medium text-foreground">{label}</span>} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="text-[12px] text-muted-foreground">{description}</span> : null}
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-[12px] px-[22px] py-[16px] text-[14px] data-disabled:opacity-45", className)}>
      <div className="flex items-center gap-[12px]">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-[22px] shrink-0 rounded-full border border-border"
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
                className="relative size-[26px] cursor-pointer rounded-full border border-foreground/10 transition-transform duration-150 ease-ca outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] focus-visible:outline-ring data-checked:scale-110 data-checked:outline-[2px] data-checked:outline-offset-[2px] data-checked:outline-primary data-disabled:cursor-not-allowed motion-reduce:transition-none"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="ml-auto flex h-[34px] w-[112px] items-center gap-[4px] rounded-full border border-(--ca-line-strong) bg-card px-[12px] font-ca-mono text-[12px] text-(--ca-muted-2) tabular-nums transition-[border-color] has-focus-visible:border-ring has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[2px] has-focus-visible:outline-ring data-invalid:border-destructive"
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
