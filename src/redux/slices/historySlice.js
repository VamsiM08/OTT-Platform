import { createSlice } from '@reduxjs/toolkit';

const loadHistory = () => {
  const data = localStorage.getItem('vam_history');
  return data ? JSON.parse(data) : [];
};

const saveHistory = (items) => {
  localStorage.setItem('vam_history', JSON.stringify(items));
};

const historySlice = createSlice({
  name: 'history',
  initialState: {
    items: loadHistory()
  },
  reducers: {
    updateHistoryProgress: (state, action) => {
      const { id, title, backdrop_path, poster_path, progress, duration, type } = action.payload;
      const percent = duration > 0 ? Math.round((progress / duration) * 100) : 0;
      
      const filtered = state.items.filter(item => item.id !== id);
      
      const updatedItem = {
        id,
        title,
        backdrop_path,
        poster_path,
        progress,
        duration,
        percent,
        type: type || 'movie',
        watchedAt: Date.now()
      };
      
      // Keep it at the top of the history list
      filtered.unshift(updatedItem);
      
      // Limit history to 50 items for space efficiency
      state.items = filtered.slice(0, 50);
      saveHistory(state.items);
    },
    removeFromHistory: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveHistory(state.items);
    },
    clearHistory: (state) => {
      state.items = [];
      saveHistory([]);
    }
  }
});

export const { updateHistoryProgress, removeFromHistory, clearHistory } = historySlice.actions;
export default historySlice.reducer;
