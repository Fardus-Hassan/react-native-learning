import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../../types";

const API = "https://jsonplaceholder.typicode.com";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/users`);
      if (!res.ok) throw new Error("Failed to fetch users");
      return (await res.json()) as User[];
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/users/${id}`);
      if (!res.ok) throw new Error("Failed to fetch user");
      return (await res.json()) as User;
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

interface UsersState {
  list: User[];
  currentUser: User | null;
  loading: boolean;
  loadingUser: boolean;
  error: string | null;
}

const initialState: UsersState = {
  list: [],
  currentUser: null,
  loading: false,
  loadingUser: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(fetchUserById.pending, (state) => {
        state.loadingUser = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, { payload }) => {
        state.loadingUser = false;
        state.currentUser = payload;
        state.error = null;
      })
      .addCase(fetchUserById.rejected, (state, { payload }) => {
        state.loadingUser = false;
        state.error = payload as string;
      });
  },
});

export const { clearCurrentUser } = usersSlice.actions;
export default usersSlice.reducer;
