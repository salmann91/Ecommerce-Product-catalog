import { createSlice } from '@reduxjs/toolkit';

const toastSlice = createSlice({
  name: 'toast',
  initialState: {
    message: '',
    type: 'success',
    isVisible: false,
  },
  reducers: {
    showToast: (state, action) => {
      state.message = action.payload.message;
      state.type = action.payload.type || 'success';
      state.isVisible = true;
    },
    clearToast: (state) => {
      state.isVisible = false;
      state.message = '';
    },
  },
});

export const { showToast, clearToast } = toastSlice.actions;
export default toastSlice.reducer;