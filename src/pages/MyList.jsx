import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/shared/MovieCard';
import { clearWatchlist } from '../redux/slices/watchlistSlice';
import { clearFavorites } from '../redux/slices/favoritesSlice';
import { clearHistory } from '../redux/slices/historySlice';
import { FiTrash2, FiBookmark, FiHeart, FiClock, FiPlay } from 'react-icons/fi';
import { motion } from 'framer-motion';

export const MyList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('watchlist'); // watchlist, favorites, history

  const watchlist = useSelector(state => state.watchlist.items);
  const favorites = useSelector(state => state.favorites.items);
  const history = useSelector(state => state.history.items);

  const handleClearAll = () => {
    if (!window.confirm(`Are you sure you want to clear your entire ${activeTab} list?`)) return;
    
    if (activeTab === 'watchlist') {
      dispatch(clearWatchlist());
    } else if (activeTab === 'favorites') {
      dispatch(clearFavorites());
    } else if (activeTab === 'history') {
      dispatch(clearHistory());
    }
  };

  const tabs = [
    { id: 'watchlist', label: 'Watchlist', icon: FiBookmark, count: watchlist.length },
    { id: 'favorites', label: 'Liked Movies', icon: FiHeart, count: favorites.length },
    { id: 'history', label: 'Watch History', icon: FiClock, count: history.length }
  ];

  const getActiveList = () => {
    switch (activeTab) {
      case 'watchlist': return watchlist;
      case 'favorites': return favorites;
      case 'history': return history;
      default: return [];
    }
  };

  const activeList = getActiveList();

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title & Clear Action Row */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
              My Library
            </h2>
            <p className="text-xs text-vamTextSecondary">Your personalized watchlist, liked titles, and continue watching timestamps.</p>
          </div>

          {activeList.length > 0 && (
            <button 
              onClick={handleClearAll}
              className="px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-400 text-xs font-bold rounded-lg border border-red-500/15 flex items-center justify-center gap-1.5 w-fit self-end sm:self-auto transition-colors"
            >
              <FiTrash2 size={14} />
              <span>Clear List</span>
            </button>
          )}
        </div>

        {/* Tab switchers row */}
        <div className="flex border-b border-white/5 gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 text-sm font-semibold transition-all relative ${
                activeTab === tab.id 
                  ? 'border-vamPrimary text-white' 
                  : 'border-transparent text-vamTextSecondary hover:text-white'
              }`}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
              <span className="px-1.5 py-0.5 bg-white/5 rounded-full text-[10px] text-vamTextSecondary font-bold">
                {tab.count}
              </span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="libraryActiveTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-vamPrimary glow-primary"
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid display items */}
        {activeList.length === 0 ? (
          <div className="py-28 text-center space-y-4">
            <p className="text-sm text-vamTextSecondary">Your {activeTab} is currently empty.</p>
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-2.5 bg-vamPrimary hover:bg-red-700 text-xs font-bold rounded-lg glow-primary transition-all"
            >
              Find Something to Watch
            </button>
          </div>
        ) : activeTab === 'history' ? (
          /* History Page list: Show custom details cards with progress percentages */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {activeList.map((item) => (
              <div 
                key={item.id}
                onClick={() => navigate(`/watch/${item.id}`)}
                className="bg-vamCard rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative aspect-video w-full bg-cover bg-center" style={{ backgroundImage: `url(${item.backdrop_path})` }}>
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-vamPrimary text-white flex items-center justify-center glow-primary">
                      <FiPlay size={16} className="fill-current ml-0.5" />
                    </div>
                  </div>
                  {/* Progress Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                    <div className="h-full bg-vamPrimary" style={{ width: `${item.percent}%` }}></div>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <h4 className="font-bold text-xs sm:text-sm truncate text-white/95">{item.title}</h4>
                  <div className="flex items-center justify-between text-[10px] text-vamTextSecondary">
                    <span>{item.percent}% completed</span>
                    <span>{Math.round(item.progress / 60)}m left</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Standard Card Grid for Watchlist and Favorites */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {activeList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MyList;
