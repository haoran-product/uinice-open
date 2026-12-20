# Command

`import { … } from "@/components/helios/command"` · source: `components/helios/command.tsx`

Tactical ⌘K command console on --popover with a 1.5px frame, corner brackets (.hh-brackets), 3px gold top rail,
24px `// CMD CONSOLE` telemetry strip, and keybind footer. Input opens with a 1px-ruled `>` prompt cell;
groups read `// HEADING`; 34px items lock with a soft amber wash and full 1.5px gold frame.
Usage: <CommandDialog hotkey="k"><CommandInput placeholder="Type a command…" /><CommandList>…</CommandList></CommandDialog>

## Exports

`Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`

Props not listed here: read the type annotations in the source file.
