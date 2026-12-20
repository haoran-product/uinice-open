# ChatList

`import { … } from "@/components/terracotta/chat-list"` · source: `components/terracotta/chat-list.tsx`

Measured warm-linen Recents history rail: 32px 8px-radius rows with warm terracotta-wash selection framed
by a full 0.5px warm-terracotta hairline, a 32px 0.5px-hairline search box, inline rename, and date-bucket helpers.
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
