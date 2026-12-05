import type { TAction } from '@/core/state/_files/types';

import type { NewsState } from '../types';

const setPosts: TAction<NewsState, NewsState['posts']> = ({ state, payload }) => ({
  ...state,
  posts: payload,
});

export default setPosts;
