import type { TAction } from '@/core/state/_files/types';

import type { AuthState } from '../types';

const setUser: TAction<AuthState, AuthState['user']> = ({ state, payload }) => ({
  ...state,
  user: payload,
});

export default setUser;
