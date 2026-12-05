import type { TAction } from '@/core/state/_files/types';

import type { NewsState } from '../types';

const setCategories: TAction<NewsState, NewsState['categories']> = ({ state, payload }) => ({
  ...state,
  categories: payload,
});

export default setCategories;
