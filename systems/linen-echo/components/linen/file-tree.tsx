"use client"

/**
 * FileTree · Linen Echo
 * Clean nested archive directory tree using 30px 8px-radius rows, 4.3% black wash active
 * highlight, and crisp indentation spacing with zero vertical left guide bars.
 */

import * as React from "react"
import { ChevronRightIcon, FileTextIcon, FolderIcon, FolderOpenIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type TreeCtxValue = {
  selected?: string
  onSelect?: (value: string) => void
}

const TreeCtx = React.createContext<TreeCtxValue>({})

function FileTree({
  className,
  value: controlled,
  defaultValue,
  onValueChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const selected = controlled ?? internal
  const onSelect = React.useCallback(
    (next: string) => {
      if (controlled === undefined) setInternal(next)
      onValueChange?.(next)
    },
    [controlled, onValueChange]
  )

  return (
    <TreeCtx.Provider value={{ selected, onSelect }}>
      <div
        data-slot="file-tree"
        role="tree"
        className={cn("flex flex-col gap-[2px] font-le-sans text-[13px] leading-[20px]", className)}
        {...props}
      >
        {children}
      </div>
    </TreeCtx.Provider>
  )
}

function FileTreeFolder({
  className,
  name,
  value,
  icon,
  open: controlled,
  defaultOpen = true,
  onOpenChange,
  children,
}: {
  className?: string
  name: React.ReactNode
  value?: string
  icon?: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}) {
  const [internal, setInternal] = React.useState(defaultOpen)
  const open = controlled ?? internal

  function toggle() {
    const next = !open
    if (controlled === undefined) setInternal(next)
    onOpenChange?.(next)
  }

  return (
    <div
      data-slot="file-tree-folder"
      data-value={value}
      role="treeitem"
      aria-expanded={open}
      className={cn("flex flex-col", className)}
    >
      <button
        type="button"
        onClick={toggle}
        className="le-tree-row le-focus gap-[6px] px-[8px] text-foreground"
      >
        <ChevronRightIcon
          className={cn(
            "size-[13px] shrink-0 text-(--le-faint) transition-transform duration-[100ms]",
            open && "rotate-90"
          )}
        />
        <span className="shrink-0 text-(--le-muted)">
          {icon ?? (open ? <FolderOpenIcon className="size-[15px]" /> : <FolderIcon className="size-[15px]" />)}
        </span>
        <span className="truncate">{name}</span>
      </button>
      {open && children && (
        <div className="flex flex-col gap-[2px] pl-[18px]">{children}</div>
      )}
    </div>
  )
}

function FileTreeFile({
  className,
  name,
  value,
  icon,
  active: activeProp,
  onClick,
}: {
  className?: string
  name: React.ReactNode
  value?: string
  icon?: React.ReactNode
  active?: boolean
  onClick?: () => void
}) {
  const { selected, onSelect } = React.useContext(TreeCtx)
  const key = value ?? (typeof name === "string" ? name : "")
  const active = activeProp ?? (selected !== undefined && selected === key)

  return (
    <button
      type="button"
      role="treeitem"
      aria-selected={active}
      data-slot="file-tree-file"
      data-active={active || undefined}
      onClick={() => {
        onSelect?.(key)
        onClick?.()
      }}
      className={cn("le-tree-row le-focus gap-[8px] px-[10px]", className)}
    >
      <span className="shrink-0 text-(--le-faint)">
        {icon ?? <FileTextIcon className="size-[14px]" />}
      </span>
      <span className="truncate">{name}</span>
    </button>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
