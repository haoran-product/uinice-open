# FloatingToc

`import { … } from "@/components/cyanotype/floating-toc"` · source: `components/cyanotype/floating-toc.tsx`

Sticky blueprint index panel (.hb-board on desktop): uppercase 10px mono header (.hb-coord) over 0.5px rule,
32px rows locking full-perimeter border-primary + .hb-selected when active (zero left vertical bar).
Collapses into a 36px .hb-pill trigger opening an .hb-overlay sheet list below lg.
  <FloatingToc items={[{ id: "overview", label: "Overview" }, { id: "props", label: "Props", level: 2 }]} />

## Exports

`FloatingToc`

Props not listed here: read the type annotations in the source file.
