"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Helios HUD
 * Tactical payload intake bay: 4-corner dashed viewport frame (.hh-viewport-frame) over 24px coordinate grid (.hh-hud-grid),
 * 36px framed square icon chip, Chakra Petch uppercase intake heading, and mono // payload spec line.
 * Drag-active locks the perimeter to primary gold with a warm soft wash; rejected payloads turn crimson.
 * Usage: <DropZone accept=".csv,.json" maxSize={5_000_000} onFiles={ingest} />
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
  title = "INGEST PAYLOAD OR BROWSE",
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
          ? `${first.file.name} EXCEEDS ${formatBytes(maxSize)}`
          : `${first.file.name} REJECTED // INVALID FORMAT`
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

  const defaultHint = maxSize != null ? `MAX PAYLOAD // ${formatBytes(maxSize)}` : "DROP TELEMETRY ARCHIVE // CLICK TO SELECT"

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
        "hh-viewport-frame hh-hud-grid grid w-full cursor-pointer justify-items-center gap-(--hh-gap-chip) rounded-none p-(--hh-pad-panel) text-center font-hh-mono text-hh-ctl text-muted-foreground transition-colors duration-(--hh-quick) ease-hh outline-none hover:border-primary focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-disabled:cursor-not-allowed data-disabled:opacity-40 data-dragging:border-primary data-dragging:bg-soft data-invalid:border-destructive motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span data-slot="drop-zone-icon" className="hh-icon-chip size-(--hh-ctl-md)">
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span
        data-slot="drop-zone-title"
        className="font-hh-display text-hh-body font-bold tracking-[0.06em] uppercase text-foreground"
      >
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn(
          "font-hh-mono text-hh-meta tracking-[0.06em] uppercase before:mr-(--hh-gap-led) before:text-faint before:content-['//']",
          error && "text-destructive before:text-destructive before:content-['!!']"
        )}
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
