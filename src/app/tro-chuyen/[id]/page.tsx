"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, LogIn } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatBubble, TypingIndicator } from "@/components/chat-bubble";
import { ChatInput } from "@/components/chat-input";
import { useConversation, useSendMessage } from "@/lib/hooks/use-api";
import { useAuthStore } from "@/stores/auth-store";

export default function TroChuyen() {
  const params = useParams();
  const characterId = params.id as string;
  const { user, isLoading: authLoading } = useAuthStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [guestLimitReached, setGuestLimitReached] = useState(false);

  const { data, isLoading: convLoading } = useConversation(characterId);
  const sendMessage = useSendMessage(characterId);

  const character = data?.character;
  const messages = data?.conversation?.messages || [];
  const isGuest = data?.isGuest ?? !user;
  const isPremium = user?.tier === "PREMIUM";

  // Guest limits
  const guestUsed = data?.guestMessagesUsed || 0;
  const guestLimit = data?.guestMessageLimit || 4;

  // Auth user limits
  const FREE_LIMIT = 10;
  const authRemaining = FREE_LIMIT - (user?.messagesUsedToday || 0);
  const authLimitReached = !isGuest && !isPremium && authRemaining <= 0;

  const isDisabled = guestLimitReached || authLimitReached;

  // Auto-scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, sendMessage.isPending]);

  const handleSend = (content: string) => {
    sendMessage.mutate(content, {
      onSuccess: (res) => {
        if (res.guestLimitReached) {
          setGuestLimitReached(true);
        }
        // Update auth user message count
        if (!res.isGuest && user && res.messagesUsedToday !== undefined) {
          useAuthStore.getState().setUser({
            ...user,
            messagesUsedToday: res.messagesUsedToday,
          });
        }
      },
      onError: (error: Error & { guestLimitReached?: boolean }) => {
        if (error.guestLimitReached) {
          setGuestLimitReached(true);
        }
      },
    });
  };

  if (authLoading || convLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-muted-foreground text-sm">Đang tải...</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Không tìm thấy nhân vật</p>
          <Button variant="outline" render={<Link href="/" />}>
            Về trang chủ
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen md:h-[calc(100vh)] bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 border-b bg-card">
        <Button variant="ghost" size="icon" render={<Link href="/" />} className="md:hidden">
            <ArrowLeft className="h-5 w-5" />
        </Button>
        <Avatar className="h-10 w-10 ring-2 ring-primary/10">
          <AvatarImage src={character.avatarUrl} alt={character.name} />
          <AvatarFallback>{character.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-sm">{character.name}</h2>
          <p className="text-xs text-muted-foreground truncate">
            {character.tagline}
          </p>
        </div>
        {isGuest && (
          <Button variant="outline" size="sm" render={<Link href="/dang-nhap" />} className="gap-1.5">
            <LogIn className="h-3.5 w-3.5" />
            Đăng nhập
          </Button>
        )}
      </div>

      {/* Guest banner */}
      {isGuest && !guestLimitReached && (
        <div className="px-4 py-2 bg-primary/5 text-center border-b">
          <p className="text-xs text-muted-foreground">
            Dùng thử: {guestUsed}/{guestLimit} tin nhắn ·{" "}
            <Link href="/dang-ky" className="font-semibold text-primary underline">
              Đăng ký miễn phí
            </Link>{" "}
            để trò chuyện thêm
          </p>
        </div>
      )}

      {/* Guest limit reached */}
      {isGuest && guestLimitReached && (
        <div className="px-4 py-3 bg-primary/10 text-center border-b">
          <p className="text-sm font-medium mb-2">
            Bạn đã dùng hết lượt thử! 🎉
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            Đăng ký miễn phí để tiếp tục trò chuyện với {character.name}
          </p>
          <div className="flex gap-2 justify-center">
            <Button size="sm" render={<Link href="/dang-ky" />}>
              Đăng ký miễn phí
            </Button>
            <Button variant="outline" size="sm" render={<Link href="/dang-nhap" />}>
              Đã có tài khoản
            </Button>
          </div>
        </div>
      )}

      {/* Auth user free tier banner */}
      {!isGuest && !isPremium && (
        <div className="px-4 py-2 bg-accent text-center">
          <p className="text-xs">
            {authLimitReached ? (
              <>
                Bạn đã hết tin nhắn miễn phí hôm nay.{" "}
                <Link
                  href="/goi-dich-vu"
                  className="font-semibold underline"
                >
                  Nâng cấp Premium
                </Link>
              </>
            ) : (
              <>Còn {authRemaining} tin nhắn miễn phí hôm nay</>
            )}
          </p>
        </div>
      )}

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4 max-w-2xl mx-auto">
          {messages.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-sm">
                Hãy bắt đầu cuộc trò chuyện với {character.name}!
              </p>
              {isGuest && (
                <p className="text-xs mt-2">
                  Bạn có {guestLimit} tin nhắn dùng thử
                </p>
              )}
            </div>
          )}

          {messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              content={msg.content}
              role={msg.role}
              imageUrl={msg.imageUrl}
              timestamp={msg.createdAt}
              characterName={character.name}
              characterAvatar={character.avatarUrl}
            />
          ))}

          {sendMessage.isPending && (
            <TypingIndicator characterName={character.name} />
          )}

          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="max-w-2xl mx-auto w-full">
        <ChatInput
          onSend={handleSend}
          isLoading={sendMessage.isPending}
          disabled={isDisabled}
          isPremium={isPremium}
          placeholder={
            guestLimitReached
              ? "Đăng ký để tiếp tục trò chuyện..."
              : undefined
          }
        />
      </div>

      {/* Error display */}
      {sendMessage.isError && !guestLimitReached && (
        <div className="px-4 py-2 bg-destructive/10 text-destructive text-center text-sm">
          {sendMessage.error.message}
        </div>
      )}
    </div>
  );
}
