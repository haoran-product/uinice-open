import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Riso Press
 * A cover tag: 1.5px line pill in the drum ink, 23px tall, pad 10, mono 9px +18%; `ink` prints as a solid
 * square blue chip (pad 1/5, mono 8px +12%) like the "ATTESTED" mark. `dot` leads with a 6px ink dot.
 * <Badge variant="success" dot>Live</Badge>
 */
const badgeVariants = cva(
  "w-fit shrink-0 [&>svg]:pointer-events-none [&>svg]:size-[10px]",
  {
    variants: {
      variant: {
        default: "dr-tag h-[23px] px-[10px] text-[9px] text-foreground",
        success: "dr-tag h-[23px] px-[10px] text-[9px] text-(--dr-spark-text)",
        warning: "dr-tag h-[23px] px-[10px] text-[9px] text-(--dr-warning) bg-(--dr-ink-yellow-soft)",
        destructive: "dr-tag h-[23px] px-[10px] text-[9px] text-(--dr-brand-text)",
        ink: "dr-chip gap-[4px]",
        outline: "dr-tag h-[23px] px-[10px] text-[9px] text-muted-foreground border-dashed bg-transparent",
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
            {dot && <i data-slot="badge-dot" className="size-[6px] shrink-0 rounded-full bg-current" />}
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
