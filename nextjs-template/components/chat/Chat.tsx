"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef } from "react";
import { Send } from "lucide-react";

import { Message } from "@/components/chat/Message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const AGENT_URL = process.env.NEXT_PUBLIC_AGENT_URL ?? "http://localhost:8000";
const AGENT_PATH = process.env.NEXT_PUBLIC_AGENT_PATH ?? "/chat/stream";

export function Chat() {
  const { messages, input, handleInputChange, handleSubmit, status } = useChat({
    api: `${AGENT_URL}${AGENT_PATH}`,
  });

  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isStreaming = status === "streaming" || status === "submitted";

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="space-y-4">
          {messages.length === 0 && (
            <p className="text-center text-sm text-neutral-400">
              Start the conversation. Connected to <span className="font-mono">{AGENT_URL}{AGENT_PATH}</span>.
            </p>
          )}
          {messages.map((m) => (
            <Message key={m.id} role={m.role} content={m.content} />
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t border-neutral-200 px-4 py-3"
      >
        <Input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask anything..."
          disabled={isStreaming}
          className="flex-1"
        />
        <Button type="submit" disabled={isStreaming || !input.trim()} aria-label="Send">
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}
