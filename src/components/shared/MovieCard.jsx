import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist } from '../../redux/slices/watchlistSlice';
import { toggleFavorite } from '../../redux/slices/favoritesSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck, FiHeart, FiShare2, FiInfo, FiStar } from 'react-icons/fi';
import { getImagePath } from '../../api/tmdb';

export const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const watchlistItems = useSelector(state => state.watchlist.items);
  const favoriteItems = useSelector(state => state.favorites.items);

  const isAddedToWatchlist = watchlistItems.some(item => item.id === movie.id);
  const isFavorite = favoriteItems.some(item => item.id === movie.id);

  const handleWatchlist = (e) => {
    e.stopPropagation();
    if (isAddedToWatchlist) {
      dispatch(removeFromWatchlist(movie.id));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(movie));
  };

  const handleShare = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/${movie.media_type || 'movie'}/${movie.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const posterSrc = getImagePath(movie.poster_path, 'w500');
  const backdropSrc = getImagePath(movie.backdrop_path, 'w780');

  return (
    <div 
      className="relative flex-shrink-0 w-36 sm:w-44 md:w-52 rounded-lg cursor-pointer select-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/${movie.media_type || 'movie'}/${movie.id}`)}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden bg-vamCard border border-white/5 shadow-md transition-all duration-300 group-hover:scale-95 group-hover:opacity-0">
        <img 
          src={posterSrc || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=500&q=80'} 
          alt={movie.title || movie.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {movie.vote_average && (
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-xs text-[10px] font-bold rounded flex items-center gap-0.5 border border-white/10">
            <FiStar size={10} className="text-vamHighlight fill-vamHighlight" />
            <span>{Number(movie.vote_average).toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Expanded Quick Preview on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1.08, y: -20 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-0 left-0 right-0 z-30 bg-vamCard rounded-xl overflow-hidden shadow-2xl border border-white/10 glow-primary"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Backdrop Banner */}
            <div 
              className="relative aspect-[16/10] w-full bg-cover bg-center cursor-pointer"
              style={{ backgroundImage: `url(${backdropSrc || posterSrc})` }}
              onClick={() => navigate(`/${movie.media_type || 'movie'}/${movie.id}`)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-vamCard via-black/30 to-transparent"></div>
              
              {/* Play Shortcut */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/40">
                <button 
                  onClick={() => navigate(`/watch/${movie.id}`)}
                  className="w-12 h-12 rounded-full bg-vamPrimary text-white flex items-center justify-center glow-primary transform hover:scale-110 transition-transform"
                >
                  <FiPlay size={20} className="fill-white ml-0.5" />
                </button>
              </div>
            </div>

            {/* Quick Details content */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center gap-2">
                <h4 className="font-bold text-xs sm:text-sm truncate w-9/12 text-white/95" title={movie.title || movie.name}>
                  {movie.title || movie.name}
                </h4>
                <div className="flex items-center gap-0.5 text-xs font-semibold text-vamHighlight">
                  <FiStar size={12} className="fill-vamHighlight" />
                  <span>{Number(movie.vote_average || 0).toFixed(1)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => navigate(`/watch/${movie.id}`)}
                  className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:bg-vamSecondary hover:text-white transition-colors"
                  title="Play Movie"
                >
                  <FiPlay size={12} className="fill-current ml-0.5" />
                </button>
                <button 
                  onClick={handleWatchlist}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  title={isAddedToWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                >
                  {isAddedToWatchlist ? <FiCheck size={12} className="text-vamSecondary" /> : <FiPlus size={12} />}
                </button>
                <button 
                  onClick={handleFavorite}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  title="Favorite"
                >
                  <FiHeart size={12} className={isFavorite ? "fill-vamPrimary text-vamPrimary" : ""} />
                </button>
                <button 
                  onClick={handleShare}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors relative"
                  title="Share"
                >
                  <FiShare2 size={12} />
                  {copied && (
                    <span className="absolute -top-7 left-1/2 transform -translate-x-1/2 px-1.5 py-0.5 bg-black text-[9px] rounded border border-white/10 whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
                <button 
                  onClick={() => navigate(`/${movie.media_type || 'movie'}/${movie.id}`)}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors ml-auto"
                  title="More Details"
                >
                  <FiInfo size={12} />
                </button>
              </div>

              {/* Genre / Release Info */}
              <div className="flex flex-wrap gap-1 text-[9px] text-vamTextSecondary">
                <span>{movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}</span>
                <span>•</span>
                <span>{movie.genres ? movie.genres[0] : (movie.genre_ids ? 'Movie' : '')}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MovieCard;
