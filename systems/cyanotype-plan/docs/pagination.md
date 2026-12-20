# Pagination

`import { … } from "@/components/cyanotype/pagination"` · source: `components/cyanotype/pagination.tsx`

Blueprint sheet index bar housed inside a recessed .hb-tray: 30px IBM Plex Mono cells (--hb-h-sm, 4px radius)
where the current sheet fills solid primary blueprint ink with AAA contrast.
  <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="?p=1" /></PaginationItem>
  <PaginationItem><PaginationLink href="?p=2" isActive>2</PaginationLink></PaginationItem>…</PaginationContent></Pagination>

One sheet index cell. Renders an `<a>`; pass `render={<Link href="…" />}` or `render={<button />}` to change it.

## Exports

`Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`

Props not listed here: read the type annotations in the source file.
