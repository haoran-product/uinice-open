"use client"

/**
 * Avatar · Linen Echo
 * Circular or 10px-rounded square studio narrator portrait with CSS atmospheric gradient
 * fallbacks and a crisp 1px black-alpha inner ring; zero external placeholder images.
 */

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  shape = "circle",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "xs" | "sm" | "default" | "lg"
  shape?: "circle" | "tile"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "le-avatar-frame",
        shape === "tile" ? "rounded-[10px]" : "rounded-full",
        size === "xs" && "size-[22px] text-[10px]",
        size === "sm" && "size-[28px] text-[11px]",
        size === "default" && "size-[36px] text-[13px]",
        size === "lg" && "size-[44px] text-[15px]",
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
      className={cn("size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center bg-(--le-rail) font-le-sans font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "flex items-center -space-x-[7px] [&>[data-slot=avatar]]:ring-[2px] [&>[data-slot=avatar]]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"span"> & { size?: "xs" | "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      className={cn(
        "le-avatar-count",
        size === "xs" && "size-[22px] text-[10px]",
        size === "sm" && "size-[28px] text-[10px]",
        size === "default" && "size-[36px] text-[11px]",
        size === "lg" && "size-[44px] text-[12px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
