"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ChatBubbleProps {
  content: string;
  role: "USER" | "ASSISTANT";
  imageUrl?: string | null;
  timestamp: string;
  characterName?: string;
  characterAvatar?: string;
}

export function ChatBubble({
  content,
  role,
  imageUrl,
  timestamp,
  characterName,
  characterAvatar,
}: ChatBubbleProps) {
  const isUser = role === "USER";

  return (
    <div
      className={cn("flex gap-2 max-w-[85%]", isUser ? "ml-auto flex-row-reverse" : "")}
    >
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0 mt-1">
          <AvatarImage src={characterAvatar} alt={characterName} />
          <AvatarFallback className="text-xs">
            {characterName?.charAt(0) || "AI"}
          </AvatarFallback>
        </Avatar>
      )}

      <div className="space-y-1">
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-sm"
              : "bg-accent rounded-bl-sm",
          )}
        >
          <p className="whitespace-pre-wrap">{content}</p>
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Ảnh tạo bởi AI"
              className="mt-2 rounded-xl max-w-[200px] w-full"
            />
          )}
        </div>
        <p
          className={cn(
            "text-[10px] text-muted-foreground px-1",
            isUser ? "text-right" : "",
          )}
        >
          {new Date(timestamp).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}

export function TypingIndicator({
  characterName,
}: {
  characterName?: string;
}) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <div className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
      </div>
      <span className="text-xs">{characterName || "AI"} đang soạn tin...</span>
    </div>
  );
}
