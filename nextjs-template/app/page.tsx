import { Chat } from "@/components/chat/Chat";

export default function Page() {
  return (
    <main className="mx-auto flex h-screen max-w-3xl flex-col px-4 py-6">
      <header className="mb-4 flex items-baseline justify-between">
        <h1 className="text-xl font-semibold tracking-tight">{{ project_slug }}</h1>
        <span className="text-xs text-neutral-500">Streaming via Vercel AI SDK</span>
      </header>
      <div className="flex-1 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
        <Chat />
      </div>
    </main>
  );
}
