"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Terracotta Linen
 * Manuscript & archive directory rail built on `.tl-folio-row` (32px height, 8px radius, JetBrains Mono file labels)
 * with warm terracotta wash + full 0.5px hairline `.tl-nav-active` on the selected manuscript.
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
        className={cn("tl-folio-tree tl-folio-well grid w-full gap-[2px] rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/55 p-[6px] font-tl-mono text-(length:--tl-text-sm) leading-(--tl-leading)", className)}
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

const folioRowCls =
  "tl-folio-row flex h-(--tl-h-md) min-w-0 cursor-pointer items-center gap-(--tl-gap-sm) rounded-(--tl-r-ctrl) pr-[8px] text-(--tl-ink-2) select-none transition-[background-color,color] duration-(--tl-quick) ease-(--tl-ease) hover:bg-(--tl-parchment) hover:text-foreground [&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg]:text-(--tl-ink-3)"

const treeItemCls =
  "tl-focus rounded-(--tl-r-ctrl) outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-2 [&:focus-visible>[data-slot=file-tree-row]]:outline-offset-2 [&:focus-visible>[data-slot=file-tree-row]]:outline-(--tl-focus)"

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
      className={cn(treeItemCls, className)}
      {...props}
    >
      <div data-slot="file-tree-row" className={folioRowCls} style={{ paddingLeft: 10 + parent.depth * 16 }} onClick={toggle}>
        {icon ?? (open ? <FolderOpen /> : <Folder />)}
        <span className="truncate font-medium text-foreground">{name}</span>
      </div>
      {open && (
        <PathContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul role="group" className="mt-[2px] grid gap-[2px]">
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
      className={cn(treeItemCls, className)}
      {...props}
    >
      <div
        data-slot="file-tree-row"
        data-active={isSelected || undefined}
        className={cn(folioRowCls, isSelected && "tl-nav-active")}
        style={{ paddingLeft: 10 + parent.depth * 16 }}
        onClick={() => select(id)}
      >
        {icon ?? <FileIcon />}
        <span className="truncate">{name}</span>
      </div>
    </li>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
