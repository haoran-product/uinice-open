# FloatingToc

`import { … } from "@/components/helios/floating-toc"` · source: `components/helios/floating-toc.tsx`

Sticky HUD index rail inside a 1.5px bracketed frame (.hh-brackets) with `// INDEX` header,
Azeret Mono uppercase links, and full gold frame + amber wash (.hh-selected) tracking the section in view.
Below lg (or with collapse="always") folds into a single-chamfered (.hh-raised) trigger opening a bracketed popover.
Usage: <FloatingToc items={[{ id: "overview", label: "Overview" }, { id: "props", label: "Props", level: 2 }]} />

## Exports

`FloatingToc`

Props not listed here: read the type annotations in the source file.
