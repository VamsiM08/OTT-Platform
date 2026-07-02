import React, { useState, useEffect } from 'react';
import { tmdb } from '../api/tmdb';
import { MOCK_GENRES } from '../api/mockData';
import MovieCard from '../components/shared/MovieCard';
import { FiSearch, FiMic, FiSliders, FiTrash2, FiVolume2 } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter States
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity'); // popularity, rating, date

  // Voice Search simulation state
  const [isListening, setIsListening] = useState(false);

  // Fetch live search results
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        if (query.trim() === '') {
          // If no query, show popular/trending results as default view
          const popular = await tmdb.getPopular('movie');
          setResults(popular);
        } else {
          const searchRes = await tmdb.search(query);
          setResults(searchRes);
        }
      } catch (err) {
        console.error("Search failed:", err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Apply filters and sorting on search results
  useEffect(() => {
    let temp = [...results];

    // Filter by genre
    if (selectedGenre) {
      const genreId = parseInt(selectedGenre, 10);
      temp = temp.filter(item => item.genre_ids?.includes(genreId));
    }

    // Filter by language
    if (selectedLanguage) {
      temp = temp.filter(item => item.original_language === selectedLanguage);
    }

    // Filter by year
    if (selectedYear) {
      temp = temp.filter(item => {
        const releaseYear = item.release_date?.split('-')[0] || item.first_air_date?.split('-')[0];
        return releaseYear === selectedYear;
      });
    }

    // Filter by rating
    if (minRating > 0) {
      temp = temp.filter(item => (item.vote_average || 0) >= minRating);
    }

    // Apply sorting
    if (sortBy === 'popularity') {
      temp.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    } else if (sortBy === 'rating') {
      temp.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
    } else if (sortBy === 'date') {
      temp.sort((a, b) => {
        const dateA = new Date(a.release_date || a.first_air_date || 0);
        const dateB = new Date(b.release_date || b.first_air_date || 0);
        return dateB - dateA;
      });
    }

    setFilteredResults(temp);
  }, [results, selectedGenre, selectedLanguage, selectedYear, minRating, sortBy]);

  // Simulate Voice Search
  const startVoiceSearch = () => {
    setIsListening(true);
    // Simulate hearing voice prompts
    setTimeout(() => {
      setIsListening(false);
      const voicePrompts = ["Sintel", "Anime", "Tears of Steel", "Sci-Fi", "Comedy"];
      const randomPrompt = voicePrompts[Math.floor(Math.random() * voicePrompts.length)];
      setQuery(randomPrompt);
    }, 2000);
  };

  const handleResetFilters = () => {
    setSelectedGenre('');
    setSelectedLanguage('');
    setSelectedYear('');
    setMinRating(0);
    setSortBy('popularity');
  };

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            Search Content
          </h2>
          <p className="text-xs text-vamTextSecondary">Search VamStream's catalog of movies, shows, and originals.</p>
        </div>

        {/* Input & Microphone Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          
          {/* Main Search Input */}
          <div className="relative w-full md:flex-grow">
            <FiSearch className="absolute left-4 top-4 text-white/40" size={18} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by titles, taglines, or descriptions..." 
              className="w-full bg-vamCard border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-all text-white placeholder-white/30"
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            {/* Voice Search button */}
            <button 
              onClick={startVoiceSearch}
              className="px-4 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-vamSecondary flex items-center justify-center gap-2 flex-1 md:flex-initial transition-all"
              title="Voice Search"
            >
              <FiMic size={18} />
              <span className="text-xs font-semibold md:hidden">Voice Search</span>
            </button>

            {/* Toggle Filters button */}
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-3 border rounded-xl flex items-center justify-center gap-2 flex-1 md:flex-initial transition-all ${
                showFilters 
                  ? 'bg-vamPrimary border-vamPrimary text-white glow-primary' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
              }`}
            >
              <FiSliders size={18} />
              <span className="text-xs font-semibold">Filters</span>
            </button>
          </div>
        </div>

        {/* VOICE LISTENING DIALOG MODAL */}
        <AnimatePresence>
          {isListening && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-vamCard p-8 rounded-2xl border border-white/10 flex flex-col items-center gap-6 shadow-2xl text-center"
              >
                <div className="relative">
                  {/* Wave ripple animation around microphone */}
                  <span className="absolute inset-0 rounded-full bg-vamSecondary/30 animate-ping"></span>
                  <div className="w-16 h-16 bg-vamSecondary rounded-full flex items-center justify-center text-white relative z-10 glow-secondary">
                    <FiMic size={28} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <p className="text-md font-bold">Listening...</p>
                  <p className="text-xs text-vamTextSecondary">Try saying "Sintel" or "Anime Series"</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FILTER BAR DROPDOWN */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-5 bg-vamCard rounded-xl border border-white/10 grid grid-cols-2 md:grid-cols-5 gap-4 text-xs">
                
                {/* Genre Selector */}
                <div className="space-y-1.5 col-span-2 md:col-span-1">
                  <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Genre</label>
                  <select 
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white/90 focus:outline-none focus:border-vamPrimary"
                  >
                    <option value="" className="bg-vamCard">All Genres</option>
                    {MOCK_GENRES.map((g) => (
                      <option key={g.id} value={g.id} className="bg-vamCard">{g.name}</option>
                    ))}
                  </select>
                </div>

                {/* Language Selector */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Language</label>
                  <select 
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white/90 focus:outline-none focus:border-vamPrimary"
                  >
                    <option value="" className="bg-vamCard">All Languages</option>
                    <option value="en" className="bg-vamCard">English</option>
                    <option value="ja" className="bg-vamCard">Japanese</option>
                    <option value="es" className="bg-vamCard">Spanish</option>
                  </select>
                </div>

                {/* Year input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Release Year</label>
                  <input 
                    type="number"
                    min="1990"
                    max="2027"
                    placeholder="YYYY"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-white/90 focus:outline-none focus:border-vamPrimary"
                  />
                </div>

                {/* Minimum Rating */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Min Rating ({minRating})</label>
                  <input 
                    type="range"
                    min="0"
                    max="9.5"
                    step="0.5"
                    value={minRating}
                    onChange={(e) => setMinRating(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded appearance-none cursor-pointer accent-vamPrimary mt-3.5"
                  />
                </div>

                {/* Sorting */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Sort By</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white/90 focus:outline-none focus:border-vamPrimary"
                  >
                    <option value="popularity" className="bg-vamCard">Popularity</option>
                    <option value="rating" className="bg-vamCard">Top Rated</option>
                    <option value="date" className="bg-vamCard">New Releases</option>
                  </select>
                </div>

                {/* Reset button */}
                <div className="col-span-2 md:col-span-5 flex justify-end">
                  <button 
                    onClick={handleResetFilters}
                    className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-[10px] font-bold tracking-wider uppercase border border-white/10 rounded flex items-center gap-1.5 text-red-400"
                  >
                    <FiTrash2 size={12} /> Clear Filters
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* RESULTS GRID DISPLAY */}
        <div>
          {loading ? (
            <div className="flex flex-wrap gap-4 justify-start">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-36 sm:w-44 md:w-52 h-64 bg-vamCard rounded-lg shimmer-loader"></div>
              ))}
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-24 text-center space-y-3">
              <p className="text-base text-vamTextSecondary">No movies or series match your search filters.</p>
              <button 
                onClick={() => { setQuery(''); handleResetFilters(); }} 
                className="px-5 py-2 bg-vamPrimary rounded text-xs font-semibold"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-sm uppercase text-vamTextSecondary tracking-wider font-semibold">
                Search Results ({filteredResults.length})
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
                {filteredResults.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Search;
