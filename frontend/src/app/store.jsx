import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import itemReducer from '../features/items/itemSlice';
import bidReducer from '../features/items/bidSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    items: itemReducer,
    bids: bidReducer,
  },
});
