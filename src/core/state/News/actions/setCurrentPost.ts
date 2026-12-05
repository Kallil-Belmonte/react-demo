import type { TAction } from '@/core/state/_files/types';

import type { NewsState } from '../types';

const setCurrentPost: TAction<NewsState, NewsState['currentPost']> = ({ state, payload }) => ({
  ...state,
  currentPost: payload,
});

export default setCurrentPost;
