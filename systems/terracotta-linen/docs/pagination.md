# Pagination

`import { … } from "@/components/terracotta/pagination"` · source: `components/terracotta/pagination.tsx`

32px 8px-radius square cells (matching default icon buttons) with JetBrains Mono tabular page numbers;
active page carries a 0.5px terracotta border over soft terracotta wash, inactive cells hover in warm stone.

One 32px page cell. Renders an `<a>`; pass `render={<Link href="…" />}` or `render={<button />}` to change it.

## Exports

`Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`

Props not listed here: read the type annotations in the source file.
