"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Sage Botanica
 * Leaf-cut dashed upload field (`rounded-[14px] rounded-bl-[28px]`, `1.5px` dashed `--sb-stem`) with a 45×45 (`rounded-[15px]`)
 * botanical squircle icon tile, 14px medium title, and 12px mist hint. Turns sage-leaf wash while dragging and warm clay on error.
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
  /** Called with the files that passed `accept` and `maxSize`. */
  onFiles?: (files: File[]) => void
  /** Called with the files that were turned away and why. */
  onReject?: (rejections: DropZoneRejection[]) => void
  /** Same syntax as <input accept>: ".pdf", "image/*", "application/pdf". */
  accept?: string
  /** Max size per file, in bytes. */
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  title?: React.ReactNode
  /** Second line. Defaults to the max size when set. */
  hint?: React.ReactNode
  /** Name for the hidden file input, if the zone sits inside a <form>. */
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

  const defaultHint = maxSize != null ? `Up to ${formatBytes(maxSize)}` : null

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
        "group/drop-zone grid w-full cursor-pointer justify-items-center gap-[8px] rounded-[14px] rounded-bl-[28px] border-[1.5px] border-dashed border-(--sb-stem) bg-card px-[19px] py-[22px] text-center shadow-none transition-[border-color,background-color] duration-[180ms] ease-(--sb-ease) outline-none hover:border-primary hover:bg-(--sb-dew) focus-visible:border-primary focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-45 data-dragging:border-primary data-dragging:bg-(--sb-leaf) data-invalid:border-destructive data-invalid:bg-(--sb-clay)/60 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span
        data-slot="drop-zone-icon"
        className="sb-squircle grid size-[45px] place-items-center rounded-[15px] bg-(--sb-leaf) text-(--sb-brand-text) transition-colors duration-[180ms] ease-(--sb-ease) group-data-dragging/drop-zone:bg-primary group-data-dragging/drop-zone:text-primary-foreground [&_svg:not([class*='size-'])]:size-[20px] [&_svg]:stroke-[1.5]"
      >
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="text-[14px] font-semibold leading-[1.3] text-foreground">
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("text-[12px] leading-[18px] text-(--sb-mist)", error && "font-medium text-destructive")}
      >
        {error ?? hint ?? defaultHint}
      </span>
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
