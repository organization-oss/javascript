# @gardusi-gustavo/js

Plain ESM JavaScript helpers: a mirror of the TypeScript package plus browser
messaging and chat-reader utilities. No build step and no CLI.

## Layout

| Path | Holds |
| --- | --- |
| `src/*.js` | publishable DOM, text, and toast helpers |
| `src/messaging/` | thin WhatsApp/Twitch/Kick read/send primitives |
| `src/chat-reader/` | generic AI chat extraction adapters and formatters |
| `src/test/` | Node test runner tests |
| `docs/` | usage, messaging, chat reader, and task notes |

JavaScript sibling of [`typescript`](https://github.com/organization-oss/typescript):
same helper surface, plain ESM, no TypeScript compilation.

## Test

```bash
npm test
```
