"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Cerulean Air
 * Calm 20px-rounded tree container with 36px 14px-rounded rows, 12px DM Mono paths, subtle vertical sky branch hairlines,
 * and 1.35px icons; the active file washes into --ca-tint with a 6px cerulean dot marker.
 */

type FileTreeContextValue = {
  selected: string | undefined
  select: (value: string) => void
  tabStop: string | undefined
}

const FileTreeContext = React.createContext<FileTreeContextValue | null>(null)
const PathContext = React.createContext<{ path: string; depth: number }>({ path: "", depth: 0 })

function useFileTree() {
  const ctx = React.useContext(FileTreeContext)
  if (!ctx) throw new Error("FileTreeFolder / FileTreeFile must be used inside <FileTree>")
  return ctx
}

const ITEM = '[role="treeitem"]'

function rowOf(item: Element) {
  return item.querySelector<HTMLElement>(':scope > [data-slot="file-tree-row"]')
}

function FileTree({
  className,
  value,
  defaultValue,
  onValueChange,
  children,
  onKeyDown,
  onFocus,
  ...props
}: Omit<React.ComponentProps<"ul">, "defaultValue" | "onChange"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const selected = value ?? inner
  const [tabStop, setTabStop] = React.useState<string | undefined>(undefined)
  const ref = React.useRef<HTMLUListElement>(null)

  const select = React.useCallback(
    (next: string) => {
      if (value === undefined) setInner(next)
      onValueChange?.(next)
    },
    [value, onValueChange]
  )

  React.useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>(ITEM))
    const has = (v?: string) => v !== undefined && items.some((el) => el.dataset.value === v)
    if (has(tabStop)) return
    const fallback = has(selected) ? selected : items[0]?.dataset.value
    if (fallback !== tabStop) setTabStop(fallback)
  }, [children, selected, tabStop])

  function handleKeyDown(e: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(e)
    if (e.defaultPrevented) return
    const root = ref.current
    const current = (e.target as HTMLElement).closest<HTMLElement>(ITEM)
    if (!root || !current) return
    const items = Array.from(root.querySelectorAll<HTMLElement>(ITEM))
    const index = items.indexOf(current)
    const isFolder = current.hasAttribute("aria-expanded")
    const expanded = current.getAttribute("aria-expanded") === "true"
    let target: HTMLElement | undefined

    switch (e.key) {
      case "ArrowDown":
        target = items[index + 1]
        break
      case "ArrowUp":
        target = items[index - 1]
        break
      case "Home":
        target = items[0]
        break
      case "End":
        target = items[items.length - 1]
        break
      case "ArrowRight":
        if (isFolder && !expanded) rowOf(current)?.click()
        else if (isFolder) target = current.querySelector<HTMLElement>(`:scope > [role="group"] > ${ITEM}`) ?? undefined
        break
      case "ArrowLeft":
        if (isFolder && expanded) rowOf(current)?.click()
        else target = current.parentElement?.closest<HTMLElement>(ITEM) ?? undefined
        break
      case "Enter":
      case " ":
        rowOf(current)?.click()
        break
      default:
        return
    }
    e.preventDefault()
    target?.focus()
  }

  return (
    <FileTreeContext.Provider value={{ selected, select, tabStop }}>
      <ul
        ref={ref}
        role="tree"
        data-slot="file-tree"
        className={cn("grid w-full gap-[4px] rounded-[20px] bg-card p-[8px] font-ca-mono text-[12px] leading-[1.4]", className)}
        onKeyDown={handleKeyDown}
        onFocus={(e) => {
          onFocus?.(e)
          const item = (e.target as HTMLElement).closest<HTMLElement>(ITEM)
          if (item?.dataset.value) setTabStop(item.dataset.value)
        }}
        {...props}
      >
        {children}
      </ul>
    </FileTreeContext.Provider>
  )
}

const rowClass =
  "flex h-[36px] min-w-0 cursor-pointer items-center gap-[9px] rounded-[14px] pr-[12px] text-foreground transition-colors duration-150 ease-ca select-none hover:bg-(--ca-sunken) [&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg]:text-muted-foreground"

const itemClass =
  "outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-[1.5px] [&:focus-visible>[data-slot=file-tree-row]]:outline-offset-[2px] [&:focus-visible>[data-slot=file-tree-row]]:outline-ring"

function FileTreeFolder({
  className,
  name,
  value,
  icon,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  name: string
  value?: string
  icon?: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const { tabStop } = useFileTree()
  const parent = React.useContext(PathContext)
  const id = value ?? (parent.path ? `${parent.path}/${name}` : name)
  const [inner, setInner] = React.useState(defaultOpen)
  const open = openProp ?? inner

  const toggle = () => {
    if (openProp === undefined) setInner(!open)
    onOpenChange?.(!open)
  }

  return (
    <li
      role="treeitem"
      aria-expanded={open}
      aria-selected={false}
      data-value={id}
      data-slot="file-tree-folder"
      tabIndex={tabStop === id ? 0 : -1}
      className={cn(itemClass, className)}
      {...props}
    >
      <div data-slot="file-tree-row" className={rowClass} style={{ paddingLeft: 12 + parent.depth * 14 }} onClick={toggle}>
        {icon ?? (open ? <FolderOpen /> : <Folder />)}
        <span className="truncate">{name}</span>
      </div>
      {open && (
        <PathContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul role="group" className="mt-[2px] ml-[16px] grid gap-[2px] border-l border-border/75 pl-[6px]">
            {children}
          </ul>
        </PathContext.Provider>
      )}
    </li>
  )
}

function FileTreeFile({
  className,
  name,
  value,
  icon,
  active,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  name: string
  value?: string
  icon?: React.ReactNode
  active?: boolean
}) {
  const { selected, select, tabStop } = useFileTree()
  const parent = React.useContext(PathContext)
  const id = value ?? (parent.path ? `${parent.path}/${name}` : name)
  const isSelected = active ?? selected === id

  return (
    <li
      role="treeitem"
      aria-selected={isSelected}
      data-value={id}
      data-slot="file-tree-file"
      tabIndex={tabStop === id ? 0 : -1}
      className={cn(itemClass, className)}
      {...props}
    >
      <div
        data-slot="file-tree-row"
        data-active={isSelected || undefined}
        className={cn(
          rowClass,
          "data-active:bg-(--ca-tint) data-active:text-(--ca-tint-ink) data-active:[&_svg]:text-(--ca-tint-ink)"
        )}
        style={{ paddingLeft: 12 + parent.depth * 14 }}
        onClick={() => select(id)}
      >
        {icon ?? <FileIcon />}
        <span className="min-w-0 flex-1 truncate">{name}</span>
        {isSelected && <span aria-hidden className="size-[6px] shrink-0 rounded-full bg-(--ca-cerulean)" />}
      </div>
    </li>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
