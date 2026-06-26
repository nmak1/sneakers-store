import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import catalogReducer from './catalogSlice';
import categoriesReducer from './categoriesSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    catalog: catalogReducer,
    categories: categoriesReducer,
  },
});

export default store;