import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";

export interface Character {
  id: string;
  name: string;
  gender: "male" | "female";
  personality: string;
  appearance: string;
  avatarUrl: string;
  chatCount: number;
  isFeatured: boolean;
  tagline: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: "USER" | "ASSISTANT";
  content: string;
  imageUrl: string | null;
  createdAt: string;
}

export interface Conversation {
  id: string;
  userId: string | null;
  characterId: string;
  messages: Message[];
}

export interface ConversationResponse {
  conversation: Conversation;
  character: Character;
  isGuest: boolean;
  guestMessagesUsed?: number;
  guestMessageLimit?: number;
}

export interface SendMessageResponse {
  userMessage: Message;
  assistantMessage: Message;
  messagesUsedToday?: number;
  isGuest: boolean;
  guestMessagesUsed?: number;
  guestMessageLimit?: number;
  guestLimitReached?: boolean;
}

export function useCharacters() {
  return useQuery<Character[]>({
    queryKey: ["characters"],
    queryFn: () => api.get("/api/v1/characters"),
  });
}

export function useFeaturedCharacters() {
  return useQuery<Character[]>({
    queryKey: ["characters", "featured"],
    queryFn: () => api.get("/api/v1/characters/featured"),
  });
}

export function useCharacter(id: string) {
  return useQuery<Character>({
    queryKey: ["characters", id],
    queryFn: () => api.get(`/api/v1/characters/${id}`),
    enabled: !!id,
  });
}

export function useConversation(characterId: string) {
  return useQuery<ConversationResponse>({
    queryKey: ["conversation", characterId],
    queryFn: () => api.get(`/api/v1/chat/${characterId}/messages`),
    enabled: !!characterId,
  });
}

export function useSendMessage(characterId: string) {
  const queryClient = useQueryClient();
  return useMutation<SendMessageResponse, Error, string>({
    mutationFn: (content: string) =>
      api.post(`/api/v1/chat/${characterId}/messages`, { content }),
    onSuccess: (data) => {
      queryClient.setQueryData<ConversationResponse>(
        ["conversation", characterId],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            conversation: {
              ...old.conversation,
              messages: [
                ...old.conversation.messages,
                data.userMessage,
                data.assistantMessage,
              ],
            },
            guestMessagesUsed: data.guestMessagesUsed,
            guestMessageLimit: data.guestMessageLimit,
          };
        },
      );
    },
  });
}

export function useCreateCharacter() {
  return useMutation<Character, Error, {
    name: string;
    gender: string;
    personality: string;
    appearance: string;
  }>({
    mutationFn: (data) =>
      api.post("/api/v1/characters", data),
  });
}

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => api.get("/api/v1/orders"),
  });
}
