import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist } from '../../redux/slices/watchlistSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck, FiInfo, FiStar, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { getImagePath } from '../../api/tmdb';

export const Hero = ({ movies = [], loading = false }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);

  const watchlistItems = useSelector(state => state.watchlist.items);

  // Cycle through top 4 movies every 12 seconds
  useEffect(() => {
    if (movies.length <= 1) return;
    const interval = setInterval(() => {
      setShowVideo(false);
      setCurrentIndex((prev) => (prev + 1) % Math.min(movies.length, 4));
    }, 12000);
    return () => clearInterval(interval);
  }, [movies]);

  // Delay video trailer playback by 1.5 seconds on slide change
  useEffect(() => {
    setShowVideo(false);
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  if (loading || movies.length === 0) {
    return (
      <div className="w-full h-[70vh] md:h-[85vh] bg-zinc-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-vamPrimary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const currentMovie = movies[currentIndex];
  const isAddedToWatchlist = watchlistItems.some(item => item.id === currentMovie.id);

  const handleWatchlist = () => {
    if (isAddedToWatchlist) {
      dispatch(removeFromWatchlist(currentMovie.id));
    } else {
      dispatch(addToWatchlist(currentMovie));
    }
  };

  const backdropSrc = getImagePath(currentMovie.backdrop_path, 'original');

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] lg:h-[95vh] bg-vamBackground overflow-hidden border-b border-white/5">
      
      {/* Background Media Container */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full"
        >
          {showVideo && currentMovie.video_url ? (
            <div className="absolute inset-0 w-full h-full">
              <video 
                src={currentMovie.video_url}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover scale-[1.05]"
              />
              {/* Mute toggle button */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="absolute bottom-28 md:bottom-36 right-8 z-30 w-10 h-10 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                {isMuted ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
              </button>
            </div>
          ) : (
            <div 
              className="w-full h-full bg-cover bg-center transition-all duration-700 transform scale-100"
              style={{ backgroundImage: `url(${backdropSrc})` }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Luxury Gradient Overlay - Vignette and Floor */}
      <div className="absolute inset-0 z-10 gradient-overlay-hero"></div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 right-8 z-20 flex gap-2">
        {movies.slice(0, 4).map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-6 bg-vamPrimary' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Floating Info Card */}
      <div className="absolute left-4 md:left-8 bottom-16 md:bottom-24 max-w-2xl z-20 px-4 md:px-0">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-4"
        >
          {/* Tagline or category */}
          <span className="px-3 py-1 bg-vamPrimary/25 border border-vamPrimary/40 text-vamPrimary text-xs font-bold rounded-full tracking-wider uppercase inline-block">
            {currentMovie.media_type === 'tv' ? 'Featured Series' : 'Featured Movie'}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg leading-tight uppercase">
            {currentMovie.title || currentMovie.name}
          </h1>

          {/* Rating, Runtime, Genre */}
          <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold text-white/95">
            <div className="flex items-center gap-1 text-vamHighlight">
              <FiStar size={14} className="fill-vamHighlight" />
              <span>{Number(currentMovie.vote_average || 0).toFixed(1)}</span>
            </div>
            <span>•</span>
            <span>{currentMovie.release_date?.split('-')[0] || currentMovie.first_air_date?.split('-')[0]}</span>
            <span>•</span>
            <span>{currentMovie.runtime ? `${currentMovie.runtime} min` : '1 Season'}</span>
            <span>•</span>
            <span className="text-vamSecondary">{currentMovie.genres?.join(', ') || 'Original'}</span>
          </div>

          {/* Overview */}
          <p className="text-sm md:text-base text-vamTextSecondary max-w-lg leading-relaxed drop-shadow line-clamp-3 md:line-clamp-4">
            {currentMovie.overview}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3.5 pt-2">
            <button 
              onClick={() => navigate(`/watch/${currentMovie.id}`)}
              className="px-6 md:px-8 py-3 bg-white hover:bg-vamSecondary text-black hover:text-white text-sm font-bold rounded-lg flex items-center gap-2.5 transition-all duration-300 transform hover:scale-105 shadow-lg active:scale-100"
            >
              <FiPlay size={16} className="fill-current ml-0.5" />
              <span>Play Now</span>
            </button>

            <button 
              onClick={handleWatchlist}
              className="px-5 md:px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg flex items-center gap-2 border border-white/10 transition-colors"
            >
              {isAddedToWatchlist ? (
                <>
                  <FiCheck size={16} className="text-vamSecondary" />
                  <span>My List</span>
                </>
              ) : (
                <>
                  <FiPlus size={16} />
                  <span>My List</span>
                </>
              )}
            </button>

            <button 
              onClick={() => navigate(`/${currentMovie.media_type || 'movie'}/${currentMovie.id}`)}
              className="px-5 md:px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg flex items-center gap-2 border border-white/10 transition-colors"
            >
              <FiInfo size={16} />
              <span>More Info</span>
            </button>
          </div>

        </motion.div>
      </div>

    </div>
  );
};

export default Hero;
