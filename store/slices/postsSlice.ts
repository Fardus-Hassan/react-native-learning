import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Post } from "../../types";

const API = "https://jsonplaceholder.typicode.com";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/posts`);
      if (!res.ok) throw new Error("Failed to fetch posts");
      return (await res.json()) as Post[];
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchPostById = createAsyncThunk(
  "posts/fetchPostById",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/posts/${id}`);
      if (!res.ok) throw new Error("Failed to fetch post");
      return (await res.json()) as Post;
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchPostsByUserId = createAsyncThunk(
  "posts/fetchPostsByUserId",
  async (userId: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/posts?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch user posts");
      return (await res.json()) as Post[];
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

interface PostsState {
  list: Post[];
  currentPost: Post | null;
  userPosts: Post[];
  loading: boolean;
  loadingPost: boolean;
  loadingUserPosts: boolean;
  error: string | null;
}

const initialState: PostsState = {
  list: [],
  currentPost: null,
  userPosts: [],
  loading: false,
  loadingPost: false,
  loadingUserPosts: false,
  error: null,
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearCurrentPost: (state) => {
      state.currentPost = null;
    },
    clearUserPosts: (state) => {
      state.userPosts = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
        state.error = null;
      })
      .addCase(fetchPosts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(fetchPostById.pending, (state) => {
        state.loadingPost = true;
        state.error = null;
      })
      .addCase(fetchPostById.fulfilled, (state, { payload }) => {
        state.loadingPost = false;
        state.currentPost = payload;
        state.error = null;
      })
      .addCase(fetchPostById.rejected, (state, { payload }) => {
        state.loadingPost = false;
        state.error = payload as string;
      })
      .addCase(fetchPostsByUserId.pending, (state) => {
        state.loadingUserPosts = true;
        state.error = null;
      })
      .addCase(fetchPostsByUserId.fulfilled, (state, { payload }) => {
        state.loadingUserPosts = false;
        state.userPosts = payload;
        state.error = null;
      })
      .addCase(fetchPostsByUserId.rejected, (state, { payload }) => {
        state.loadingUserPosts = false;
        state.error = payload as string;
      });
  },
});

export const { clearCurrentPost, clearUserPosts } = postsSlice.actions;
export default postsSlice.reducer;
