import { configureStore } from '@reduxjs/toolkit';
import watchlistReducer from './slices/watchlistSlice';
import favoritesReducer from './slices/favoritesSlice';
import historyReducer from './slices/historySlice';
import notificationsReducer from './slices/notificationsSlice';

export const store = configureStore({
  reducer: {
    watchlist: watchlistReducer,
    favorites: favoritesReducer,
    history: historyReducer,
    notifications: notificationsReducer
  }
});

export default store;
