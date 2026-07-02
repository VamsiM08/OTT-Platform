import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHome, FiFilm, FiTv, FiAward, FiTrendingUp, FiBookmark, FiSearch, FiSettings, FiUser, FiLogOut } from 'react-icons/fi';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  const links = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/movies', label: 'Movies', icon: FiFilm },
    { path: '/tv-shows', label: 'TV Shows', icon: FiTv },
    { path: '/originals', label: 'Originals', icon: FiAward },
    { path: '/trending', label: 'Trending', icon: FiTrendingUp },
    { path: '/my-list', label: 'My List', icon: FiBookmark },
    { path: '/search', label: 'Search Content', icon: FiSearch }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] lg:hidden"
          />

          {/* Sidebar Drawer */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-vamBackground border-r border-white/10 z-[101] lg:hidden flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                <span className="text-xl font-black bg-gradient-to-r from-vamPrimary to-vamSecondary bg-clip-text text-transparent">
                  VAMSTREAM
                </span>
                <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-white">
                  <FiX size={20} />
                </button>
              </div>

              {/* Navigation Items */}
              <ul className="px-4 py-6 space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <NavLink 
                      to={link.path}
                      onClick={onClose}
                      className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-lg text-sm transition-all ${
                        isActive 
                          ? 'bg-vamPrimary text-white font-bold glow-primary' 
                          : 'text-vamTextSecondary hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <link.icon size={18} />
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* User Session Details */}
            <div className="p-4 border-t border-white/5 bg-[#0b0b0f]">
              {user ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user.photoURL || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user.email)}`} 
                      alt={user.displayName}
                      className="w-10 h-10 rounded-full border border-white/20 object-cover"
                    />
                    <div className="truncate">
                      <p className="text-sm font-semibold truncate">{user.displayName}</p>
                      <span className="px-2 py-0.5 bg-vamSecondary/20 text-[9px] rounded font-bold text-vamSecondary uppercase">
                        {user.membership || 'Free'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <Link 
                      to="/dashboard" 
                      onClick={onClose}
                      className="flex items-center justify-center gap-1.5 py-2 bg-white/5 rounded hover:bg-white/10 transition-colors"
                    >
                      <FiUser size={14} /> Profile
                    </Link>
                    <Link 
                      to="/settings" 
                      onClick={onClose}
                      className="flex items-center justify-center gap-1.5 py-2 bg-white/5 rounded hover:bg-white/10 transition-colors"
                    >
                      <FiSettings size={14} /> settings
                    </Link>
                  </div>
                  <button 
                    onClick={async () => {
                      onClose();
                      await logout();
                    }}
                    className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <FiLogOut size={14} /> Sign Out
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login"
                  onClick={onClose}
                  className="w-full py-2.5 bg-vamPrimary hover:bg-red-700 text-sm font-semibold rounded block text-center glow-primary transition-all"
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
