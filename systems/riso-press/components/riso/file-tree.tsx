"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Riso Press
 * Plate & separation index tree: 30px ruled mono rows, 1px 40% ink indent rules,
 * and solid reversed ink active rows with bold type, sunflower-yellow icon, and a drum-1 bottom rule. Supports full roving arrow navigation.
 * <FileTree defaultValue="plates/carmine.pdf"><FileTreeFolder name="plates" defaultOpen><FileTreeFile name="carmine.pdf" /></FileTreeFolder></FileTree>
 */

type TreeContextValue = {
  selected: string | undefined
  choose: (value: string) => void
  focused: string | undefined
}

const TreeContext = React.createContext<TreeContextValue | null>(null)
const BranchContext = React.createContext<{ path: string; depth: number }>({ path: "", depth: 0 })

function useTree() {
  const ctx = React.useContext(TreeContext)
  if (!ctx) throw new Error("FileTreeFolder / FileTreeFile must sit inside <FileTree>")
  return ctx
}

const TREE_ITEM = '[role="treeitem"]'

function rowEl(item: Element) {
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
  const [focused, setFocused] = React.useState<string | undefined>(undefined)
  const listRef = React.useRef<HTMLUListElement>(null)

  const choose = React.useCallback(
    (next: string) => {
      if (value === undefined) setInner(next)
      onValueChange?.(next)
    },
    [value, onValueChange]
  )

  React.useLayoutEffect(() => {
    const root = listRef.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>(TREE_ITEM))
    const exists = (v?: string) => v !== undefined && items.some((el) => el.dataset.value === v)
    if (exists(focused)) return
    const fallback = exists(selected) ? selected : items[0]?.dataset.value
    if (fallback !== focused) setFocused(fallback)
  }, [children, selected, focused])

  function handleKey(e: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(e)
    if (e.defaultPrevented) return
    const root = listRef.current
    const activeNode = (e.target as HTMLElement).closest<HTMLElement>(TREE_ITEM)
    if (!root || !activeNode) return
    const items = Array.from(root.querySelectorAll<HTMLElement>(TREE_ITEM))
    const idx = items.indexOf(activeNode)
    const isDir = activeNode.hasAttribute("aria-expanded")
    const isOpen = activeNode.getAttribute("aria-expanded") === "true"
    let dest: HTMLElement | undefined

    switch (e.key) {
      case "ArrowDown":
        dest = items[idx + 1]
        break
      case "ArrowUp":
        dest = items[idx - 1]
        break
      case "Home":
        dest = items[0]
        break
      case "End":
        dest = items[items.length - 1]
        break
      case "ArrowRight":
        if (isDir && !isOpen) rowEl(activeNode)?.click()
        else if (isDir) dest = activeNode.querySelector<HTMLElement>(`:scope > [role="group"] > ${TREE_ITEM}`) ?? undefined
        break
      case "ArrowLeft":
        if (isDir && isOpen) rowEl(activeNode)?.click()
        else dest = activeNode.parentElement?.closest<HTMLElement>(TREE_ITEM) ?? undefined
        break
      case "Enter":
      case " ":
        rowEl(activeNode)?.click()
        break
      default:
        return
    }
    e.preventDefault()
    dest?.focus()
  }

  return (
    <TreeContext.Provider value={{ selected, choose, focused }}>
      <ul
        ref={listRef}
        role="tree"
        data-slot="file-tree"
        className={cn("grid w-full border-t-[3px] border-(--dr-rule) pt-[6px] font-dr-mono text-[11px] leading-[1.4]", className)}
        onKeyDown={handleKey}
        onFocus={(e) => {
          onFocus?.(e)
          const item = (e.target as HTMLElement).closest<HTMLElement>(TREE_ITEM)
          if (item?.dataset.value) setFocused(item.dataset.value)
        }}
        {...props}
      >
        {children}
      </ul>
    </TreeContext.Provider>
  )
}

const rowStyle =
  "flex h-(--dr-ctl-h-sm) min-w-0 cursor-pointer items-center gap-[8px] rounded-none border-b border-foreground/20 pr-[10px] text-foreground select-none hover:bg-surface-2 motion-safe:transition-colors [&_svg]:size-[13px] [&_svg]:shrink-0 [&_svg]:text-(--dr-ink-blue)"

const focusStyle =
  "outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-2 [&:focus-visible>[data-slot=file-tree-row]]:outline-(--dr-ink-blue)"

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
  const { focused } = useTree()
  const parent = React.useContext(BranchContext)
  const id = value ?? (parent.path ? `${parent.path}/${name}` : name)
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen

  const toggle = () => {
    if (openProp === undefined) setInnerOpen(!open)
    onOpenChange?.(!open)
  }

  return (
    <li
      role="treeitem"
      aria-expanded={open}
      aria-selected={false}
      data-value={id}
      data-slot="file-tree-folder"
      tabIndex={focused === id ? 0 : -1}
      className={cn(focusStyle, className)}
      {...props}
    >
      <div data-slot="file-tree-row" className={rowStyle} style={{ paddingLeft: 10 + parent.depth * 14 }} onClick={toggle}>
        {icon ?? (open ? <FolderOpen /> : <Folder />)}
        <span className="truncate font-bold tracking-[0.06em] uppercase">{name}</span>
      </div>
      {open && (
        <BranchContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul role="group" className="ml-[14px] grid border-l border-foreground/40">
            {children}
          </ul>
        </BranchContext.Provider>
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
  const { selected, choose, focused } = useTree()
  const parent = React.useContext(BranchContext)
  const id = value ?? (parent.path ? `${parent.path}/${name}` : name)
  const isPicked = active ?? selected === id

  return (
    <li
      role="treeitem"
      aria-selected={isPicked}
      data-value={id}
      data-slot="file-tree-file"
      tabIndex={focused === id ? 0 : -1}
      className={cn(focusStyle, className)}
      {...props}
    >
      <div
        data-slot="file-tree-row"
        data-active={isPicked || undefined}
        className={cn(
          rowStyle,
          "data-active:border-b-primary data-active:bg-foreground data-active:font-bold data-active:text-background data-active:[&_svg]:text-(--dr-ink-yellow)"
        )}
        style={{ paddingLeft: 10 + parent.depth * 14 }}
        onClick={() => choose(id)}
      >
        {icon ?? <FileIcon />}
        <span className="truncate">{name}</span>
      </div>
    </li>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
