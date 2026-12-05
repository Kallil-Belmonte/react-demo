import type { LoggedUser } from '@/core/services/auth/types';

type User = Pick<LoggedUser, 'firstName' | 'lastName' | 'email'>;

export type AuthState = {
  user: User;
};

export type UseAuthStore = AuthState & {
  actions: {
    setUser: (payload: AuthState['user']) => void;
    resetUser: () => void;
  };
};
