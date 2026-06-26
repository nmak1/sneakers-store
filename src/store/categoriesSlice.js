import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await api.getCategories();
    return response.data;
  }
);

const initialState = {
  list: [],
  selectedId: null,
  loading: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedId = action.payload;
    },
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.list = [{ id: null, name: 'Все' }, ...action.payload];
        if (!state.selectedId && state.selectedId !== 0) {
          state.selectedId = null;
        }
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки категорий';
      });
  },
});

export const { setSelectedCategory, resetError } = categoriesSlice.actions;
export default categoriesSlice.reducer;