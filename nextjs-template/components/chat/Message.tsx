import { cn } from "@/lib/utils";

export interface MessageProps {
  role: "user" | "assistant" | "system" | "data";
  content: string;
}

export function Message({ role, content }: MessageProps) {
  if (role === "system" || role === "data") return null;
  const isUser = role === "user";
  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-wrap",
          isUser
            ? "bg-neutral-900 text-white rounded-br-sm"
            : "bg-neutral-100 text-neutral-900 rounded-bl-sm",
        )}
      >
        {content}
      </div>
    </div>
  );
}
