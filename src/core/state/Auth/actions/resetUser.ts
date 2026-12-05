import type { TActionWithouPayload } from '@/core/state/_files/types';

import { authInitialState } from '../index';
import type { AuthState } from '../types';

const resetUser: TActionWithouPayload<AuthState> = () => authInitialState;

export default resetUser;
