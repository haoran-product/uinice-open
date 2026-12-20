import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Riso Press
 * A printed sheet: paper stock, 3px ink head rule, square cut, no shadow; 32px sheet margin (18px on phones, 18/14 when size="sm").
 * Title is set in Antonio display (40px, optional 2px blue ghost), description is a mono folio, footer is a colophon line.
 * <Card ribbon><CardHeader><CardDescription>No. 04</CardDescription><CardTitle ghost>Match day</CardTitle></CardHeader><CardContent>…</CardContent></Card>
 */
function Card({
  className,
  size = "default",
  ribbon = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; ribbon?: boolean }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "dr-sheet group/card flex flex-col gap-[18px] p-[18px] text-[14px] leading-[1.5] md:p-(--dr-margin) data-[size=sm]:gap-[10px] data-[size=sm]:px-[18px] data-[size=sm]:py-[14px]",
        ribbon && "pt-[32px]",
        className
      )}
      {...props}
    >
      {ribbon && (
        <span aria-hidden className="dr-ribbon dr-ribbon-bleed">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
      {children}
    </div>
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min content-start gap-[6px] has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-action]:gap-x-[18px]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ghost = false, ...props }: React.ComponentProps<"div"> & { ghost?: boolean }) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "dr-display text-[36px] [overflow-wrap:anywhere] md:text-[40px] group-data-[size=sm]/card:text-[20px] group-data-[size=sm]/card:tracking-[0.06em]",
        ghost && "dr-ghost",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("dr-folio", className)} {...props} />
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 inline-flex items-start gap-[8px] justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("min-w-0", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "dr-colophon mt-auto border-t border-foreground/40 pt-[14px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: a bare sheet section (3px head rule, no margin of its own). `dots` lays a 6px halftone screen over the stock.
 */
function Panel({ className, dots, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("dr-sheet", dots && "dr-halftone", className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
