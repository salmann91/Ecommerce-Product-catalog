import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import cartSlice, { loadUserCart, clearCart } from './cartSlice';
import productSlice from './productSlice';
import toastSlice from './toastSlice';

// Middleware to handle cart on auth changes
const cartMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Load user-specific cart on login/register
  if (action.type === 'auth/login/fulfilled' || action.type === 'auth/register/fulfilled') {
    store.dispatch(loadUserCart());
  }
  
  // Clear cart on logout
  if (action.type === 'auth/logout') {
    store.dispatch(clearCart());
  }
  
  return result;
};

export const store = configureStore({
  reducer: {
    auth: authSlice,
    cart: cartSlice,
    products: productSlice,
    toast: toastSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cartMiddleware),
});

export default store;