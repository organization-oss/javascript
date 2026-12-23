# Chat reader

`readChat(root, location)` picks a provider adapter by hostname and returns
normalized `{ provider, title, url, messages: [{ role, content }] }` from the
currently rendered page. `formatChat(chat, "txt" | "md" | "json")` serializes it.

Adapters: Gemini, ChatGPT, Copilot, Claude, DeepSeek, plus a generic visible-text
fallback. Extraction is local only: no uploads, no emulated browser, no auth
bypass. Selectors are best-effort and isolated per provider.

Thin triggers live in `organization-oss/scripts/bookmarklets` and
`organization-oss/scripts/userscripts`.
