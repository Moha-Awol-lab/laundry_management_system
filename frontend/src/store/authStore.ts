import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: Cookies.get('token') || null, // Initialize from cookie if available
      setAuth: (user, token) => {
        set({ user, token });
        Cookies.set('token', token, { expires: 7 }); // Sync with cookie for 7 days
        Cookies.set('role', user.role, { expires: 7 }); // Store role for easy middleware check
      },
      logout: () => {
        set({ user: null, token: null });
        Cookies.remove('token');
        Cookies.remove('role');
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
