"use client"

import * as React from "react"
import { File as FileIcon, Folder, FolderOpen } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * File Tree · Helios HUD
 * Telemetry directory index inside a 1.5px bracketed frame (.hh-brackets, .hh-rail-top) with a 24px
 * `// DIRECTORY` path readout header, 1px hairline guide rails, 30px Azeret Mono rows, full ARIA tree
 * keyboard navigation, and full gold frame + amber wash (.hh-selected) on the active file.
 * Usage: <FileTree defaultValue="app/page.tsx"><FileTreeFolder name="app" defaultOpen><FileTreeFile name="page.tsx" /></FileTreeFolder></FileTree>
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
        className={cn(
          "hh-brackets hh-rail-top grid w-full gap-px rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail) pb-(--hh-gap-led) font-hh-mono text-hh-ctl",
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
          aria-hidden
          className="mb-(--hh-gap-led) flex h-(--hh-ctl-xs) items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase"
        >
          <span className="inline-flex shrink-0 items-center gap-(--hh-gap-led) text-muted-foreground">
            <span className="hh-dot" style={{ ["--hh-dot-c" as string]: "var(--hh-cyan)" }} />
            <span>// DIRECTORY</span>
          </span>
          <span className="truncate text-(--hh-brand-text)">{selected ?? "ROOT"}</span>
        </li>
        {children}
      </ul>
    </FileTreeContext.Provider>
  )
}

const rowClass =
  "flex min-h-[30px] min-w-0 cursor-pointer items-center gap-(--hh-gap-led) rounded-none pr-(--hh-pad-chip) font-hh-mono text-hh-ctl text-foreground select-none hover:bg-surface-2 hover:shadow-[inset_0_0_0_1px_var(--border)] motion-safe:transition-[background-color,box-shadow] duration-(--hh-quick) ease-hh [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"

const itemClass =
  "px-(--hh-gap-led) outline-none [&:focus-visible>[data-slot=file-tree-row]]:outline-(length:--hh-frame) [&:focus-visible>[data-slot=file-tree-row]]:outline-dashed [&:focus-visible>[data-slot=file-tree-row]]:outline-primary"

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
      <div
        data-slot="file-tree-row"
        className={cn(rowClass, "font-semibold tracking-[0.03em] text-foreground [&_svg]:text-(--hh-brand-text)")}
        style={{ paddingLeft: 10 + parent.depth * 16 }}
        onClick={toggle}
      >
        {icon ?? (open ? <FolderOpen /> : <Folder />)}
        <span className="truncate">{name}</span>
        <span aria-hidden className="ml-auto font-hh-mono text-hh-micro text-faint">
          {open ? "[-]" : "[+]"}
        </span>
      </div>
      {open && (
        <PathContext.Provider value={{ path: id, depth: parent.depth + 1 }}>
          <ul
            role="group"
            className="mt-px grid gap-px border-l-(length:--hh-hair) border-border"
            style={{ marginLeft: 16 + parent.depth * 16 }}
          >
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
        className={cn(rowClass, "data-active:hh-selected data-active:[&_svg]:text-brand")}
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
