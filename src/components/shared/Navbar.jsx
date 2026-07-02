import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSelector, useDispatch } from 'react-redux';
import { markAsRead, markAllAsRead, deleteNotification } from '../../redux/slices/notificationsSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiBell, FiUser, FiMenu, FiX, FiLogOut, FiSettings, FiShield, FiCreditCard, FiTrash2, FiPlay } from 'react-icons/fi';

export const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  const notifications = useSelector(state => state.notifications.items);
  const unreadCount = notifications.filter(n => !n.read).length;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Monitor scroll for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/movies', label: 'Movies' },
    { path: '/tv-shows', label: 'TV Shows' },
    { path: '/originals', label: 'Originals' },
    { path: '/trending', label: 'Trending' },
    { path: '/my-list', label: 'My List' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-vamBackground/80 backdrop-blur-md border-b border-white/10 shadow-lg py-3' 
        : 'bg-gradient-to-b from-black/80 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-1 group">
            <motion.span 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="text-2xl font-black bg-gradient-to-r from-vamPrimary via-[#ff3b3b] to-vamSecondary bg-clip-text text-transparent group-hover:glow-text-primary tracking-wider"
            >
              VAMSTREAM
            </motion.span>
          </Link>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink 
                  to={link.path}
                  className={({ isActive }) => `relative py-1 transition-colors duration-300 ${
                    isActive 
                      ? 'text-white font-bold' 
                      : 'text-vamTextSecondary hover:text-white'
                  }`}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div 
                          layoutId="navActiveLine" 
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-vamPrimary rounded-full glow-primary"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Nav Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          
          {/* Search Button */}
          <Link 
            to="/search" 
            className="p-2 hover:bg-white/5 rounded-full text-vamTextSecondary hover:text-white transition-all"
            title="Search movies & TV shows"
          >
            <FiSearch size={20} />
          </Link>

          {/* Notification Bell Dropdown */}
          <div className="relative" ref={notifRef}>
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 hover:bg-white/5 rounded-full text-vamTextSecondary hover:text-white transition-all relative"
            >
              <FiBell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-vamPrimary text-[10px] font-bold text-white flex items-center justify-center rounded-full animate-pulse border border-vamBackground">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {isNotificationsOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-80 md:w-96 glassmorphism rounded-xl shadow-2xl p-4 overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                    <h3 className="font-bold text-sm">Notifications</h3>
                    {unreadCount > 0 && (
                      <button 
                        onClick={() => dispatch(markAllAsRead())}
                        className="text-xs text-vamSecondary hover:underline"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-center text-xs text-vamTextSecondary py-6">No new notifications</p>
                    ) : (
                      notifications.map((notif) => (
                        <div 
                          key={notif.id} 
                          onClick={() => dispatch(markAsRead(notif.id))}
                          className={`p-3 rounded-lg text-xs transition-colors cursor-pointer border ${
                            notif.read 
                              ? 'bg-transparent border-transparent text-vamTextSecondary' 
                              : 'bg-white/5 border-white/5 text-white'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-semibold">{notif.title}</span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                dispatch(deleteNotification(notif.id));
                              }}
                              className="text-white/30 hover:text-vamPrimary"
                            >
                              <FiTrash2 size={12} />
                            </button>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed">{notif.message}</p>
                          <span className="block mt-2 text-[9px] text-white/40">{notif.timestamp}</span>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Menu */}
          {user ? (
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 focus:outline-none"
              >
                <img 
                  src={user.photoURL || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user.email)}`} 
                  alt={user.displayName} 
                  className="w-8 h-8 rounded-full object-cover border border-white/20 hover:border-vamPrimary transition-colors"
                />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-56 glassmorphism rounded-xl shadow-2xl overflow-hidden py-1"
                  >
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-sm font-semibold truncate">{user.displayName}</p>
                      <p className="text-[11px] text-vamTextSecondary truncate">{user.email}</p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-vamSecondary/20 border border-vamSecondary/30 text-[9px] rounded-full font-bold text-vamSecondary uppercase tracking-wide">
                          {user.membership || 'Free'}
                        </span>
                        {user.role === 'admin' && (
                          <span className="px-2 py-0.5 bg-vamPrimary/20 border border-vamPrimary/30 text-[9px] rounded-full font-bold text-vamPrimary uppercase tracking-wide flex items-center gap-0.5">
                            <FiShield size={8} /> Admin
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="py-1">
                      <Link 
                        to="/dashboard" 
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-vamTextSecondary hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <FiUser size={16} /> My Dashboard
                      </Link>
                      <Link 
                        to="/subscription" 
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-vamTextSecondary hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <FiCreditCard size={16} /> Subscription Plans
                      </Link>
                      <Link 
                        to="/settings" 
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-vamTextSecondary hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <FiSettings size={16} /> settings
                      </Link>
                      {user.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-vamPrimary hover:text-white hover:bg-vamPrimary/20 transition-colors border-t border-white/5"
                        >
                          <FiShield size={16} /> Admin Panel
                        </Link>
                      )}
                    </div>

                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors border-t border-white/5 text-left"
                    >
                      <FiLogOut size={16} /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link 
              to="/login"
              className="px-4 py-1.5 bg-vamPrimary hover:bg-red-700 text-xs font-semibold rounded-md glow-primary hover:scale-105 transition-all"
            >
              Sign In
            </Link>
          )}

          {/* Hamburger Menu Icon (Mobile/Tablet) */}
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-white/5 rounded-full text-vamTextSecondary hover:text-white transition-all"
          >
            <FiMenu size={22} />
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
