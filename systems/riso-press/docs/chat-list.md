# ChatList

`import { … } from "@/components/riso/chat-list"` · source: `components/riso/chat-list.tsx`

Conversation history set as a contents page: each date group opens on a 9px mono label over a 2px ink rule,
rows are 34px ledger lines split by 1px hairlines, the open chat highlights in soft carmine fill with bold drum-1 type; meta is a
10px mono folio. Search is a form line (2px under-rule). Hover / focus shows a ⋯ menu: Rename (Enter saves, Esc
cancels) and Delete. ChatListSearch filters by title; groups with no match hide themselves.
groupChatsByDate() buckets your chats into Today / Yesterday / Previous 7 days / Previous 30 days / Older.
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

Props not listed here: read the type annotations in the source file.
