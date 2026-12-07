"use client";
import { create } from "zustand";
import { api, ApiError, send, errorText } from "./api";
import type { User } from "./types";
export const useAuth = create<{ user: User | null; ready: boolean; error: string; load: () => Promise<void>; setUser: (user: User | null) => void; signout: () => Promise<void> }>((set) => ({
  user: null, ready: false, error: "",
  load: async () => { try { set({ user: await api<User>("/api/me"), ready: true, error: "" }); } catch (cause) { set({ user: null, ready: true, error: cause instanceof ApiError && cause.status === 401 ? "" : errorText(cause) }); } },
  setUser: (user) => set({ user, ready: true, error: "" }),
  signout: async () => { await send("/api/auth/signout", "POST"); set({ user: null, ready: true, error: "" }); },
}));
