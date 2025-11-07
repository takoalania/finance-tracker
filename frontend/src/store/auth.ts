import { create } from 'zustand'

type AuthState = {
    token: string | null;
    setToken: (token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    token: localStorage.getItem('token'),

    setToken: (token: string) => {
        set({ token })
        localStorage.setItem('token', token);
    },

    logout: () => {
        set({ token: null })
        localStorage.removeItem('token');
    }
}))