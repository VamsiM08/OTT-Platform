import React, { useState, useEffect } from 'react';
import { tmdb } from '../api/tmdb';
import MovieCard from '../components/shared/MovieCard';

export const Originals = () => {
  const [originals, setOriginals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOriginals = async () => {
      setLoading(true);
      try {
        // Genre ID 10000 corresponds to Originals in mock database
        const results = await tmdb.discoverByGenre(10000, 'movie');
        setOriginals(results);
      } catch (err) {
        console.error("Failed to load VamStream originals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOriginals();
  }, []);

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            VamStream Originals
          </h2>
          <p className="text-xs text-vamTextSecondary">Exclusive cinematic masterpieces and series, available only on VamStream.</p>
        </div>

        {/* Originals Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-36 sm:w-44 md:w-52 h-64 bg-vamCard rounded-lg shimmer-loader"></div>
            ))}
          </div>
        ) : originals.length === 0 ? (
          <p className="text-center text-xs text-vamTextSecondary py-20">No originals indexed yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {originals.map((movie) => (
              <MovieCard key={movie.id} movie={{ ...movie, media_type: 'movie' }} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Originals;
