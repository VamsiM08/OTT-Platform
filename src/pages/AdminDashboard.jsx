import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_MOVIES, MOCK_GENRES } from '../api/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiShield, FiUsers, FiFilm, FiDollarSign, FiPlus, 
  FiTrash2, FiEdit2, FiCheck, FiX, FiActivity, FiTrendingUp 
} from 'react-icons/fi';

// Chart.js imports
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend
);

export const AdminDashboard = () => {
  const { user } = useAuth();

  // Mock Admin States
  const [moviesList, setMoviesList] = useState(MOCK_MOVIES);
  const [usersList, setUsersList] = useState([
    { uid: 'mock-user-123', email: 'user@vamstream.com', displayName: 'Vamsi Streamer', role: 'user', membership: 'Premium' },
    { uid: 'mock-admin-999', email: 'admin@vamstream.com', displayName: 'Vamsi Admin', role: 'admin', membership: 'Premium' },
    { uid: 'mock-user-456', email: 'guest@vamstream.com', displayName: 'Jane Guest', role: 'user', membership: 'Free' }
  ]);

  // Upload Movie Modal states
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newOverview, setNewOverview] = useState('');
  const [newGenre, setNewGenre] = useState(16); // Default Anime/Animation
  const [newBackdrop, setNewBackdrop] = useState('');
  const [newPoster, setNewPoster] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  
  // Alert
  const [alertMsg, setAlertMsg] = useState('');

  // Handle film addition
  const handleUploadMovieSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOverview.trim()) return;

    const newMovie = {
      id: Date.now(),
      title: newTitle,
      tagline: 'VamStream Admin Uploaded title',
      overview: newOverview,
      backdrop_path: newBackdrop || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80',
      poster_path: newPoster || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80',
      genre_ids: [parseInt(newGenre, 10)],
      genres: [MOCK_GENRES.find(g => g.id === parseInt(newGenre, 10))?.name || 'Animation'],
      release_date: new Date().toISOString().split('T')[0],
      runtime: 90,
      vote_average: 8.0,
      vote_count: 1,
      media_type: 'movie',
      video_url: newVideoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
    };

    // Push into state and also write back into our live MOCK_MOVIES cache (for demo testing persistence!)
    MOCK_MOVIES.unshift(newMovie);
    setMoviesList(prev => [newMovie, ...prev]);

    // Reset Form
    setNewTitle('');
    setNewOverview('');
    setNewBackdrop('');
    setNewPoster('');
    setNewVideoUrl('');
    setIsUploadOpen(false);

    setAlertMsg("✨ Movie uploaded successfully! Renders on Home lists.");
    setTimeout(() => setAlertMsg(''), 4000);
  };

  // Delete film
  const handleDeleteMovie = (id) => {
    if (!window.confirm("Are you sure you want to delete this film from the registry?")) return;
    
    // Remove from local screen lists and cache
    const idx = MOCK_MOVIES.findIndex(m => m.id === id);
    if (idx !== -1) MOCK_MOVIES.splice(idx, 1);

    setMoviesList(prev => prev.filter(m => m.id !== id));
    setAlertMsg("❌ Movie deleted from catalog.");
    setTimeout(() => setAlertMsg(''), 4000);
  };

  // Toggle user permissions
  const handleToggleRole = (uid) => {
    setUsersList(prev => prev.map(u => {
      if (u.uid === uid) {
        const nextRole = u.role === 'admin' ? 'user' : 'admin';
        return { ...u, role: nextRole };
      }
      return u;
    }));
  };

  // Line Chart of Revenue trends (Simulated Monthly)
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Gross Platform Revenue ($)',
        data: [12000, 18500, 24000, 31000, 48000, 62000],
        borderColor: '#00C2FF',
        backgroundColor: 'rgba(0,194,255,0.1)',
        tension: 0.35,
        fill: true
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#B0B3C1' } }
    },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#B0B3C1' } },
      x: { grid: { display: false }, ticks: { color: '#B0B3C1' } }
    }
  };

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3 text-red-500 flex items-center gap-2">
              <FiShield /> Curators Admin Dashboard
            </h2>
            <p className="text-xs text-vamTextSecondary">Monitor platform revenue, adjust user permissions, and upload media catalogs.</p>
          </div>

          <button 
            onClick={() => setIsUploadOpen(true)}
            className="px-5 py-2.5 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 glow-primary transition-all duration-300 self-end sm:self-auto"
          >
            <FiPlus size={16} />
            <span>Upload New Movie</span>
          </button>
        </div>

        {alertMsg && (
          <div className="p-3 bg-white/5 border border-white/10 text-vamSecondary text-xs rounded-xl">
            {alertMsg}
          </div>
        )}

        {/* ADMIN AGGREGATE SUMMARY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-vamSecondary/15 text-vamSecondary rounded-lg flex items-center justify-center">
              <FiDollarSign size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Monthly Revenue</p>
              <p className="text-lg font-bold">$62,000</p>
            </div>
          </div>

          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-vamPrimary/15 text-vamPrimary rounded-lg flex items-center justify-center">
              <FiUsers size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Subscribers Count</p>
              <p className="text-lg font-bold">14,240</p>
            </div>
          </div>

          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/15 text-purple-400 rounded-lg flex items-center justify-center">
              <FiFilm size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Catalog Assets</p>
              <p className="text-lg font-bold">{moviesList.length} Titles</p>
            </div>
          </div>

          <div className="p-5 bg-vamCard rounded-xl border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/15 text-emerald-400 rounded-lg flex items-center justify-center">
              <FiActivity size={22} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-vamTextSecondary">Daily Active Sessions</p>
              <p className="text-lg font-bold">4,120</p>
            </div>
          </div>
        </div>

        {/* REVENUE LINE CHART */}
        <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
          <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
            <FiTrendingUp /> Gross Revenue Growth (YTD)
          </h3>
          <div className="aspect-[21/9] max-h-72 flex items-center justify-center">
            <Line data={revenueData} options={chartOptions} />
          </div>
        </div>

        {/* FILM CATALOG & USER MANAGEMENT TABLES ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Film Catalog table */}
          <div className="lg:col-span-2 p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiFilm /> Active Catalog Registry
            </h3>
            
            <div className="overflow-x-auto max-h-80 overflow-y-auto pr-1">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0b0b0f] text-[10px] uppercase text-vamTextSecondary sticky top-0">
                  <tr>
                    <th className="p-3">Title</th>
                    <th className="p-3">Genre</th>
                    <th className="p-3">Rating</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-vamTextSecondary">
                  {moviesList.map((m) => (
                    <tr key={m.id} className="hover:bg-white/[0.01]">
                      <td className="p-3 font-semibold text-white/90 truncate max-w-[150px]">{m.title || m.name}</td>
                      <td className="p-3">{m.genres?.[0] || 'Original'}</td>
                      <td className="p-3 text-vamHighlight font-bold">{Number(m.vote_average || 0).toFixed(1)}</td>
                      <td className="p-3 text-right">
                        <button 
                          onClick={() => handleDeleteMovie(m.id)}
                          className="p-1.5 hover:bg-red-500/10 rounded text-red-400 hover:text-red-300"
                          title="Remove Title"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* User management list */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-xl">
            <h3 className="font-bold text-sm uppercase text-white/95 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiUsers /> Account Permissions
            </h3>

            <div className="space-y-4 text-xs">
              {usersList.map((u) => (
                <div key={u.uid} className="flex justify-between items-center p-3 bg-white/5 border border-white/5 rounded-xl">
                  <div className="space-y-0.5 truncate max-w-[120px]">
                    <p className="font-bold truncate text-white/95">{u.displayName}</p>
                    <p className="text-[10px] text-vamTextSecondary truncate">{u.email}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleToggleRole(u.uid)}
                      className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider border transition-all ${
                        u.role === 'admin' 
                          ? 'bg-vamPrimary/15 border-vamPrimary/30 text-vamPrimary' 
                          : 'bg-white/5 border-white/10 text-vamTextSecondary hover:text-white'
                      }`}
                    >
                      {u.role}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* UPLOAD FILM MODAL DIALOG */}
        <AnimatePresence>
          {isUploadOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-lg glassmorphism rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl relative border border-white/10"
              >
                <button 
                  onClick={() => setIsUploadOpen(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  <FiX size={18} />
                </button>

                <div className="text-center">
                  <h3 className="text-lg font-bold">Upload Media Asset</h3>
                  <p className="text-xs text-vamTextSecondary">Input film details to index it into the catalog database.</p>
                </div>

                <form onSubmit={handleUploadMovieSubmit} className="space-y-4 text-xs">
                  {/* Title */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Movie Title</label>
                    <input 
                      type="text" 
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="E.g. Sintel Part II"
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                    />
                  </div>

                  {/* Overview */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Overview description</label>
                    <textarea 
                      rows={3}
                      required
                      value={newOverview}
                      onChange={(e) => setNewOverview(e.target.value)}
                      placeholder="Write film details here..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary resize-none"
                    />
                  </div>

                  {/* Backdrop, Poster links */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Backdrop Image URL</label>
                      <input 
                        type="text" 
                        value={newBackdrop}
                        onChange={(e) => setNewBackdrop(e.target.value)}
                        placeholder="https://unsplash..."
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Poster Image URL</label>
                      <input 
                        type="text" 
                        value={newPoster}
                        onChange={(e) => setNewPoster(e.target.value)}
                        placeholder="https://unsplash..."
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                      />
                    </div>
                  </div>

                  {/* Video URL & Category select */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Genre Category</label>
                      <select 
                        value={newGenre}
                        onChange={(e) => setNewGenre(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded px-2 py-2 text-white focus:outline-none focus:border-vamPrimary"
                      >
                        {MOCK_GENRES.map((g) => (
                          <option key={g.id} value={g.id} className="bg-zinc-950">{g.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Streaming MP4/HLS URL</label>
                      <input 
                        type="text" 
                        value={newVideoUrl}
                        onChange={(e) => setNewVideoUrl(e.target.value)}
                        placeholder="https://commondatastorage..."
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                      />
                    </div>
                  </div>

                  {/* Complete button */}
                  <button 
                    type="submit"
                    className="w-full py-3 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded-lg glow-primary hover:scale-[1.02] active:scale-100 transition-all"
                  >
                    Upload Asset
                  </button>

                </form>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AdminDashboard;
