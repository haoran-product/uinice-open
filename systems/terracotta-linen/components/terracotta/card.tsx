import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Terracotta Linen
 * Inline app-panel container: crisp card surface bounded by a 0.5px 15%-ink hairline, 10px corners (sm 8px), zero shadow.
 * CardHeader renders a 52px app header strip separated by a 0.5px bottom hairline; CardContent breathes with 24px padding;
 * CardFooter forms a 41px linen meta bar separated by a 0.5px top hairline.
 * Panel renders the 16px fullscreen workspace sheet (.tl-page-sheet).
 */
function Card({ className, size = "default", ...props }: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "tl-frame group/card flex flex-col overflow-hidden text-[14px] leading-[1.4] [--pad:24px] data-[size=sm]:rounded-[8px] data-[size=sm]:[--pad:16px]",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid min-h-[52px] auto-rows-min items-center gap-x-[12px] gap-y-[2px] border-b-[0.5px] border-(--tl-hair) px-[16px] py-[12px] has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("text-[16px] leading-[1.25] font-semibold tracking-normal text-foreground", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[12px] leading-[1.4] text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-[8px] self-center justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("p-(--pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex min-h-[41px] items-center gap-[12px] border-t-[0.5px] border-(--tl-hair) bg-(--tl-linen)/75 px-[16px] py-[10px] text-[12px] leading-[1.4] text-(--tl-ink-3)",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: fullscreen 16px document sheet (.tl-page-sheet) with a 0.5px hairline border and zero drop shadow.
 * `dots` is kept for API parity and sets data-dots only.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("tl-page-sheet relative overflow-hidden", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
