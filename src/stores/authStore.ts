import { create } from 'zustand'
import type { User, Tokens, LoginResponse } from '../features/auth/types'
interface AuthState { user: User | null; tokens: Tokens | null; generation: number; start: (data: LoginResponse) => void; rotate: (data: Tokens) => void; clear: () => void }
export const useAuthStore = create<AuthState>((set) => ({
  user: null, tokens: null, generation: 0,
  start: (data) => set((s) => ({ user: { id: data.id, name: data.name, email: data.email, role: data.role }, tokens: data, generation: s.generation + 1 })),
  rotate: (tokens) => set({ tokens }),
  clear: () => set((s) => ({ user: null, tokens: null, generation: s.generation + 1 })),
}))
