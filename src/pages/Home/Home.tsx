import { type FunctionComponent, useEffect, useState } from 'react';

import { getPosts } from '@/core/services';
import type { Post } from '@/core/services/news/types';
import { setPosts, useNewsStore } from '@/core/state';
import { Loader } from '@/shared/components';
import FeaturedPosts from './FeaturedPosts/FeaturedPosts';

const Home: FunctionComponent = () => {
  const [loading, setLoading] = useState(false);
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);

  const posts = useNewsStore(state => state.posts);

  const getFeaturedPosts = async () => {
    if (posts.length) {
      const [firstPost, secondPost, thirdPost] = posts;
      setFeaturedPosts([firstPost, secondPost, thirdPost]);
    } else {
      setLoading(true);

      try {
        const posts = await getPosts();
        const [firstPost, secondPost, thirdPost] = posts;
        setFeaturedPosts([firstPost, secondPost, thirdPost]);
        setPosts(posts);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  // LIFECYCLE HOOKS
  useEffect(() => {
    getFeaturedPosts();
  }, []); // eslint-disable-line

  return (
    <main data-page="Home">
      <Loader loading={loading} />
      <FeaturedPosts posts={featuredPosts} />
    </main>
  );
};

export default Home;
