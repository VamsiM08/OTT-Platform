import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist } from '../redux/slices/watchlistSlice';
import { toggleFavorite } from '../redux/slices/favoritesSlice';
import { tmdb, getImagePath } from '../api/tmdb';
import MovieRow from '../components/shared/MovieRow';
import { motion } from 'framer-motion';
import { FiPlay, FiPlus, FiCheck, FiHeart, FiShare2, FiStar, FiClock, FiCalendar, FiDollarSign, FiMessageSquare } from 'react-icons/fi';

export const MovieDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Resolve mediaType from route path (e.g. /movie/:id or /tv/:id)
  const mediaType = location.pathname.includes('/tv/') ? 'tv' : 'movie';

  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Review Form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [customReviews, setCustomReviews] = useState([]);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const watchlistItems = useSelector(state => state.watchlist.items);
  const favoriteItems = useSelector(state => state.favorites.items);

  const isAddedToWatchlist = movie ? watchlistItems.some(item => item.id === movie.id) : false;
  const isFavorite = movie ? favoriteItems.some(item => item.id === movie.id) : false;

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const details = await tmdb.getDetails(id, mediaType);
        setMovie(details);
        setCustomReviews(details.reviews || []);

        const similarList = await tmdb.getSimilar(id, mediaType);
        setSimilar(similarList);
      } catch (err) {
        console.error("Failed to load details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
    setReviewSubmitted(false);
  }, [id, mediaType]);

  const handleWatchlist = () => {
    if (!movie) return;
    if (isAddedToWatchlist) {
      dispatch(removeFromWatchlist(movie.id));
    } else {
      dispatch(addToWatchlist({ ...movie, media_type: mediaType }));
    }
  };

  const handleFavorite = () => {
    if (!movie) return;
    dispatch(toggleFavorite({ ...movie, media_type: mediaType }));
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewText.trim()) return;

    const newReview = {
      author: reviewAuthor,
      content: reviewText,
      rating: reviewRating,
      timestamp: 'Just now'
    };

    setCustomReviews(prev => [newReview, ...prev]);
    setReviewAuthor('');
    setReviewText('');
    setReviewRating(5);
    setReviewSubmitted(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-vamBackground flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-vamPrimary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-vamBackground flex flex-col items-center justify-center gap-4">
        <p className="text-vamTextSecondary">Content details could not be found.</p>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-vamPrimary rounded">Go Home</button>
      </div>
    );
  }

  const backdropSrc = getImagePath(movie.backdrop_path, 'original');
  const posterSrc = getImagePath(movie.poster_path, 'w500');

  // Find director
  const director = movie.crew?.find(c => c.job === 'Director')?.name || movie.director || 'Unknown Director';
  const producer = movie.crew?.find(c => c.job === 'Producer')?.name || movie.producer || 'Unknown Producer';

  return (
    <div className="bg-vamBackground min-h-screen pb-16 text-white overflow-hidden">
      
      {/* Cinematic Banner Background Header */}
      <div className="relative w-full h-[50vh] md:h-[70vh] bg-cover bg-center border-b border-white/5" style={{ backgroundImage: `url(${backdropSrc})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-vamBackground via-vamBackground/50 to-transparent"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Main Info Layer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-36 md:-mt-52 relative z-10 space-y-12">
        
        {/* Poster & Basic Details Box */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Movie Poster Image overlay */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-48 sm:w-60 md:w-72 rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex-shrink-0 mx-auto md:mx-0 bg-vamCard"
          >
            <img 
              src={posterSrc || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=500&q=80'} 
              alt={movie.title || movie.name} 
              className="w-full object-cover"
            />
          </motion.div>

          {/* Metadata content */}
          <div className="flex-grow space-y-5 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-tight">
              {movie.title || movie.name}
            </h1>
            {movie.tagline && (
              <p className="text-sm md:text-md italic text-vamSecondary font-medium">{movie.tagline}</p>
            )}

            {/* Badges row */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold text-white/90">
              <div className="flex items-center gap-1 text-vamHighlight">
                <FiStar size={14} className="fill-vamHighlight" />
                <span>{Number(movie.vote_average || 0).toFixed(1)} ({movie.vote_count || 100} votes)</span>
              </div>
              <span className="text-white/20">|</span>
              <div className="flex items-center gap-1.5">
                <FiClock size={13} />
                <span>{movie.runtime ? `${movie.runtime} min` : 'N/A'}</span>
              </div>
              <span className="text-white/20">|</span>
              <div className="flex items-center gap-1.5">
                <FiCalendar size={13} />
                <span>{movie.release_date || movie.first_air_date || 'N/A'}</span>
              </div>
              <span className="text-white/20">|</span>
              <span className="px-2 py-0.5 bg-white/10 rounded uppercase text-[10px]">{movie.original_language || 'EN'}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-3">
              <button 
                onClick={() => navigate(`/watch/${movie.id}`)}
                className="px-8 py-3.5 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded-xl flex items-center gap-2.5 glow-primary transition-all hover:scale-105 active:scale-100"
              >
                <FiPlay size={16} className="fill-white ml-0.5" />
                <span>Watch Now</span>
              </button>
              
              <button 
                onClick={handleWatchlist}
                className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
                title="Add to Watchlist"
              >
                {isAddedToWatchlist ? <FiCheck size={18} className="text-vamSecondary" /> : <FiPlus size={18} />}
              </button>

              <button 
                onClick={handleFavorite}
                className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
                title="Favorite"
              >
                <FiHeart size={18} className={isFavorite ? "fill-vamPrimary text-vamPrimary" : ""} />
              </button>

              <button 
                onClick={handleShare}
                className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors relative"
                title="Share"
              >
                <FiShare2 size={18} />
                {copied && (
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black text-[10px] rounded border border-white/10 whitespace-nowrap">
                    Link copied!
                  </span>
                )}
              </button>
            </div>

            {/* Overview */}
            <div className="space-y-2 text-left pt-2">
              <h3 className="font-bold text-sm uppercase text-white/80 tracking-wider">Overview</h3>
              <p className="text-sm md:text-base text-vamTextSecondary leading-relaxed max-w-3xl">
                {movie.overview}
              </p>
            </div>

            {/* Details Table Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left border-t border-white/5 pt-5 mt-2">
              <div>
                <p className="text-[10px] uppercase text-vamTextSecondary">Director</p>
                <p className="text-xs font-semibold text-white/90">{director}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-vamTextSecondary">Producer</p>
                <p className="text-xs font-semibold text-white/90">{producer}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-vamTextSecondary">Budget</p>
                <p className="text-xs font-semibold text-white/90">{movie.budget || 'N/A'}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-vamTextSecondary">Revenue</p>
                <p className="text-xs font-semibold text-white/90">{movie.revenue || 'N/A'}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Cast & Crew Carousel row */}
        {movie.cast && movie.cast.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold tracking-tight border-l-4 border-vamPrimary pl-2.5">
              Starring Cast
            </h3>
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
              {movie.cast.map((actor, idx) => (
                <div key={idx} className="flex-shrink-0 w-24 text-center space-y-2">
                  <div className="w-20 h-20 rounded-full mx-auto overflow-hidden bg-vamCard border border-white/10">
                    <img 
                      src={actor.profile_path || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(actor.name)}`} 
                      alt={actor.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-1 text-center">
                    <p className="text-xs font-bold truncate text-white/90">{actor.name}</p>
                    <p className="text-[10px] text-vamTextSecondary truncate">{actor.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Screenshots / Trailer Section */}
        {movie.screenshots && movie.screenshots.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold tracking-tight border-l-4 border-vamPrimary pl-2.5">
              Media Gallery
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {movie.screenshots.map((src, idx) => (
                <div key={idx} className="aspect-[16/10] bg-vamCard rounded-xl overflow-hidden border border-white/5 group hover:border-vamSecondary transition-colors">
                  <img src={src} alt="Movie Scene" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews and Ratings Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg md:text-xl font-bold tracking-tight border-l-4 border-vamPrimary pl-2.5 flex items-center gap-2">
              <FiMessageSquare /> Reviews ({customReviews.length})
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {customReviews.length === 0 ? (
                <p className="text-xs text-vamTextSecondary">No reviews submitted yet. Be the first to review!</p>
              ) : (
                customReviews.map((rev, idx) => (
                  <div key={idx} className="p-4 bg-vamCard rounded-xl border border-white/5 space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white/90">{rev.author}</span>
                      <div className="flex gap-1.5 items-center">
                        <div className="flex items-center text-vamHighlight">
                          {[...Array(5)].map((_, i) => (
                            <FiStar 
                              key={i} 
                              size={11} 
                              className={i < Math.round(rev.rating / 2) ? "fill-vamHighlight" : "text-white/20"} 
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-white/40">{rev.timestamp || '2 days ago'}</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-vamTextSecondary leading-relaxed">
                      {rev.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Submit Rating Form */}
          <div className="p-5 bg-vamCard rounded-xl border border-white/5 space-y-4 h-fit">
            <h4 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2">Rate & Review Movie</h4>
            {reviewSubmitted ? (
              <div className="text-center py-6 space-y-2">
                <FiCheck className="text-emerald-400 mx-auto text-2xl" />
                <p className="text-xs text-emerald-400 font-semibold">Review submitted successfully!</p>
                <button 
                  onClick={() => setReviewSubmitted(false)}
                  className="text-[11px] text-vamSecondary hover:underline mt-2"
                >
                  Write another review
                </button>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                
                {/* Username Input */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-white/80 block">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="E.g. CinephileJohn"
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                  />
                </div>

                {/* Stars Selector */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-white/80 block">Rating</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setReviewRating(stars * 2)}
                        className="text-vamHighlight hover:scale-110 transition-transform"
                      >
                        <FiStar size={18} className={reviewRating >= (stars * 2) ? "fill-vamHighlight" : "text-white/20"} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content Input */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-white/80 block">Review Comment</label>
                  <textarea 
                    rows={4}
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write your review here..."
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary resize-none"
                  />
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  className="w-full py-2 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded glow-primary transition-all"
                >
                  Submit Review
                </button>

              </form>
            )}
          </div>

        </div>

        {/* Similar Recommendations Slider Row */}
        {similar.length > 0 && (
          <div className="border-t border-white/5 pt-8">
            <MovieRow title="More Like This" movies={similar} />
          </div>
        )}

      </div>

    </div>
  );
};

export default MovieDetails;
