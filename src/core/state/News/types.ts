import type { Category, Post } from '@/core/services/news/types';

export type NewsState = {
  categories: Category[];
  posts: Post[];
  currentPost: Post;
};

export type UseNewsStore = NewsState & {
  actions: {
    setCategories: (payload: NewsState['categories']) => void;
    setCurrentPost: (payload: NewsState['currentPost']) => void;
    setPosts: (payload: NewsState['posts']) => void;
  };
};
