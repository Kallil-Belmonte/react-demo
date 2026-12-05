import { create } from 'zustand';

import {
  setCategories as setCategoriesAction,
  setCurrentPost as setCurrentPostAction,
  setPosts as setPostsAction,
} from './actions';
import type { NewsState, UseNewsStore } from './types';

export const newsInitialState: NewsState = {
  categories: [],
  posts: [],
  currentPost: {
    userId: 0,
    id: 0,
    title: '',
    body: '',
  },
};

const useNewsStore = create<UseNewsStore>(set => ({
  ...newsInitialState,
  actions: {
    setCategories: payload => set(state => setCategoriesAction({ state, payload })),
    setCurrentPost: payload => set(state => setCurrentPostAction({ state, payload })),
    setPosts: payload => set(state => setPostsAction({ state, payload })),
  },
}));

export const { setCategories, setCurrentPost, setPosts } = useNewsStore.getState().actions;

export default useNewsStore;
