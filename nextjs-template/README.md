# {{ project_slug }}

> {{ project_description }}

A Next.js 15 chat UI talking to an agent service over the Vercel AI SDK Data Stream Protocol.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
# http://localhost:3000
```

The UI POSTs to `NEXT_PUBLIC_AGENT_URL + NEXT_PUBLIC_AGENT_PATH` (default `{{ agent_api_url }}{{ agent_api_path }}`).

Run the FastAPI agent template (or any service emitting AI SDK Data Stream chunks) at that URL.

## Layout

- `app/page.tsx` — main chat page; embeds `<Chat />`.
- `components/chat/Chat.tsx` — `useChat()` + the input bar.
- `components/chat/Message.tsx` — message bubble.
- `components/ui/*` — minimal Button / Input / ScrollArea (no shadcn CLI dependency).
- `lib/utils.ts` — `cn()` helper.

## Build

```bash
npm run build
npm run start
```

## Docker

```bash
docker build -t {{ project_slug }} .
docker run -p 3000:3000 -e NEXT_PUBLIC_AGENT_URL=http://host.docker.internal:8000 {{ project_slug }}
```
