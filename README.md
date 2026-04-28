# Next.js Agent Chat Template (`nextjs_agent_chat_template`)

A Copier template for a **Next.js 15 chat UI** that talks to an agent service over the [Vercel AI SDK Data Stream Protocol](https://sdk.vercel.ai/docs/ai-sdk-ui/stream-protocol). Pairs zero-glue with `python_fastapi_agent_service_template`.

## Why this template
- **`useChat()` just works** — points at any service that emits AI SDK Data Stream chunks.
- **Modern stack** — Next.js 15 App Router, TypeScript, Tailwind v4, shadcn-style components inlined (no shadcn CLI dependency).
- **One env var to point it elsewhere** — `NEXT_PUBLIC_AGENT_URL`.

## Technology stack
- [Next.js 15](https://nextjs.org/) with the App Router
- [Vercel AI SDK](https://sdk.vercel.ai/) (`ai`, `@ai-sdk/react`)
- [Tailwind v4](https://tailwindcss.com/)
- TypeScript, [lucide-react](https://lucide.dev/) icons

## Usage

```bash
uvx copier copy Template/nextjs_agent_chat_template my_chat \
  --data package_name=my-chat \
  --data project_description="My chat UI" \
  --data github_username=YOU
```

## Quick start

```bash
cd my_chat
cp .env.example .env.local
npm install
npm run dev
# http://localhost:3000
```

The UI calls `${NEXT_PUBLIC_AGENT_URL}${NEXT_PUBLIC_AGENT_PATH}` (default `http://localhost:8000/chat/stream`) and renders the streamed reply token by token.

## Generated project structure

```
your-project/
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── .env.example
├── .gitignore
├── Dockerfile
├── README.md
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── chat/
│   │   ├── Chat.tsx
│   │   └── Message.tsx
│   └── ui/
│       ├── button.tsx
│       ├── input.tsx
│       └── scroll-area.tsx
├── lib/
│   └── utils.ts
└── public/
```

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_AGENT_URL` | (chosen at scaffold) | Base URL of the agent service |
| `NEXT_PUBLIC_AGENT_PATH` | (chosen at scaffold) | Streaming endpoint path |

Both must be `NEXT_PUBLIC_*` because they're read in the browser.

## Connect to the FastAPI agent template

Run `python_fastapi_agent_service_template` on port `8000` and start this UI on `3000`. They speak the same protocol — no glue code.

## Update an existing project

```bash
uvx copier update --defaults
```
