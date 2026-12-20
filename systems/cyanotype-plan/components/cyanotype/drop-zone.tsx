"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Cyanotype Plan
 * Blueprint dashed intake schematic (.hb-zone + 28px .hb-grid coordinate backdrop, 5px radius, 28px padding
 * matching .fig Image placeholder) with a 36px circular .hb-indicator icon disc and .hb-key-chip spec badge.
 * Dragging locks a solid primary perimeter and .hb-selected cyan wash.
 *   <DropZone accept="image/png,application/pdf" maxSize={10 * 1024 * 1024} onFiles={(files) => upload(files)} />
 */

type DropZoneRejection = { file: File; reason: "type" | "size" }

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${+(bytes / 1024 / 1024).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule)
      if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1))
      return type === rule
    })
}

function DropZone({
  className,
  onFiles,
  onReject,
  accept,
  maxSize,
  multiple = true,
  disabled = false,
  icon,
  title = "Drop files or browse",
  hint,
  name,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "onDrop"> & {
  onFiles?: (files: File[]) => void
  onReject?: (rejections: DropZoneRejection[]) => void
  accept?: string
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  title?: React.ReactNode
  hint?: React.ReactNode
  name?: string
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const depth = React.useRef(0)
  const [dragging, setDragging] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const hintId = React.useId()

  const handleFiles = (list: FileList | null) => {
    if (!list || disabled) return
    const files = Array.from(list).slice(0, multiple ? undefined : 1)
    const accepted: File[] = []
    const rejected: DropZoneRejection[] = []
    for (const file of files) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" })
      else if (maxSize != null && file.size > maxSize) rejected.push({ file, reason: "size" })
      else accepted.push(file)
    }
    if (rejected.length) {
      const first = rejected[0]
      setError(
        first.reason === "size" && maxSize != null
          ? `${first.file.name} is over ${formatBytes(maxSize)}`
          : `${first.file.name} is not an accepted file type`
      )
      onReject?.(rejected)
    } else {
      setError(null)
    }
    if (accepted.length) onFiles?.(accepted)
  }

  const open = () => {
    if (!disabled) inputRef.current?.click()
  }

  const defaultHint = maxSize != null ? `MAX ${formatBytes(maxSize)}` : null
  const specText = error ?? hint ?? defaultHint

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-describedby={hintId}
      data-slot="drop-zone"
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      data-invalid={error ? true : undefined}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          open()
        }
      }}
      onDragEnter={(event) => {
        event.preventDefault()
        if (disabled) return
        depth.current += 1
        setDragging(true)
      }}
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = disabled ? "none" : "copy"
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        depth.current = 0
        setDragging(false)
        handleFiles(event.dataTransfer.files)
      }}
      className={cn(
        "hb-zone hb-grid grid w-full cursor-pointer justify-items-center gap-(--hb-gap-item) p-(--hb-pad-zone) py-[28px] text-center font-hb-sans text-[12px] text-muted-foreground transition-[border-color,background-color] duration-(--hb-quick) ease-(--hb-ease) outline-none hover:border-primary hover:bg-(--hb-well)/65 focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 data-dragging:border-solid data-dragging:border-primary data-dragging:bg-(--hb-select) data-invalid:border-destructive motion-reduce:transition-none [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
        className
      )}
      {...props}
    >
      <span
        data-slot="drop-zone-icon"
        className="hb-indicator hb-tool size-(--hb-h-ind) rounded-full text-(--hb-brand-text) "
      >
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="hb-display text-[16px] leading-[22px] text-foreground">
        {title}
      </span>
      {specText && (
        <span
          id={hintId}
          data-slot="drop-zone-hint"
          aria-live="polite"
          className={cn(
            "hb-pill border",
            error
              ? "border-destructive/45 bg-(--hb-danger-bg) text-(--hb-danger-ink)"
              : "border-(--hb-rule) bg-card text-(--hb-ink-dim)"
          )}
        >
          {specText}
        </span>
      )}
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden
        className="sr-only"
        onClick={(event) => event.stopPropagation()}
        onChange={(event) => {
          handleFiles(event.currentTarget.files)
          if (!name) event.currentTarget.value = ""
        }}
      />
    </div>
  )
}

export { DropZone, type DropZoneRejection }
