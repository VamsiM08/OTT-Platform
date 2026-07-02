import { createSlice } from '@reduxjs/toolkit';

const loadFavorites = () => {
  const data = localStorage.getItem('vam_favorites');
  return data ? JSON.parse(data) : [];
};

const saveFavorites = (items) => {
  localStorage.setItem('vam_favorites', JSON.stringify(items));
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: loadFavorites()
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const exists = state.items.find(item => item.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
      } else {
        state.items.unshift(action.payload);
      }
      saveFavorites(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      saveFavorites([]);
    }
  }
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
