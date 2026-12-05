import { type FunctionComponent, useEffect, useState } from 'react';

import { useNavigate, useParams } from 'react-router-dom';

import { editPost, getPost } from '@/core/services';
import type { Post } from '@/core/services/news/types';
import { setCurrentPost, useNewsStore } from '@/core/state';
import { Button, Input, Loader, Textarea } from '@/shared/components';
import { useField } from '@/shared/hooks';
import './Form.scss';

const Form: FunctionComponent = () => {
  const [loading, setLoading] = useState(false);

  const currentPost = useNewsStore(state => state.currentPost);

  const navigate = useNavigate();
  const { id = '' } = useParams<{ id?: string }>();

  const title = useField();
  const body = useField();

  const setFormData = () => {
    title.setValue(currentPost.title);
    body.setValue(currentPost.body);
  };

  const getCurrentPost = async () => {
    try {
      const post = await getPost(id);
      setCurrentPost(post);
      setFormData();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = async event => {
    event.preventDefault();

    setLoading(true);

    try {
      const payload: Post = {
        userId: currentPost.userId,
        id: currentPost.userId,
        title: title.value,
        body: body.value,
      };

      await editPost(payload);
      setCurrentPost(payload);
      navigate(`/post/${id}`);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // LIFECYCLE HOOKS
  useEffect(() => {
    getCurrentPost();
  }, []); // eslint-disable-line

  return (
    <>
      <Loader loading={loading} />

      <form onSubmit={handleSubmit}>
        <div className="mb-15">
          <Input label="Title" name="title" required minLength={2} field={title} />
        </div>

        <div className="mb-15">
          <Textarea label="Body" name="body" required minLength={2} field={body} />
        </div>

        <Button className="mb-15" type="submit">
          Edit
        </Button>
        <Button variant="base" onClick={setFormData}>
          Reset form
        </Button>
      </form>
    </>
  );
};

export default Form;
