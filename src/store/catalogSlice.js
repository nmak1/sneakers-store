import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

export const fetchItems = createAsyncThunk(
  'catalog/fetchItems',
  async ({ categoryId, offset, q } = {}) => {
    const response = await api.getItems({ categoryId, offset, q });
    return response.data;
  }
);

export const fetchItemById = createAsyncThunk(
  'catalog/fetchItemById',
  async (id) => {
    const response = await api.getItem(id);
    return response.data;
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  loading: false,
  error: null,
  hasMore: true,
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    clearItems: (state) => {
      state.items = [];
      state.hasMore = true;
    },
    clearSelectedItem: (state) => {
      state.selectedItem = null;
    },
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        if (action.meta.arg?.offset) {
          state.items = [...state.items, ...action.payload];
        } else {
          state.items = action.payload;
        }
        state.hasMore = action.payload.length === 6;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки товаров';
      })
      .addCase(fetchItemById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchItemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки товара';
      });
  },
});

export const { clearItems, clearSelectedItem, resetError } = catalogSlice.actions;
export default catalogSlice.reducer;