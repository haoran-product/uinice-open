# Toast

`import { … } from "@/components/cyanotype/toast"` · source: `components/cyanotype/toast.tsx`

Floating 8px blueprint alert board (.hb-board + .hb-overlay) with a 2px top channel rule (never a left
vertical bar), circular 28px .hb-indicator status disc, 1.5px stroke icons, and .hb-tool action button.
  toast.add({ title: "Sheet A-204 Rev 04 issued", type: "success", actionProps: { children: "Undo", onClick: undo } })

Static toast look (no provider, no timers): for showcases, docs and empty-state previews.

## Exports

`Toaster`, `Toast`, `ToastAction`, `ToastCard`, `ToastClose`, `ToastContent`, `ToastDescription`, `ToastPortal`, `ToastProvider`, `ToastTitle`, `ToastViewport`, `createToastManager`, `toast`, `useToastManager`

## Used in templates

`templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
