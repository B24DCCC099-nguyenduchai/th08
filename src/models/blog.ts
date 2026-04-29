import * as BlogService from '@/services/blog';
import type { BlogPost } from '@/services/blog';

export interface BlogState {
  posts: BlogPost[];
  tags: string[];
  selectedPost?: BlogPost;
  loading: boolean;
}

const initialState: BlogState = {
  posts: [],
  tags: [],
  selectedPost: undefined,
  loading: false,
};

export default {
  namespace: 'blog',
  state: initialState,
  effects: {
    *fetchAll(_, { call, put }: any) {
      yield put({ type: 'setLoading', payload: true });
      const posts = yield call(BlogService.getAllPosts);
      const tags = yield call(BlogService.getAllTags);
      yield put({ type: 'savePosts', payload: posts });
      yield put({ type: 'setTags', payload: tags });
      yield put({ type: 'setLoading', payload: false });
    },
    *fetchPost({ payload }: any, { call, put }: any) {
      const selectedPost = yield call(BlogService.getPostBySlug, payload);
      yield put({ type: 'saveSelected', payload: selectedPost });
    },
    *savePost({ payload }: any, { call, put }: any) {
      const posts = yield call(BlogService.savePost, payload);
      const tags = yield call(BlogService.getAllTags);
      yield put({ type: 'savePosts', payload: posts });
      yield put({ type: 'setTags', payload: tags });
    },
    *increaseView({ payload }: any, { call, put }: any) {
      yield call(BlogService.increaseView, payload);
      const posts = yield call(BlogService.getAllPosts);
      yield put({ type: 'savePosts', payload: posts });
    },
    *deleteTag({ payload }: any, { call, put }: any) {
      const posts = yield call(BlogService.deleteTag, payload);
      const tags = yield call(BlogService.getAllTags);
      yield put({ type: 'savePosts', payload: posts });
      yield put({ type: 'setTags', payload: tags });
    },
  },
  reducers: {
    savePosts(state: BlogState, { payload }: any) {
      return {
        ...state,
        posts: payload,
      };
    },
    saveSelected(state: BlogState, { payload }: any) {
      return {
        ...state,
        selectedPost: payload,
      };
    },
    setTags(state: BlogState, { payload }: any) {
      return {
        ...state,
        tags: payload,
      };
    },
    setLoading(state: BlogState, { payload }: any) {
      return {
        ...state,
        loading: payload,
      };
    },
  },
};
