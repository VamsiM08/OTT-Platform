import React, { useState, useEffect } from 'react';
import { tmdb } from '../api/tmdb';
import MovieCard from '../components/shared/MovieCard';
import { FiTrendingUp } from 'react-icons/fi';

export const Trending = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trendType, setTrendType] = useState('movie'); // movie, tv

  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      try {
        const results = await tmdb.getTrending(trendType, 'week');
        setTrending(results);
      } catch (err) {
        console.error("Failed to load trending items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, [trendType]);

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3 flex items-center gap-2">
              <FiTrendingUp /> Trending Content
            </h2>
            <p className="text-xs text-vamTextSecondary">The most popular movies and TV shows watched on VamStream this week.</p>
          </div>

          {/* Toggle Type buttons */}
          <div className="flex gap-2 bg-white/5 border border-white/10 p-1 rounded-lg w-fit text-xs font-semibold self-end sm:self-auto">
            <button 
              onClick={() => setTrendType('movie')}
              className={`px-4 py-1.5 rounded-md transition-colors ${
                trendType === 'movie' ? 'bg-vamPrimary text-white shadow' : 'text-vamTextSecondary hover:text-white'
              }`}
            >
              Trending Movies
            </button>
            <button 
              onClick={() => setTrendType('tv')}
              className={`px-4 py-1.5 rounded-md transition-colors ${
                trendType === 'tv' ? 'bg-vamPrimary text-white shadow' : 'text-vamTextSecondary hover:text-white'
              }`}
            >
              Trending TV Shows
            </button>
          </div>
        </div>

        {/* Trending Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-36 sm:w-44 md:w-52 h-64 bg-vamCard rounded-lg shimmer-loader"></div>
            ))}
          </div>
        ) : trending.length === 0 ? (
          <p className="text-center text-xs text-vamTextSecondary py-20">No trending content found.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {trending.map((item) => (
              <MovieCard key={item.id} movie={{ ...item, media_type: trendType }} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Trending;
