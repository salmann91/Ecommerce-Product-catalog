import { createSlice } from '@reduxjs/toolkit';
import { showToast } from './toastSlice';

const getCartKey = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    return user ? `cart_${user.id}` : 'cart_guest';
  } catch (error) {
    return 'cart_guest';
  }
};

const getCartItems = () => {
  try {
    const cartKey = getCartKey();
    const items = localStorage.getItem(cartKey);
    return items ? JSON.parse(items) : [];
  } catch (error) {
    return [];
  }
};

const saveCartItems = (items) => {
  const cartKey = getCartKey();
  localStorage.setItem(cartKey, JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: getCartItems(),
    total: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item._id === action.payload._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      saveCartItems(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      saveCartItems(state.items);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item._id === id);
      if (item && quantity > 0) {
        item.quantity = quantity;
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      saveCartItems(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      const cartKey = getCartKey();
      localStorage.removeItem(cartKey);
    },
    loadUserCart: (state) => {
      state.items = getCartItems();
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, loadUserCart } = cartSlice.actions;
export default cartSlice.reducer;