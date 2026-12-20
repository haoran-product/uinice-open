"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Helve Foundry
 * Hairline-ruled .ha-ruler upload bay framed by a dashed carbon ink border and 2px solid carbon crown rule,
 * hairline header header bar, 39px circular .ha-orb upload badge, Archivo bold prompt, and bracketed constraints.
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
        "ha-ruler ha-focus grid w-full cursor-pointer justify-items-center gap-[12px] rounded-(--ha-ctl-r) border border-dashed border-(--ha-ink-line) border-t border-t-solid border-t-foreground bg-(--ha-tray)/80 px-[24px] pt-[16px] pb-[28px] text-center text-muted-foreground transition-colors duration-(--ha-quick) ease-ha outline-none hover:border-foreground hover:bg-(--ha-tray) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-disabled:cursor-not-allowed data-disabled:opacity-40 data-dragging:border-solid data-dragging:border-foreground data-dragging:bg-(--ha-wash) data-invalid:border-destructive motion-reduce:transition-none [&_svg]:size-[18px] [&_svg]:stroke-[1.5]",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-center justify-between ha-hair-b pb-[10px]">
        <span className="ha-meta font-ha-mono text-[10px] text-(--ha-dim)">
          {multiple ? "MULTI · SPECIMEN BAY" : "SINGLE · SPECIMEN BAY"}
        </span>
      </div>
      <span data-slot="drop-zone-icon" className="ha-orb mt-[4px] border-(--ha-ink-line) bg-card text-foreground">
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="ha-display font-ha-display text-[17px] leading-[1.2] font-bold tracking-[-0.025em] text-foreground">
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("ha-index font-ha-mono text-[11px]", error ? "text-destructive" : "text-(--ha-dim)")}
      >
        {error ?? hint ?? defaultHint ?? "READY"}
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
