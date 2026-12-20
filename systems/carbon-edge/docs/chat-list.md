# ChatList

`import { … } from "@/components/carbon/chat-list"` · source: `components/carbon/chat-list.tsx`

IBM Carbon side-nav conversation history. ChatListSearch is a 32px bottom-bordered `.ce-field`; group headers use 12px `.ce-label`.
Rows are 32px sharp (`h-(--ce-row-sm)`) with `.ce-nav-active` on the active chat (Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink).
Hovering or focusing a row reveals a 0px square actions trigger with inline `.ce-field` rename (Enter saves, Esc cancels) and delete.
  <ChatList>
    <ChatListSearch />
    {groupChatsByDate(chats).map((g) => (
      <ChatListGroup key={g.label} label={g.label}>
        {g.items.map((c) => <ChatListItem key={c.id} title={c.title} active={c.id === activeId}
          onSelect={() => open(c.id)} onRename={(t) => rename(c.id, t)} onDelete={() => remove(c.id)} />)}
      </ChatListGroup>
    ))}
    <ChatListEmpty />
  </ChatList>

Shown only when no row matches (or the list is empty).

Buckets chats (newest first) by calendar day relative to `now`. Empty buckets are left out.

## Exports

`ChatList`, `ChatListSearch`, `ChatListGroup`, `ChatListItem`, `ChatListEmpty`, `groupChatsByDate`

## Built on

[dropdown-menu](dropdown-menu.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
