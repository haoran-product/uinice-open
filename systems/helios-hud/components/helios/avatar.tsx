"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Helios HUD
 * Operator ID plate, never round: a TR+BL chamfered square (.hh-cut, 4px cut) on surface-2 with a 1.5px inset frame.
 * Sizes follow the control ramp: sm 26px, default 34px, lg 38px; initials read as mono uppercase callsigns.
 * `ink` marks the active operator: gold frame, soft gold fill and a 3px primary rail under the plate.
 * AvatarGroup lines plates up with a 6px gap instead of overlapping circles; AvatarGroupCount is a dashed "+N" plate.
 * Usage: <Avatar ink><AvatarImage src="/op.png" alt="" /><AvatarFallback>LF</AvatarFallback></Avatar>
 */
const plate =
  "hh-cut relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-none bg-surface-2 font-hh-mono font-semibold tracking-[0.06em] uppercase select-none [--hh-c:var(--hh-cut-xs)] size-(--hh-ctl) text-hh-ctl data-[size=lg]:size-(--hh-ctl-chip) data-[size=lg]:text-hh-label data-[size=sm]:size-(--hh-ctl-sm) data-[size=sm]:text-hh-micro"

function Avatar({
  className,
  size = "default",
  ink = false,
  ...props
}: AvatarPrimitive.Root.Props & { size?: "sm" | "default" | "lg"; ink?: boolean }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-ink={ink || undefined}
      className={cn(
        "group/avatar",
        plate,
        "text-foreground shadow-[inset_0_0_0_var(--hh-frame)_var(--input)] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0 after:bg-primary data-ink:bg-soft data-ink:text-(--hh-brand-text) data-ink:shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)] data-ink:after:h-(--hh-rail)",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("absolute inset-0 size-full object-cover grayscale-[0.25] contrast-[1.05]", className)}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("grid size-full place-items-center leading-none", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group" className={cn("flex items-center gap-(--hh-gap-led)", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(plate, "border border-dashed border-input bg-transparent text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
