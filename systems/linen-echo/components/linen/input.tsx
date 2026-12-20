"use client"

/**
 * Input · Linen Echo
 * Crisp 40px 12px-radius hairline-bordered field on pure white canvas, 16px studio script
 * textarea, and a 52px 26px-radius floating capsule LayeredSearch bar with inline segment tabs.
 */

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { SearchIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  clearable = false,
  onClear,
  value,
  defaultValue,
  onChange,
  ...props
}: React.ComponentProps<"input"> & {
  clearable?: boolean
  onClear?: () => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(
    defaultValue != null ? String(defaultValue) : ""
  )
  const controlled = value !== undefined
  const text = controlled ? String(value) : uncontrolled
  const showClear = clearable && text.length > 0 && !props.disabled

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!controlled) setUncontrolled(e.target.value)
    onChange?.(e)
  }

  function clear() {
    if (!controlled) setUncontrolled("")
    onClear?.()
  }

  const field = (
    <InputPrimitive
      type={type}
      data-slot="input"
      value={controlled ? value : undefined}
      defaultValue={controlled ? undefined : defaultValue}
      onChange={handleChange}
      className={cn(
        "le-focus flex h-[40px] w-full min-w-0 rounded-[12px] border border-(--le-edge) bg-card px-[12px] font-le-sans text-[14px] leading-[20px] text-foreground transition-[border-color,background-color,box-shadow] duration-[75ms] ease-(--le-ease) placeholder:text-(--le-faint) hover:border-(--le-edge-strong) disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-(--le-bad)",
        showClear && "pr-[36px]",
        className
      )}
      {...props}
    />
  )

  if (!clearable) return field

  return (
    <div data-slot="input-clearable" className="relative flex w-full items-center">
      {field}
      {showClear && (
        <button
          type="button"
          onClick={clear}
          aria-label="Clear input"
          className="le-press absolute right-[8px] inline-flex size-[24px] cursor-pointer items-center justify-center rounded-[6px] text-(--le-muted) hover:bg-(--le-wash) hover:text-foreground"
        >
          <XIcon className="size-[13px]" />
        </button>
      )}
    </div>
  )
}

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "le-focus flex min-h-[120px] w-full resize-y rounded-[16px] border border-(--le-edge) bg-card px-[14px] py-[12px] font-le-sans text-[14px] leading-[22px] text-foreground transition-[border-color,box-shadow] duration-[75ms] ease-(--le-ease) placeholder:text-(--le-faint) hover:border-(--le-edge-strong) disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-(--le-bad)",
        className
      )}
      {...props}
    />
  )
}

function InputGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "le-focus flex h-[40px] w-full items-center gap-[8px] rounded-[12px] border border-(--le-edge) bg-card px-[12px] transition-[border-color,box-shadow] duration-[75ms] ease-(--le-ease) hover:border-(--le-edge-strong) [&_[data-slot=input]]:h-full [&_[data-slot=input]]:border-0 [&_[data-slot=input]]:bg-transparent [&_[data-slot=input]]:px-0 [&_[data-slot=input]]:shadow-none",
        className
      )}
      {...props}
    />
  )
}

function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-[6px] font-le-sans text-[13px] leading-[18px] font-medium text-foreground select-none peer-disabled:opacity-45",
        className
      )}
      {...props}
    />
  )
}

function FieldHelp({
  className,
  error = false,
  ...props
}: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-help"
      data-error={error || undefined}
      className={cn(
        "font-le-sans text-[12px] leading-[16px] tracking-[0.03px]",
        error ? "text-(--le-bad)" : "text-(--le-muted)",
        className
      )}
      {...props}
    />
  )
}

type LayeredSearchItem = {
  id: string
  label: string
  layer: string
  hint?: string
}

function LayeredSearch({
  className,
  placeholder = "Search galleries, artworks, or narration takes...",
  layers = ["All", "Galleries", "Scripts", "Narrators"],
  items = [],
  onSelectItem,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  placeholder?: string
  layers?: string[]
  items?: LayeredSearchItem[]
  onSelectItem?: (item: LayeredSearchItem) => void
}) {
  const [query, setQuery] = React.useState("")
  const [activeLayer, setActiveLayer] = React.useState(layers[0] ?? "All")
  const [open, setOpen] = React.useState(false)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const layerHit = activeLayer === "All" || item.layer === activeLayer
      const textHit =
        !q ||
        item.label.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
      return layerHit && textHit
    })
  }, [items, activeLayer, query])

  return (
    <div data-slot="layered-search" className={cn("relative flex w-full flex-col gap-[8px]", className)} {...props}>
      <div className="le-capsule flex items-center gap-[10px] py-[6px] pr-[8px] pl-[16px]">
        <SearchIcon className="size-[16px] shrink-0 text-(--le-muted)" />
        <input
          value={query}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 160)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          placeholder={placeholder}
          className="w-full min-w-0 bg-transparent font-le-sans text-[14px] leading-[20px] text-foreground placeholder:text-(--le-faint) focus:outline-none"
        />
        <div className="le-seg-track hidden shrink-0 sm:inline-flex">
          {layers.map((layer) => (
            <button
              key={layer}
              type="button"
              data-active={activeLayer === layer || undefined}
              onClick={() => setActiveLayer(layer)}
              className="le-seg-pill cursor-pointer"
            >
              {layer}
            </button>
          ))}
        </div>
      </div>
      {open && filtered.length > 0 && (
        <div className="le-float-6 absolute top-full right-0 left-0 z-30 mt-[6px] flex flex-col gap-[2px] p-[6px]">
          {filtered.slice(0, 6).map((item) => (
            <button
              key={item.id}
              type="button"
              onMouseDown={() => onSelectItem?.(item)}
              className="flex h-[40px] w-full cursor-pointer items-center justify-between rounded-[10px] px-[10px] text-left font-le-sans text-[14px] transition-colors duration-[75ms] hover:bg-(--le-wash)"
            >
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-[12px] tracking-[0.03px] text-(--le-muted)">
                {item.hint ?? item.layer}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export {
  Input,
  Textarea,
  InputGroup,
  Label,
  FieldHelp,
  LayeredSearch,
  type LayeredSearchItem,
}
