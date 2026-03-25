import { create } from 'zustand';

interface AppState {
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  completeOnboarding: () => void;
  login: (email: string) => void;
  logout: () => void;
  resetApp: () => void;
}

export const useStore = create<AppState>((set) => ({
  hasCompletedOnboarding: false,
  isAuthenticated: false,
  user: null,
  completeOnboarding: () => set({ hasCompletedOnboarding: true }),
  login: (email) => set({ isAuthenticated: true, user: { name: 'Alex Doe', email } }),
  logout: () => set({ isAuthenticated: false, user: null }),
  resetApp: () => set({ hasCompletedOnboarding: false, isAuthenticated: false, user: null }),
}));
