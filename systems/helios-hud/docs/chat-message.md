# ChatMessage

`import { … } from "@/components/helios/chat-message"` · source: `components/helios/chat-message.tsx`

One transmission in a comms log, not a bubble: a 44px gutter with the speaker code, then the body, full width.
from="user" → code OPR, gold square beacon and a soft gold wash; from="assistant" → code AGT, cyan beacon, crisp card surface.
The speaker code is Azeret Mono 9.5px caps with a 7px square beacon; the body is 13px Archivo on a 21px line.
Rows are separated by a 1px dashed hair rule. Actions sit under the body in a row of 20px outline icon keys.
Usage: <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
