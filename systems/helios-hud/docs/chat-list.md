# ChatList

`import { … } from "@/components/helios/chat-list"` · source: `components/helios/chat-list.tsx`

Narrow comms channel index: 34px (--hh-ctl) console filter field, `// BUCKET` mono group headers,
34px hairline-separated channel rows locking to .hh-selected (amber wash + full 1.5px gold frame) when active, and tabular timestamps.
Usage: <ChatList><ChatListSearch /><ChatListGroup label="ACTIVE"><ChatListItem title="NODE-04" active /></ChatListGroup></ChatList>

## Exports

`ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate`

## Built on

[dropdown-menu](dropdown-menu.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
