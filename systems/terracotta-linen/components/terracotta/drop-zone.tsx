"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Terracotta Linen
 * 10px-radius warm linen upload frame bounded by a 1px dashed 30%-ink hairline, 24px vertical breathing room,
 * 32px hairline icon badge (20px 1.5-stroke icon), and 14px/12px 1.4-leading copy. Dragging shifts to soft terracotta wash.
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
        "tl-focus tl-folio-well grid w-full cursor-pointer justify-items-center gap-(--tl-gap-sm) rounded-(--tl-r-card) border border-dashed border-(--tl-hair-mid) bg-(--tl-linen) px-[24px] py-[24px] text-center font-tl-sans text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3) transition-[border-color,background-color] duration-(--tl-quick) ease-(--tl-ease) outline-none hover:border-(--tl-wash-line) hover:bg-(--tl-parchment)/70 data-disabled:cursor-not-allowed data-disabled:opacity-45 data-dragging:border-primary data-dragging:bg-(--tl-wash) data-invalid:border-(--tl-danger-border) motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span
        data-slot="drop-zone-icon"
        className="tl-folio-chip grid size-[36px] place-items-center rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair) bg-card text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[20px]"
      >
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="tl-display text-(length:--tl-text-body) leading-(--tl-leading) font-medium text-foreground">
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("tl-editorial-caption text-(length:--tl-text-xs)", error && "text-(--tl-danger-ink)")}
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
