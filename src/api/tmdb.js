import axios from 'axios';
import { MOCK_MOVIES, MOCK_GENRES, getMockMediaById, filterMockMediaByGenre, searchMockMedia } from './mockData';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_TOKEN = import.meta.env.VITE_TMDB_READ_TOKEN || import.meta.env.VITE_TMDB_API_KEY;

const isTMDBConfigured = !!TMDB_TOKEN;

// Create Axios Instance
const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: {
    Authorization: TMDB_TOKEN ? `Bearer ${TMDB_TOKEN}` : '',
    Accept: 'application/json'
  }
});

// If the API Key doesn't support headers authorization (e.g. v3 key), add it as params
tmdbApi.interceptors.request.use((config) => {
  if (TMDB_TOKEN && !TMDB_TOKEN.startsWith('ey')) {
    config.params = config.params || {};
    config.params['api_key'] = TMDB_TOKEN;
    config.headers['Authorization'] = '';
  }
  return config;
});

// Helper to format TMDB poster/backdrop paths
export const getImagePath = (path, size = 'original') => {
  if (!path) return '';
  if (path.startsWith('http')) return path; // In case of mock images
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const tmdb = {
  getTrending: async (type = 'movie', timeWindow = 'week') => {
    if (!isTMDBConfigured) {
      return MOCK_MOVIES;
    }
    try {
      const response = await tmdbApi.get(`/trending/${type}/${timeWindow}`);
      return response.data.results;
    } catch (error) {
      console.warn("TMDB getTrending failed, falling back to mock:", error.message);
      return MOCK_MOVIES;
    }
  },

  getPopular: async (type = 'movie') => {
    if (!isTMDBConfigured) {
      return MOCK_MOVIES.filter(m => m.media_type === type || type === 'movie');
    }
    try {
      const response = await tmdbApi.get(`/${type}/popular`);
      return response.data.results;
    } catch (error) {
      console.warn(`TMDB getPopular(${type}) failed, falling back to mock:`, error.message);
      return MOCK_MOVIES.filter(m => m.media_type === type);
    }
  },

  getTopRated: async (type = 'movie') => {
    if (!isTMDBConfigured) {
      return MOCK_MOVIES.filter(m => m.vote_average > 8.0);
    }
    try {
      const response = await tmdbApi.get(`/${type}/top_rated`);
      return response.data.results;
    } catch (error) {
      console.warn(`TMDB getTopRated(${type}) failed, falling back to mock:`, error.message);
      return MOCK_MOVIES.filter(m => m.vote_average > 8.0);
    }
  },

  getUpcoming: async () => {
    if (!isTMDBConfigured) {
      return MOCK_MOVIES.slice().reverse(); // Mock upcoming
    }
    try {
      const response = await tmdbApi.get('/movie/upcoming');
      return response.data.results;
    } catch (error) {
      console.warn("TMDB getUpcoming failed, falling back to mock:", error.message);
      return MOCK_MOVIES.slice().reverse();
    }
  },

  getDetails: async (id, type = 'movie') => {
    const numId = parseInt(id, 10);
    // If it's in our mock database range (id 101-120), always use mock data
    if (!isTMDBConfigured || numId < 1000) {
      const mockItem = getMockMediaById(id);
      if (mockItem) return mockItem;
      if (!isTMDBConfigured) return MOCK_MOVIES[0];
    }
    
    try {
      const response = await tmdbApi.get(`/${type}/${id}`);
      const details = response.data;
      
      // Fetch credits & videos in parallel for a rich experience
      const [creditsRes, videosRes] = await Promise.allSettled([
        tmdbApi.get(`/${type}/${id}/credits`),
        tmdbApi.get(`/${type}/${id}/videos`)
      ]);

      const cast = creditsRes.status === 'fulfilled' ? creditsRes.value.data.cast.slice(0, 10) : [];
      const crew = creditsRes.status === 'fulfilled' ? creditsRes.value.data.crew.slice(0, 5) : [];
      const videos = videosRes.status === 'fulfilled' ? videosRes.value.data.results : [];
      const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube') || videos[0];

      return {
        ...details,
        cast,
        crew,
        video_url: trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        budget: details.budget ? `$${details.budget.toLocaleString()}` : '$30,000,000',
        revenue: details.revenue ? `$${details.revenue.toLocaleString()}` : '$78,000,000',
        runtime: details.runtime || details.episode_run_time?.[0] || 90,
        media_type: type
      };
    } catch (error) {
      console.warn(`TMDB getDetails(${id}) failed, falling back to mock:`, error.message);
      return getMockMediaById(101); // Fallback to Sintel
    }
  },

  getSimilar: async (id, type = 'movie') => {
    if (!isTMDBConfigured || parseInt(id, 10) < 1000) {
      return MOCK_MOVIES.filter(m => m.id !== parseInt(id, 10)).slice(0, 4);
    }
    try {
      const response = await tmdbApi.get(`/${type}/${id}/similar`);
      return response.data.results.slice(0, 8);
    } catch (error) {
      return MOCK_MOVIES.filter(m => m.id !== parseInt(id, 10)).slice(0, 4);
    }
  },

  getRecommendations: async (id, type = 'movie') => {
    if (!isTMDBConfigured || parseInt(id, 10) < 1000) {
      return MOCK_MOVIES.filter(m => m.id !== parseInt(id, 10)).slice(0, 4);
    }
    try {
      const response = await tmdbApi.get(`/${type}/${id}/recommendations`);
      return response.data.results.slice(0, 8);
    } catch (error) {
      return MOCK_MOVIES.filter(m => m.id !== parseInt(id, 10)).slice(0, 4);
    }
  },

  search: async (query) => {
    if (!query) return [];
    if (!isTMDBConfigured) {
      return searchMockMedia(query);
    }
    try {
      const response = await tmdbApi.get('/search/multi', { params: { query } });
      return response.data.results.filter(item => item.media_type === 'movie' || item.media_type === 'tv');
    } catch (error) {
      console.warn("TMDB search failed, falling back to mock search:", error.message);
      return searchMockMedia(query);
    }
  },

  discoverByGenre: async (genreId, type = 'movie') => {
    const numGenreId = parseInt(genreId, 10);
    // Custom originals/anime/sports genres in mockData
    if (!isTMDBConfigured || numGenreId >= 10000) {
      return filterMockMediaByGenre(genreId);
    }
    try {
      const response = await tmdbApi.get(`/discover/${type}`, {
        params: { with_genres: genreId }
      });
      return response.data.results;
    } catch (error) {
      console.warn("TMDB discoverByGenre failed, falling back to mock:", error.message);
      return filterMockMediaByGenre(genreId);
    }
  },

  getGenres: async (type = 'movie') => {
    if (!isTMDBConfigured) {
      return MOCK_GENRES.filter(g => g.id < 10000 || (type === 'movie' && g.name === 'Originals') || (type === 'tv' && g.name === 'Anime'));
    }
    try {
      const response = await tmdbApi.get(`/genre/${type}/list`);
      return response.data.genres;
    } catch (error) {
      return MOCK_GENRES.filter(g => g.id < 10000);
    }
  }
};
