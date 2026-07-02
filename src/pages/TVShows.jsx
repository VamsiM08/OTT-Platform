import React, { useState, useEffect } from 'react';
import { tmdb } from '../api/tmdb';
import { MOCK_GENRES } from '../api/mockData';
import MovieCard from '../components/shared/MovieCard';

export const TVShows = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState('');

  // Filter TV relevant genres
  const tvGenres = MOCK_GENRES.filter(g => g.id === 18 || g.id === 14 || g.id === 35 || g.id === 16 || g.id === 10001);

  useEffect(() => {
    const fetchTVData = async () => {
      setLoading(true);
      try {
        if (selectedGenre) {
          const results = await tmdb.discoverByGenre(selectedGenre, 'tv');
          setShows(results);
        } else {
          const results = await tmdb.getPopular('tv');
          setShows(results);
        }
      } catch (err) {
        console.error("Failed to load TV shows:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTVData();
  }, [selectedGenre]);

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            TV Shows
          </h2>
          <p className="text-xs text-vamTextSecondary">Binge-worthy drama series, comedy shows, and trending animation.</p>
        </div>

        {/* Genre Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setSelectedGenre('')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedGenre === '' 
                ? 'bg-vamPrimary border-vamPrimary text-white glow-primary' 
                : 'bg-white/5 border-white/10 text-vamTextSecondary hover:text-white'
            }`}
          >
            All TV Shows
          </button>
          {tvGenres.map((g) => (
            <button 
              key={g.id}
              onClick={() => setSelectedGenre(g.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedGenre === g.id 
                  ? 'bg-vamPrimary border-vamPrimary text-white glow-primary' 
                  : 'bg-white/5 border-white/10 text-vamTextSecondary hover:text-white'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* TV Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-36 sm:w-44 md:w-52 h-64 bg-vamCard rounded-lg shimmer-loader"></div>
            ))}
          </div>
        ) : shows.length === 0 ? (
          <p className="text-center text-xs text-vamTextSecondary py-20">No series found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {shows.map((show) => (
              <MovieCard key={show.id} movie={{ ...show, media_type: 'tv' }} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default TVShows;
