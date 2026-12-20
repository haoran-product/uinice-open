# Breadcrumb

`import { … } from "@/components/helios/breadcrumb"` · source: `components/helios/breadcrumb.tsx`

A channel path read like a node address: `// SEC-NODE // 04 // [ TELEMETRY ]`, all Azeret Mono 9.5px caps.
The list sits on a 26px hairline-underlined strip led by a primary `//` prefix. Links are muted; hover draws a 1.5px gold underline.
The current page is gold and wrapped in [ ] (.hh-bracket-label). The default separator is `//` in faint ink.
BreadcrumbEllipsis is a 20px square key with a 1px frame.
Usage: <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Ops</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Telemetry</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>

## Exports

`Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`

Props not listed here: read the type annotations in the source file.
