import { createSlice } from '@reduxjs/toolkit';

const loadWatchlist = () => {
  const data = localStorage.getItem('vam_watchlist');
  return data ? JSON.parse(data) : [];
};

const saveWatchlist = (items) => {
  localStorage.setItem('vam_watchlist', JSON.stringify(items));
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    items: loadWatchlist()
  },
  reducers: {
    addToWatchlist: (state, action) => {
      const exists = state.items.find(item => item.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
        saveWatchlist(state.items);
      }
    },
    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveWatchlist(state.items);
    },
    clearWatchlist: (state) => {
      state.items = [];
      saveWatchlist([]);
    }
  }
});

export const { addToWatchlist, removeFromWatchlist, clearWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
