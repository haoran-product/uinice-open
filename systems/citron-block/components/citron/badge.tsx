import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Citron Block
 * Compact 22px neo-brutal stamp (.cb-badge): 2px solid black border, 5px corners, 10px/2px padding, 12px/16px bold.
 * default = white neutral block; ink = solid citron block; success/warning/destructive carry solid semantic fills
 * with high-contrast ink and an optional square status marker via `dot`.
 */
const badgeVariants = cva(
  "cb-badge group/badge min-h-[22px] w-fit shrink-0 justify-center overflow-hidden [&>svg]:pointer-events-none [&>svg]:size-[12px]! [&>svg]:stroke-[2.25]",
  {
    variants: {
      variant: {
        default: "bg-card text-foreground",
        success: "bg-(--cb-ok-fill) text-ok",
        warning: "bg-(--cb-warn-fill) text-warn",
        destructive: "bg-(--cb-err-fill) text-black",
        ink: "bg-primary text-primary-foreground",
        outline: "bg-paper-alt text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  dot = false,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { dot?: boolean }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children: (
          <>
            {dot && <i data-slot="badge-dot" className="inline-block size-[6px] rounded-none border border-border bg-current" />}
            {children}
          </>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
