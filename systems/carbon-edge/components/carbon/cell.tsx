"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/carbon/select"
import { Slider } from "@/components/carbon/slider"
import { Switch } from "@/components/carbon/switch"

/**
 * Cell · Carbon Edge
 * Measured IBM Carbon v11 Contained List settings group: 0px sharp .ce-tile container bordered by 1px rules, 56px minimum row height with 16px side padding, 48x24 Carbon Toggle, bottom-bordered .ce-field colour input, and sharp 0px colour swatches.
 *   <CellGroup title="Notifications">
 *     <CellSwitch label="Weekly report" description="Every Monday at 09:00" defaultChecked />
 *     <CellSelect label="Language" items={{ en: "English", de: "Deutsch" }} defaultValue="en" />
 *     <CellSlider label="Volume" defaultValue={60} />
 *     <CellColorPicker label="Brand colour" colors={brandColours} defaultValue={brandColours[0]} />
 *   </CellGroup>
 */
type CellBaseProps = {
  label: React.ReactNode
  description?: React.ReactNode
  /** Leading 16px icon, drawn in a 32px sharp 0px layer-02 tile. */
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
    <div data-slot="cell-group-wrapper" className={cn("grid w-full gap-2", className)} {...props}>
      {title ? (
        <div id={id} data-slot="cell-group-title" className="ce-label font-semibold text-(--ce-ink-secondary)">
          {title}
        </div>
      ) : null}
      <div
        role="group"
        aria-labelledby={title ? id : undefined}
        data-slot="cell-group"
        className="ce-tile divide-y divide-(--ce-rule) overflow-hidden border border-(--ce-rule)"
      >
        {children}
      </div>
      {description ? (
        <p data-slot="cell-group-description" className="ce-label text-(--ce-ink-helper)">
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
          className="grid size-8 shrink-0 place-items-center rounded-none border border-(--ce-rule) bg-(--ce-layer-02) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span id={labelId} data-slot="cell-label" className="truncate font-semibold text-foreground">
          {label}
        </span>
        {description ? (
          <span id={descriptionId} data-slot="cell-description" className="ce-label text-(--ce-ink-secondary)">
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
}

const rowClass = "flex min-h-[56px] items-center gap-4 px-4 py-3 text-[14px] leading-[18px] tracking-[0.16px]"

function Cell({ className, label, description, icon, children, ...props }: Omit<React.ComponentProps<"div">, "children"> & CellBaseProps & { children?: React.ReactNode }) {
  return (
    <div data-slot="cell" className={cn(rowClass, className)} {...props}>
      <CellText label={label} description={description} icon={icon} />
      {children != null ? (
        <div data-slot="cell-trailing" className="ml-auto flex shrink-0 items-center gap-2 text-(--ce-ink-secondary)">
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
      className={cn(rowClass, "ce-motion cursor-pointer select-none hover:bg-(--ce-layer-hover) data-disabled:cursor-not-allowed data-disabled:opacity-45", className)}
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
          className="ce-focus ce-motion ml-auto flex h-(--ce-ctl-sm) max-w-[55%] min-w-0 cursor-pointer items-center gap-2 rounded-none border-b border-(--ce-field-line) bg-(--ce-layer-02) px-3 text-[14px] leading-[18px] tracking-[0.16px] text-foreground outline-none select-none hover:bg-(--ce-layer-hover) disabled:cursor-not-allowed data-popup-open:outline-2 data-popup-open:-outline-offset-2 data-popup-open:outline-(--ce-focus)"
        >
          <SelectPrimitive.Value placeholder={placeholder} className="min-w-0 truncate" />
          <ChevronsUpDownIcon aria-hidden="true" className="size-4 shrink-0 stroke-[1.5] text-(--ce-ink-secondary)" />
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
    <div data-slot="cell" className={cn("grid gap-2 p-4 text-[14px] leading-[18px] tracking-[0.16px]", className)}>
      <div className="flex items-center gap-3">
        {icon ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-none border border-(--ce-rule) bg-(--ce-layer-02) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4">
            {icon}
          </span>
        ) : null}
        <Slider label={<span className="font-semibold text-foreground">{label}</span>} showValue={showValue} className="flex-1" {...props} />
      </div>
      {description ? <span className="ce-label text-(--ce-ink-secondary)">{description}</span> : null}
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
    <div data-slot="cell" data-disabled={disabled || undefined} className={cn("grid gap-3 p-4 text-[14px] leading-[18px] tracking-[0.16px] data-disabled:opacity-45", className)}>
      <div className="flex items-center gap-3">
        <CellText label={label} description={description} icon={icon} labelId={`${id}-l`} />
        <span
          aria-hidden="true"
          data-slot="cell-color-preview"
          className="ml-auto size-6 shrink-0 rounded-none border border-(--ce-rule-strong)"
          style={{ backgroundColor: value }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <RadioGroupPrimitive
          aria-labelledby={`${id}-l`}
          value={colors.map((c) => normalise(c)).includes(value) ? value : null}
          onValueChange={(next) => commit(next as string)}
          disabled={disabled}
          className="flex flex-wrap items-center gap-2"
        >
          {colors.map((c) => {
            const hex = normalise(c) ?? c
            return (
              <RadioPrimitive.Root
                key={hex}
                value={hex}
                aria-label={hex}
                data-slot="cell-color-swatch"
                className="ce-focus relative size-6 cursor-pointer rounded-none border border-(--ce-rule-strong) outline-none data-checked:outline-2 data-checked:outline-offset-2 data-checked:outline-(--ce-brand) data-disabled:cursor-not-allowed"
                style={{ backgroundColor: hex }}
              />
            )
          })}
        </RadioGroupPrimitive>
        {showInput ? (
          <label
            data-slot="cell-color-input"
            data-invalid={invalid || undefined}
            className="ce-field ce-meta ce-num ml-auto flex h-(--ce-ctl-sm) w-[112px] items-center gap-1 px-3 text-(--ce-ink-helper)"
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
