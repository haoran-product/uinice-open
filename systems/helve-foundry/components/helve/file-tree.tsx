"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Helve Foundry
 * 34px hairline-divided IBM Plex Mono specimen tree framed inside an .ha-specimen ledger with bracketed [+] / [-]
 * folder markers. Selected files invert to solid carbon ink with cadmium yellow icons — zero left vertical bar.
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
  if (!ctx) throw new Error("Place FileTreeFolder / FileTreeFile inside <FileTree>.")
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
        className={cn(
          "ha-callout-plate grid w-full overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card font-ha-mono text-[12px] leading-[34px] shadow-none",
          className
        )}
        onKeyDown={handleKeyDown}
        onFocus={(e) => {
          onFocus?.(e)
          const item = (e.target as HTMLElement).closest<HTMLElement>(ITEM)
          if (item?.dataset.value) setTabStop(item.dataset.value)
        }}
        {...props}
      >
        <li
          role="presentation"
          aria-hidden="true"
          className="ha-window-bar h-[32px] justify-between ha-strip px-[12px]"
        >
          <span className="ha-index text-[10px] text-(--ha-dim)">TREE</span>
        </li>
        {children}
      </ul>
    </FileTreeContext.Provider>
  )
}

const rowClass =
  "flex min-w-0 cursor-pointer items-center gap-[8px] rounded-(--ha-ctl-r) border-b border-(--ha-hair)/60 pr-[12px] text-foreground select-none hover:bg-(--ha-tray) motion-safe:transition-colors duration-(--ha-quick) ease-ha [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg]:text-(--ha-dim)"

const itemClass =
  "outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-2 [&:focus-visible>[data-slot=file-tree-row]]:-outline-offset-2 [&:focus-visible>[data-slot=file-tree-row]]:outline-primary"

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
      <div data-slot="file-tree-row" className={rowClass} style={{ paddingLeft: 12 + parent.depth * 18 }} onClick={toggle}>
        <span aria-hidden className="w-[20px] shrink-0 text-[10px] text-(--ha-dim)">
          {open ? "[-]" : "[+]"}
        </span>
        {icon ?? (open ? <FolderOpen /> : <Folder />)}
        <span className="truncate font-medium">{name}</span>
      </div>
      {open && (
        <PathContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul role="group" className="grid">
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
          "data-active:border-b-foreground data-active:bg-foreground data-active:font-semibold data-active:text-background data-active:hover:bg-foreground data-active:[&_svg]:text-primary"
        )}
        style={{ paddingLeft: 12 + parent.depth * 18 }}
        onClick={() => select(id)}
      >
        {icon ?? <FileIcon />}
        <span className="truncate">{name}</span>
      </div>
    </li>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
