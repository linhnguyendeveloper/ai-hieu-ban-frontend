"use client";

import { useState, type FormEvent } from "react";
import { Send, ImagePlus, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  onSend: (content: string) => void;
  isLoading: boolean;
  disabled?: boolean;
  isPremium?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, isLoading, disabled, isPremium, placeholder }: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || isLoading || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const requestImage = () => {
    if (!isPremium) return;
    onSend("Hãy vẽ cho mình một bức ảnh nhé!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 p-3 border-t bg-background"
    >
      {/* Image generation button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={requestImage}
        disabled={isLoading || disabled}
        className="shrink-0 h-10 w-10 rounded-xl"
        title={isPremium ? "Tạo ảnh nhân vật" : "Nâng cấp Premium để tạo ảnh"}
      >
        {isPremium ? (
          <ImagePlus className="h-5 w-5" />
        ) : (
          <Lock className="h-4 w-4 text-muted-foreground" />
        )}
      </Button>

      {/* Message input */}
      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || "Nhập tin nhắn..."}
        disabled={isLoading || disabled}
        className="min-h-[40px] max-h-[120px] resize-none rounded-xl text-sm"
        rows={1}
      />

      {/* Send button */}
      <Button
        type="submit"
        size="icon"
        disabled={!value.trim() || isLoading || disabled}
        className="shrink-0 h-10 w-10 rounded-xl"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
