import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../../../shared/types';

interface AppState {
  hasCompletedOnboarding: boolean;
  token: string | null;
  user: User | null;
  completeOnboarding: () => void;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  resetApp: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      token: null,
      user: null,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      resetApp: () => set({ hasCompletedOnboarding: false, token: null, user: null }),
    }),
    {
      name: 'clustermind-storage',
    }
  )
);
