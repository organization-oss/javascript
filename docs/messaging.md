# Messaging

Thin DOM/client primitives only — no loop, no phrases, no AI, no credentials:

- `whatsapp`: `getActiveChat()`, `readLastMessages(n)`, `sendMessage(text)`
- `twitch`: `getActiveChat()`, `readLastMessages(n)`, `sendMessage(text)`
- `kick`: `getActiveChat()`, `readLastMessages(n)`, `sendMessage(text)`

A stateful bot belongs in a future consumer repository. The adapters use
volatile site selectors and must be checked against the live UI when a site
changes.
