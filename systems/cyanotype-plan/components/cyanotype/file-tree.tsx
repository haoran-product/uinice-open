"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Cyanotype Plan
 * Blueprint specification index tree: 34px 0.5px-ruled IBM Plex Mono rows under a 1.5px top rule,
 *  bold folder entries, and full-perimeter .hb-selected cyan highlight on the active file
 * (never a left vertical bar). Supports full ARIA tree roving keyboard navigation.
 *   <FileTree defaultValue="app/page.tsx"><FileTreeFolder name="app" defaultOpen><FileTreeFile name="page.tsx" /></FileTreeFolder></FileTree>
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
  if (!ctx) throw new Error("FileTreeFolder / FileTreeFile must be used inside <FileTree>")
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
        className={cn("hb-board grid w-full gap-[2px] border-t-2 border-t-primary p-(--hb-gap-item) font-hb-mono text-[12px] leading-[1.4]", className)}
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
  "hb-press flex h-[34px] min-w-0 cursor-pointer items-center gap-(--hb-gap-item) rounded-(--hb-r-ctl) border border-transparent border-b-(--hb-hair)/60 pe-(--hb-pad-btn) text-foreground transition-[background-color,border-color,color] duration-(--hb-quick) ease-(--hb-ease) select-none hover:border-(--hb-hair) hover:bg-(--hb-well)/75 motion-reduce:transition-none [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg]:text-(--hb-ink-dim)"

const focusStyle =
  "outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-[1.5px] [&:focus-visible>[data-slot=file-tree-row]]:outline-primary"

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
      <div data-slot="file-tree-row" className={rowStyle} style={{ paddingInlineStart: 10 + parent.depth * 18 }} onClick={toggle}>
        {icon ?? (open ? <FolderOpen className="text-primary!" /> : <Folder />)}
        <span className="truncate text-[11px] font-semibold ">{name}</span>
      </div>
      {open && (
        <BranchContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul role="group" className="mt-[2px] grid gap-[2px]">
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
          "data-active:border-primary data-active:bg-(--hb-select) data-active:font-semibold data-active:text-(--hb-select-ink) data-active:[&_svg]:text-(--hb-brand)"
        )}
        style={{ paddingInlineStart: 10 + parent.depth * 18 }}
        onClick={() => choose(id)}
      >
        {icon ?? <FileIcon />}
        <span className="truncate">{name}</span>
      </div>
    </li>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
