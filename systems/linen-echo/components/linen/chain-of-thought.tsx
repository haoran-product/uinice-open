"use client"

/**
 * ChainOfThought · Linen Echo
 * 14px optical-ring collapsible curatorial reasoning trace and Accordion list/card disclosure
 * using 10px chevron triggers and text/icon step markers with zero left accent bars.
 */

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { CheckIcon, ChevronDownIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type ChainOfThoughtStepStatus = "pending" | "active" | "done" | "error"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return (
    <Collapsible.Root
      data-slot="chain-of-thought"
      className={cn("le-ring-card overflow-hidden rounded-[14px] font-le-sans", className)}
      {...props}
    />
  )
}

function ChainOfThoughtHeader({
  className,
  streaming = false,
  children = "Curatorial reasoning",
  ...props
}: Collapsible.Trigger.Props & {
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "le-focus group/cot flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-[8px] px-[14px] py-[8px] text-left text-[13px] leading-[18px] font-medium text-foreground transition-colors duration-[75ms] hover:bg-(--le-wash)",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-[8px]">
        <SparklesIcon className="size-[14px] text-(--le-muted)" />
        <span className={cn(streaming && "le-shimmer-text")}>{children}</span>
      </span>
      <ChevronDownIcon className="size-[14px] text-(--le-muted) transition-transform duration-[150ms] group-data-panel-open/cot:rotate-180" />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className={cn(
        "flex flex-col gap-[8px] border-t border-(--le-hair) px-[14px] py-[12px]",
        className
      )}
      {...props}
    >
      {children}
    </Collapsible.Panel>
  )
}

function ChainOfThoughtStep({
  className,
  label,
  description,
  status = "done",
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  description?: React.ReactNode
  status?: ChainOfThoughtStepStatus
}) {
  return (
    <div
      data-slot="chain-of-thought-step"
      data-status={status}
      className={cn("flex items-start gap-[10px]", className)}
      {...props}
    >
      <span
        className={cn(
          "mt-[2px] inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px]",
          status === "done" && "bg-(--le-ok-tint) text-(--le-ok)",
          status === "active" && "bg-primary text-primary-foreground",
          status === "error" && "bg-(--le-bad-tint) text-(--le-bad)",
          status === "pending" && "bg-(--le-wash) text-(--le-faint)"
        )}
      >
        {status === "active" ? (
          <Loader2Icon className="size-[11px] animate-spin" />
        ) : status === "done" ? (
          <CheckIcon className="size-[11px]" />
        ) : (
          <span className="le-swatch-sq size-[5px] bg-current" />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] leading-[18px] font-medium text-foreground">{label}</div>
        {description && (
          <div className="mt-[2px] text-[12px] leading-[17px] text-(--le-muted)">{description}</div>
        )}
      </div>
    </div>
  )
}

type AccordionCtxValue = {
  variant: "pills" | "list"
  multiple: boolean
  openValues: string[]
  toggle: (val: string) => void
}

const AccordionCtx = React.createContext<AccordionCtxValue>({
  variant: "pills",
  multiple: false,
  openValues: [],
  toggle: () => {},
})

function Accordion({
  className,
  variant = "pills",
  multiple = false,
  defaultValue,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "pills" | "list"
  multiple?: boolean
  defaultValue?: string | string[]
}) {
  const [openValues, setOpenValues] = React.useState<string[]>(() => {
    if (Array.isArray(defaultValue)) return defaultValue
    return defaultValue ? [defaultValue] : []
  })

  const toggle = React.useCallback(
    (val: string) => {
      setOpenValues((prev) => {
        const has = prev.includes(val)
        if (has) return prev.filter((x) => x !== val)
        return multiple ? [...prev, val] : [val]
      })
    },
    [multiple]
  )

  return (
    <AccordionCtx.Provider value={{ variant, multiple, openValues, toggle }}>
      <div
        data-slot="accordion"
        data-variant={variant}
        className={cn(
          "flex w-full flex-col font-le-sans",
          variant === "pills"
            ? "gap-[8px]"
            : "le-ring-card divide-y divide-(--le-hair) overflow-hidden",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </AccordionCtx.Provider>
  )
}

function AccordionItem({
  className,
  value,
  title,
  subtitle,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  value: string
  title: React.ReactNode
  subtitle?: React.ReactNode
}) {
  const { variant, openValues, toggle } = React.useContext(AccordionCtx)
  const open = openValues.includes(value)

  return (
    <div
      data-slot="accordion-item"
      data-state={open ? "open" : "closed"}
      className={cn(variant === "pills" && "le-ring-card overflow-hidden rounded-[12px]", className)}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => toggle(value)}
        className="le-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-[12px] px-[16px] py-[10px] text-left transition-colors duration-[75ms] hover:bg-(--le-wash)"
      >
        <div className="min-w-0 flex-1">
          <div className="text-[14px] leading-[20px] font-medium text-foreground">{title}</div>
          {subtitle && (
            <div className="mt-[2px] text-[12px] leading-[16px] text-(--le-muted)">{subtitle}</div>
          )}
        </div>
        <ChevronDownIcon
          className={cn(
            "size-[15px] shrink-0 text-(--le-muted) transition-transform duration-[150ms]",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="border-t border-(--le-hair) px-[16px] py-[12px] text-[13px] leading-[20px] text-(--le-muted)">
          {children}
        </div>
      )}
    </div>
  )
}

export {
  ChainOfThought,
  ChainOfThoughtHeader,
  ChainOfThoughtContent,
  ChainOfThoughtStep,
  Accordion,
  AccordionItem,
  type ChainOfThoughtStepStatus,
}
