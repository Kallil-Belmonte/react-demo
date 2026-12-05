import { create } from 'zustand';

import { resetUser as resetUserAction, setUser as setUserAction } from './actions';
import type { AuthState, UseAuthStore } from './types';

export const authInitialState: AuthState = {
  user: {
    firstName: '',
    lastName: '',
    email: '',
  },
};

const useAuthStore = create<UseAuthStore>(set => ({
  ...authInitialState,
  actions: {
    setUser: payload => set(state => setUserAction({ state, payload })),
    resetUser: () => set(state => resetUserAction({ state })),
  },
}));

export const { setUser, resetUser } = useAuthStore.getState().actions;

export default useAuthStore;
