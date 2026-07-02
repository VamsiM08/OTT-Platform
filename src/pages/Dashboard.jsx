import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiUser, FiMail, FiPhone, FiInfo, FiActivity, FiStar, 
  FiClock, FiTrendingUp, FiCreditCard, FiTrash2, FiSave, FiLock 
} from 'react-icons/fi';

// Chart.js imports
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement 
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement
);

export const Dashboard = () => {
  const { user, updateProfile, deleteUserAccount } = useAuth();
  const navigate = useNavigate();

  // Watch statistics
  const watchlistCount = useSelector(state => state.watchlist.items.length);
  const favoriteCount = useSelector(state => state.favorites.items.length);
  const historyCount = useSelector(state => state.history.items.length);

  // Form states
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.photoURL || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Password reset mock states
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setSuccessMsg('');
    try {
      await updateProfile({
        displayName,
        phone,
        bio,
        photoURL: avatar
      });
      setSuccessMsg("Profile information updated successfully.");
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!oldPass || !newPass) return;
    setPassMsg("Password updated successfully (Mock confirmation).");
    setOldPass('');
    setNewPass('');
    setTimeout(() => setPassMsg(''), 4000);
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you absolutely sure you want to delete your VamStream account? This action is irreversible.")) {
      await deleteUserAccount();
      navigate('/login');
    }
  };

  // Avatar presets for quick pickers
  const AVATARS = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80'
  ];

  // Watch Time Chart configuration
  const watchTimeData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Viewing Hours',
        data: [1.2, 2.5, 0.8, 3.4, 1.5, 5.2, 4.0],
        backgroundColor: '#E50914',
        borderRadius: 6,
      }
    ]
  };

  const watchTimeOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#B0B3C1' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#B0B3C1' }
      }
    }
  };

  // Favorite Genre Distribution
  const genreData = {
    labels: ['Sci-Fi', 'Action', 'Anime', 'Thriller', 'Comedy'],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          '#E50914',
          '#00C2FF',
          '#FFD54A',
          '#A855F7',
          '#10B981'
        ],
        borderWidth: 0
      }
    ]
  };

  const genreOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#B0B3C1', boxWidth: 12, font: { size: 10 } }
      }
    }
  };

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            My Dashboard
          </h2>
          <p className="text-xs text-vamTextSecondary">Manage profile details, watch stats, and account settings.</p>
        </div>

        {/* Dashboard Main Stats Panel grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Watch Time Summary */}
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-vamPrimary/15 text-vamPrimary rounded-lg flex items-center justify-center">
              <FiClock size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Total Watch Time</p>
              <p className="text-lg font-bold">{user?.watchTime || '120h'}</p>
            </div>
          </div>

          {/* Watchlist Summary */}
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-vamSecondary/15 text-vamSecondary rounded-lg flex items-center justify-center">
              <FiInfo size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Watchlist Items</p>
              <p className="text-lg font-bold">{watchlistCount} Movies</p>
            </div>
          </div>

          {/* History Summary */}
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/15 text-purple-400 rounded-lg flex items-center justify-center">
              <FiActivity size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Recently Watched</p>
              <p className="text-lg font-bold">{historyCount} titles</p>
            </div>
          </div>

          {/* Favorites Summary */}
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-500/15 text-yellow-400 rounded-lg flex items-center justify-center">
              <FiStar size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Liked Titles</p>
              <p className="text-lg font-bold">{favoriteCount} Favorites</p>
            </div>
          </div>

        </div>

        {/* PROFILE FORM & STATS GRAPHS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profiles form card */}
          <div className="lg:col-span-2 p-6 bg-vamCard rounded-2xl border border-white/5 space-y-6 shadow-xl">
            <h3 className="font-bold text-base border-b border-white/5 pb-3 text-white/90 flex items-center gap-2">
              <FiUser /> Profile Details
            </h3>

            {successMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleProfileUpdate} className="space-y-4 text-xs">
              
              {/* Avatar select grid */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-vamTextSecondary uppercase">Select Avatar</label>
                <div className="flex gap-4 items-center">
                  <img 
                    src={avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80'} 
                    alt="Active Avatar" 
                    className="w-16 h-16 rounded-full border border-vamPrimary object-cover glow-primary"
                  />
                  <div className="flex gap-2">
                    {AVATARS.map((src, i) => (
                      <button 
                        key={i}
                        type="button"
                        onClick={() => setAvatar(src)}
                        className={`w-10 h-10 rounded-full overflow-hidden border transition-all ${
                          avatar === src ? 'border-vamSecondary scale-110' : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={src} alt="Preset Avatar" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Display Name */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-vamTextSecondary uppercase">Display Name</label>
                <input 
                  type="text" 
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary"
                />
              </div>

              {/* Email Address (ReadOnly) */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-vamTextSecondary uppercase">Email Address (Primary)</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-3.5 text-white/30" />
                  <input 
                    type="email" 
                    disabled
                    value={user?.email || ''}
                    className="w-full bg-white/5 border border-white/5 rounded-lg pl-10 pr-4 py-3 text-white/40 cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-vamTextSecondary uppercase">Phone Number</label>
                <div className="relative">
                  <FiPhone className="absolute left-3.5 top-3.5 text-white/30" />
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary"
                  />
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-vamTextSecondary uppercase">Bio</label>
                <textarea 
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-vamPrimary resize-none"
                />
              </div>

              {/* Save Button */}
              <button 
                type="submit" 
                disabled={isUpdating}
                className="px-6 py-2.5 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded-lg glow-primary flex items-center gap-2 hover:scale-[1.02] active:scale-100 transition-all"
              >
                <FiSave />
                {isUpdating ? 'Saving...' : 'Save Profile Details'}
              </button>

            </form>
          </div>

          {/* MEMBERSHIP LOG INFO & ACTIVITY TIMELINE CARD */}
          <div className="space-y-6">
            
            {/* Membership status card */}
            <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
              <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2">
                Membership Details
              </h3>
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="space-y-0.5">
                  <p className="text-[10px] text-vamTextSecondary">Active Plan</p>
                  <p className="text-md font-extrabold text-vamSecondary uppercase tracking-wide">{user?.membership || 'Free'} Plan</p>
                </div>
                <Link 
                  to="/subscription" 
                  className="px-4 py-2 bg-vamPrimary text-white font-bold rounded text-[10px] uppercase hover:bg-red-700 transition-all"
                >
                  Manage
                </Link>
              </div>
              <div className="text-[11px] text-vamTextSecondary space-y-1 leading-relaxed">
                <p>Created: <span className="text-white/80">{user?.createdAt || '2026-01-01'}</span></p>
                <p>Renewal Date: <span className="text-white/80">Renewed Monthly</span></p>
              </div>
            </div>

            {/* Change password details */}
            <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
              <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2">
                Change Password
              </h3>
              {passMsg && (
                <p className="text-[10px] text-emerald-400 font-bold">{passMsg}</p>
              )}
              <form onSubmit={handlePasswordChange} className="space-y-3 text-xs">
                <input 
                  type="password"
                  required
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  placeholder="Current Password"
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-vamPrimary"
                />
                <input 
                  type="password"
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="New Password"
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-vamPrimary"
                />
                <button type="submit" className="w-full py-2 bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 rounded transition-all">
                  Update Password
                </button>
              </form>
            </div>

          </div>

        </div>

        {/* ANALYTICS CHARTS SECTION (ChartJS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          
          {/* Watch Time Stats Chart */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
            <h4 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiClock /> Viewing Hours (This Week)
            </h4>
            <div className="aspect-video flex items-center justify-center">
              <Bar data={watchTimeData} options={watchTimeOptions} />
            </div>
          </div>

          {/* Favorite Genre Split Chart */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
            <h4 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiTrendingUp /> Favorite Genres Split (%)
            </h4>
            <div className="aspect-video flex items-center justify-center py-2">
              <Doughnut data={genreData} options={genreOptions} />
            </div>
          </div>

        </div>

        {/* ACTIVITY TIMELINE SECTION */}
        <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
          <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
            <FiActivity /> Activity Timeline
          </h3>
          <div className="space-y-4 text-xs">
            {(!user?.activity || user.activity.length === 0) ? (
              <p className="text-vamTextSecondary">No recent activity logs available.</p>
            ) : (
              user.activity.map((act) => (
                <div key={act.id} className="flex gap-4 items-start border-l border-white/10 pl-4 relative ml-2">
                  {/* Circle locator dot */}
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-vamPrimary border border-vamBackground"></span>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-white/90">{act.detail}</p>
                    <p className="text-[10px] text-white/30">{act.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* DANGER AREA PANEL */}
        <div className="p-6 bg-red-500/5 rounded-2xl border border-red-500/10 space-y-4 shadow-xl">
          <h3 className="font-bold text-sm uppercase text-red-400 tracking-wide border-b border-red-500/15 pb-2 flex items-center gap-2">
            <FiTrash2 /> Danger Zone
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-white/90">Delete Account Permanently</h4>
              <p className="text-[11px] text-vamTextSecondary">This will wipe out all user watch states, playlists, subscription details and profile attributes.</p>
            </div>
            <button 
              onClick={handleDeleteAccount}
              className="px-5 py-2.5 bg-red-600/80 hover:bg-red-700 text-white font-bold rounded-lg text-xs hover:scale-105 active:scale-100 transition-all flex items-center gap-1.5"
            >
              <FiTrash2 /> Delete Account
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
