"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Sage Botanica
 * Botanical squircle tile measured from Sage Botanica's 30px/45px icon blocks: 12px corners at default (36px), 10px at sm (30px), 15px at lg (45px).
 * Uses flat sage wash with deep herbal initials; `ink` flips to solid primary sage with white initials.
 */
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
        "group/avatar relative inline-flex size-[36px] shrink-0 overflow-hidden rounded-[12px] bg-(--sb-leaf) font-sb-display text-[13px] font-semibold text-(--sb-brand-text) select-none data-ink:bg-primary data-ink:text-primary-foreground data-[size=lg]:size-[45px] data-[size=lg]:rounded-[15px] data-[size=lg]:text-[15px] data-[size=sm]:size-[30px] data-[size=sm]:rounded-[10px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full object-cover", className)} {...props} />
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("flex size-full items-center justify-center tracking-[0.02em]", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn("flex *:not-first:-ml-[8px] *:ring-2 *:ring-card", className)}
      {...props}
    />
  )
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "inline-flex size-[36px] shrink-0 items-center justify-center rounded-[12px] bg-(--sb-scoop) font-sb-display text-[12px] font-semibold text-(--sb-leaf-ink) data-[size=lg]:size-[45px] data-[size=lg]:rounded-[15px] data-[size=lg]:text-[14px] data-[size=sm]:size-[30px] data-[size=sm]:rounded-[10px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
