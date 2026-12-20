"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Carbon Edge
 * Circular 24/32/40px identity badge on Carbon Gray 80 (#393939) or IBM Blue (`ink`) surface with crisp 12px mono-aligned initials and zero drop shadow.
 * AvatarGroup overlaps by 6px using a clean 1px background cutout.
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
        "group/avatar relative inline-flex size-(--ce-ctl-sm) shrink-0 overflow-hidden rounded-full border border-(--ce-rule) bg-(--ce-hc-bg) font-ce-mono text-[12px] leading-[16px] font-semibold tracking-[0.32px] text-(--ce-hc-fg) outline-1 outline-background select-none data-ink:border-(--ce-brand) data-ink:bg-(--ce-brand) data-ink:text-primary-foreground data-[size=lg]:size-(--ce-ctl-md) data-[size=lg]:text-[14px] data-[size=sm]:size-(--ce-ctl-xs) data-[size=sm]:text-[10px]",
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
      className={cn("flex size-full items-center justify-center", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group" className={cn("flex *:not-first:-ml-1.5", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "ce-meta inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-(--ce-layer-selected) text-foreground outline-1 outline-background data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=sm]:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
