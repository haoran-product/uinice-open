# Command

`import { … } from "@/components/carbon/command"` · source: `components/carbon/command.tsx`

Measured IBM Carbon v11 command palette (.ce-float): 0px sharp container with 48px bottom-bordered .ce-field search bar, flush 40px action rows (16px padding), and Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-nav-active) on the active selection.
  <CommandDialog hotkey="k"><CommandInput placeholder="Type a command…" /><CommandList>
  <CommandEmpty>No results.</CommandEmpty><CommandGroup heading="Orders"><CommandItem onSelect={…}><Plus />New order
  <CommandShortcut>N</CommandShortcut></CommandItem></CommandGroup></CommandList></CommandDialog>

Default matcher: every space-separated word must appear in the item text (case-insensitive).

## Exports

`Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`

Props not listed here: read the type annotations in the source file.
