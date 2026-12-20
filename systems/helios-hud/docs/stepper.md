# Stepper

`import { … } from "@/components/helios/stepper"` · source: `components/helios/stepper.tsx`

Phase rail: each step is a square 26px index cell (mono, zero-padded `01`) plus a mono uppercase label.
Steps are joined by 1px dashed bus lines; a done segment turns solid primary so the rail reads as progress.
current = filled primary cell with a 3px tick under it; done = 1.5px success frame (check icon when checkWhenDone);
upcoming = 1.5px input frame on --card in muted text. All corners are square.
Above each label a micro status word (LOCKED / ACTIVE / QUEUED) is shown; screen readers get "(completed)" instead.
Usage: <Stepper current={1}><StepperItem>Scan</StepperItem><StepperItem>Lock</StepperItem></Stepper>

## Exports

`Stepper`, `StepperItem`

Props not listed here: read the type annotations in the source file.
