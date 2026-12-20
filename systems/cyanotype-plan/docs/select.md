# Select

`import { … } from "@/components/cyanotype/select"` · source: `components/cyanotype/select.tsx`

Cyanotype Plan dropdown selector: 42px .hb-field trigger (30px sm, 4px radius) with recessed chevron
socket, floating 8px .hb-overlay panel with 2px primary top channel bar, and 36px option rows locking
full-perimeter .hb-selected cyan on selection.
  <Select items={regions} defaultValue="sg"><SelectTrigger><SelectValue placeholder="Region" /></SelectTrigger>
    <SelectContent><SelectItem value="sg">Singapore</SelectItem>…</SelectContent></Select>

## Exports

`Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`

Props not listed here: read the type annotations in the source file.
