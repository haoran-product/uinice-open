"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Terracotta Linen
 * Measured warm-linen avatar: 32px default circle (28px sm, 40px lg) bounded by a 0.5px
 * translucent-ink hairline with zero drop shadow. `ink` switches the fallback surface to soft terracotta wash.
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
        "tl-folio-avatar group/avatar relative inline-flex size-[32px] shrink-0 overflow-hidden rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-(--tl-parchment) font-tl-mono text-(length:--tl-text-xs) leading-none font-semibold text-(--tl-ink-2) select-none data-ink:border-(--tl-wash-line) data-ink:bg-(--tl-wash) data-ink:text-(--tl-wash-ink) data-[size=lg]:size-[40px] data-[size=lg]:rounded-(--tl-r-card) data-[size=lg]:text-(length:--tl-text-body) data-[size=sm]:size-[28px] data-[size=sm]:rounded-(--tl-r-tag) data-[size=sm]:text-(length:--tl-text-2xs)",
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
  return <div data-slot="avatar-group" className={cn("flex *:not-first:-ml-[8px] *:ring-2 *:ring-card", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "inline-flex size-[32px] shrink-0 items-center justify-center rounded-full border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-(--tl-linen) font-tl-mono text-(length:--tl-text-2xs) leading-none font-medium text-(--tl-ink-2) ring-2 ring-card data-[size=lg]:size-[40px] data-[size=lg]:text-(length:--tl-text-xs) data-[size=sm]:size-[28px] data-[size=sm]:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
