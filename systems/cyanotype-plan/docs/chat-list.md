# ChatList

`import { … } from "@/components/cyanotype/chat-list"` · source: `components/cyanotype/chat-list.tsx`

Blueprint conversation index: 36px search field (.hb-field), uppercase 10px mono group headers (.hb-coord),
38px rows with full-perimeter .hb-selected active locking (zero left vertical bar), inline rename field,
and .hb-overlay row action menu.
  <ChatList><ChatListSearch /><ChatListGroup label="Today"><ChatListItem title="…" active /></ChatListGroup></ChatList>

## Exports

`ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate`

## Built on

[dropdown-menu](dropdown-menu.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
