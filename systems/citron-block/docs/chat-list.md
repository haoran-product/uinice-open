# ChatList

`import { … } from "@/components/citron/chat-list"` · source: `components/citron/chat-list.tsx`

Neo-brutal conversation sidebar: 36px 2px-bordered search field (`cb-field`), mono uppercase
date-group kickers (`cb-kicker`), and 40px rows where the active chat locks into solid citron
yellow with a 2px black frame and 2px offset shadow. Hovering reveals a bordered ⋯ menu for
inline rename and delete.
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
