import React, { useState, useEffect } from 'react';
import { tmdb } from '../api/tmdb';
import { MOCK_GENRES } from '../api/mockData';
import MovieCard from '../components/shared/MovieCard';
import { motion } from 'framer-motion';

export const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState(''); // Empty represents All

  // Fetch only movie genres
  const movieGenres = MOCK_GENRES.filter(g => g.id < 10000);

  useEffect(() => {
    const fetchMoviesData = async () => {
      setLoading(true);
      try {
        if (selectedGenre) {
          const results = await tmdb.discoverByGenre(selectedGenre, 'movie');
          setMovies(results);
        } else {
          const results = await tmdb.getPopular('movie');
          setMovies(results);
        }
      } catch (err) {
        console.error("Failed to load movies:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMoviesData();
  }, [selectedGenre]);

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            Movies
          </h2>
          <p className="text-xs text-vamTextSecondary">Explore featured blockbuster movies and genre collections.</p>
        </div>

        {/* Genre Chips Row */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setSelectedGenre('')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedGenre === '' 
                ? 'bg-vamPrimary border-vamPrimary text-white glow-primary' 
                : 'bg-white/5 border-white/10 text-vamTextSecondary hover:text-white'
            }`}
          >
            All Movies
          </button>
          {movieGenres.map((g) => (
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

        {/* Movies Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-36 sm:w-44 md:w-52 h-64 bg-vamCard rounded-lg shimmer-loader"></div>
            ))}
          </div>
        ) : movies.length === 0 ? (
          <p className="text-center text-xs text-vamTextSecondary py-20">No movies found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={{ ...movie, media_type: 'movie' }} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Movies;
