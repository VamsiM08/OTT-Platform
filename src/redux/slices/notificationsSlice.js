import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '🍿 VamStream Originals Launching!',
    message: 'Watch the cinematic masterpiece "Sintel" streaming now in Ultra HD 4K, exclusively on VamStream.',
    type: 'original',
    read: false,
    timestamp: '2 hours ago'
  },
  {
    id: 'notif-2',
    title: '💎 Premium Account Active',
    message: 'Thank you for upgrading! Your Premium subscription is active. Enjoy unlimited access across 4 screens.',
    type: 'billing',
    read: false,
    timestamp: '1 day ago'
  },
  {
    id: 'notif-3',
    title: '🔥 Trending This Week',
    message: 'Check out the top-rated Sci-Fi thrillers and Anime category drops tailored just for you.',
    type: 'recommendation',
    read: true,
    timestamp: '3 days ago'
  }
];

const loadNotifications = () => {
  const data = localStorage.getItem('vam_notifications');
  return data ? JSON.parse(data) : DEFAULT_NOTIFICATIONS;
};

const saveNotifications = (items) => {
  localStorage.setItem('vam_notifications', JSON.stringify(items));
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: loadNotifications()
  },
  reducers: {
    addNotification: (state, action) => {
      const newNotif = {
        id: `notif-${Date.now()}`,
        read: false,
        timestamp: 'Just now',
        ...action.payload
      };
      state.items.unshift(newNotif);
      saveNotifications(state.items);
    },
    markAsRead: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.read = true;
        saveNotifications(state.items);
      }
    },
    markAllAsRead: (state) => {
      state.items.forEach(i => {
        i.read = true;
      });
      saveNotifications(state.items);
    },
    deleteNotification: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      saveNotifications(state.items);
    },
    clearNotifications: (state) => {
      state.items = [];
      saveNotifications([]);
    }
  }
});

export const { addNotification, markAsRead, markAllAsRead, deleteNotification, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
