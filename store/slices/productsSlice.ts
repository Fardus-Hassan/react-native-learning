import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Product } from "../../types/product";

const API = "https://fakestoreapi.com";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/products`);
      if (!res.ok) throw new Error("Failed to fetch products");
      return (await res.json()) as Product[];
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/products/categories`);
      if (!res.ok) throw new Error("Failed to fetch categories");
      return (await res.json()) as string[];
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      return (await res.json()) as Product;
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);

interface ProductsState {
  list: Product[];
  categories: string[];
  currentProduct: Product | null;
  loading: boolean;
  loadingCategories: boolean;
  loadingProduct: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  list: [],
  categories: [],
  currentProduct: null,
  loading: false,
  loadingCategories: false,
  loadingProduct: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.list = payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload as string;
      })
      .addCase(fetchCategories.pending, (state) => {
        state.loadingCategories = true;
      })
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.loadingCategories = false;
        state.categories = payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loadingCategories = false;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loadingProduct = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, { payload }) => {
        state.loadingProduct = false;
        state.currentProduct = payload;
        state.error = null;
      })
      .addCase(fetchProductById.rejected, (state, { payload }) => {
        state.loadingProduct = false;
        state.error = payload as string;
      });
  },
});

export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
