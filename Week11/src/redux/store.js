import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice.js';
import cartReducer from './cartSlice.js';

// One store for the whole application.
// configureStore also turns on the Redux DevTools browser extension automatically.
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    cart: cartReducer,
  },
});
