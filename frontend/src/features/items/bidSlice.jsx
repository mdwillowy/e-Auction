import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import itemService from './itemService';

const initialState = {
  bids: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Helper function for error handling
const getErrorMessage = (error) => {
  return (
    (error.response && error.response.data && error.response.data.message) ||
    error.message ||
    error.toString()
  );
};

// Place a bid on an item
export const placeBid = createAsyncThunk(
  'bids/placeBid',
  async ({ itemId, amount }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await itemService.placeBid(itemId, amount, config);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error));
    }
  }
);

// Get user's bids
export const getUserBids = createAsyncThunk(
  'bids/getUserBids',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await itemService.getUserBids(token);
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error));
    }
  }
);

export const bidSlice = createSlice({
  name: 'bids',
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeBid.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(placeBid.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        // Update the item in state.items if it exists
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        // Update the item in state.myItems if it exists
        const myIndex = state.myItems.findIndex(item => item._id === action.payload._id);
        if (myIndex !== -1) {
          state.myItems[myIndex] = action.payload;
        }
      })
      .addCase(placeBid.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getUserBids.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserBids.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.bids = action.payload;
      })
      .addCase(getUserBids.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = bidSlice.actions;
export default bidSlice.reducer;