import { create } from "zustand";
import { api } from "@/lib/api-client";

export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  tier: "FREE" | "PREMIUM";
  messagesUsedToday: number;
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  fetchUser: () => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: true,

  fetchUser: async () => {
    try {
      const user = await api.get("/api/v1/auth/me");
      set({ user, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  logout: async () => {
    try {
      await api.post("/api/v1/auth/logout");
    } catch {
      // ignore
    }
    set({ user: null });
    window.location.href = "/";
  },

  setUser: (user) => set({ user }),
}));
