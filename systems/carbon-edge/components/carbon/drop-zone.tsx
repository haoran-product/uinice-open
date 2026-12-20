"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Carbon Edge
 * Measured IBM Carbon v11 File Uploader Drop Container: 96px minimum height, 0px sharp corners, 1px dashed Gray 50 border (--ce-field-line), 16px internal padding; drag/focus locks to a 2px solid IBM Blue frame (--ce-brand), and rejection shows a 2px Carbon Red frame.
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
  title = "Drag and drop files here or click to upload",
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
          ? `${first.file.name} exceeds ${formatBytes(maxSize)}`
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

  const defaultHint = maxSize != null ? `Max file size ${formatBytes(maxSize)}` : null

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
        "ce-focus ce-motion grid min-h-[96px] w-full cursor-pointer content-center justify-items-start gap-2 rounded-none border border-dashed border-(--ce-field-line) bg-(--ce-layer-01) p-4 text-left text-[14px] leading-[18px] tracking-[0.16px] text-(--ce-brand-text) outline-none hover:bg-(--ce-layer-hover) data-disabled:cursor-not-allowed data-disabled:opacity-40 data-dragging:border-2 data-dragging:border-solid data-dragging:border-(--ce-brand) data-dragging:bg-(--ce-brand-tint) data-invalid:border-2 data-invalid:border-solid data-invalid:border-(--ce-danger) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <span data-slot="drop-zone-icon" className="text-(--ce-brand)">
          {icon ?? <ArrowDownToLineIcon />}
        </span>
        <span data-slot="drop-zone-title" className="font-normal text-(--ce-brand-text)">
          {title}
        </span>
      </div>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("ce-label text-(--ce-ink-helper)", error && "text-destructive")}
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
