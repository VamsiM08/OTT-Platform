import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { tmdb } from '../api/tmdb';
import Hero from '../components/shared/Hero';
import MovieRow from '../components/shared/MovieRow';
import { motion } from 'framer-motion';

export const Home = () => {
  const [heroMovies, setHeroMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [originals, setOriginals] = useState([]);
  const [anime, setAnime] = useState([]);
  const [sports, setSports] = useState([]);
  
  const [loading, setLoading] = useState(true);
  
  // Continue watching list from Redux
  const continueWatching = useSelector(state => state.history.items);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const [
          trendingRes,
          popularRes,
          topRatedRes,
          tvRes,
          originalsRes,
          animeRes,
          sportsRes
        ] = await Promise.allSettled([
          tmdb.getTrending('movie', 'week'),
          tmdb.getPopular('movie'),
          tmdb.getTopRated('movie'),
          tmdb.getPopular('tv'),
          tmdb.discoverByGenre(10000, 'movie'), // Originals
          tmdb.discoverByGenre(10001, 'tv'),    // Anime
          tmdb.discoverByGenre(10003, 'movie')   // Sports
        ]);

        if (trendingRes.status === 'fulfilled') {
          setTrending(trendingRes.value);
          setHeroMovies(trendingRes.value.slice(0, 5));
        }
        if (popularRes.status === 'fulfilled') setPopular(popularRes.value);
        if (topRatedRes.status === 'fulfilled') setTopRated(topRatedRes.value);
        if (tvRes.status === 'fulfilled') setTvShows(tvRes.value.map(item => ({ ...item, media_type: 'tv' })));
        if (originalsRes.status === 'fulfilled') setOriginals(originalsRes.value);
        if (animeRes.status === 'fulfilled') setAnime(animeRes.value.map(item => ({ ...item, media_type: 'tv' })));
        if (sportsRes.status === 'fulfilled') setSports(sportsRes.value);

      } catch (error) {
        console.error("Error loading home page rows:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-12 bg-vamBackground overflow-hidden"
    >
      {/* Cinematic Hero Slider */}
      <Hero movies={heroMovies} loading={loading} />

      {/* Continue Watching Section */}
      {continueWatching.length > 0 && (
        <div className="mt-4">
          <MovieRow 
            title="Continue Watching" 
            movies={continueWatching} 
            loading={loading} 
          />
        </div>
      )}

      {/* Scrolling Content Rows */}
      <div className={`space-y-2 ${continueWatching.length === 0 ? 'mt-4' : ''}`}>
        <MovieRow title="Trending Now" movies={trending} loading={loading} />
        <MovieRow title="VamStream Originals" movies={originals} loading={loading} />
        <MovieRow title="Popular Movies" movies={popular} loading={loading} />
        <MovieRow title="Top Rated Classics" movies={topRated} loading={loading} />
        <MovieRow title="Hit TV Series" movies={tvShows} loading={loading} />
        <MovieRow title="Trending Anime" movies={anime} loading={loading} />
        <MovieRow title="Sports Highlights & Shows" movies={sports} loading={loading} />
      </div>
    </motion.div>
  );
};

export default Home;
