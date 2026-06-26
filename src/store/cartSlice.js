import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items) => {
  localStorage.setItem('cart', JSON.stringify(items));
};

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size, count } = action.payload;
      const existingItem = state.items.find(
        item => item.id === product.id && item.size === size
      );
      
      if (existingItem) {
        existingItem.count += count;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          size: size,
          count: count,
          image: product.images?.[0] || '',
        });
      }
      
      saveCartToStorage(state.items);
    },
    
    removeFromCart: (state, action) => {
      const { id, size } = action.payload;
      state.items = state.items.filter(
        item => !(item.id === id && item.size === size)
      );
      saveCartToStorage(state.items);
    },
    
    updateQuantity: (state, action) => {
      const { id, size, count } = action.payload;
      const item = state.items.find(
        item => item.id === id && item.size === size
      );
      if (item) {
        item.count = count;
        saveCartToStorage(state.items);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;