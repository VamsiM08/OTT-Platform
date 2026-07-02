import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateHistoryProgress } from '../redux/slices/historySlice';
import { tmdb } from '../api/tmdb';
import { 
  FiPlay, FiPause, FiRotateCcw, FiRotateCw, FiVolume2, FiVolumeX, 
  FiMaximize, FiMinimize, FiChevronLeft, FiSettings, FiSliders, 
  FiSkipForward, FiTv, FiInfo 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  // Video State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1); // 0 to 1
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  // Custom Streaming Features
  const [subtitle, setSubtitle] = useState('English'); // English, Spanish, Off
  const [audio, setAudio] = useState('English [Original]');
  const [quality, setQuality] = useState('1080p'); // Auto, 1080p, 720p
  const [showSettings, setShowSettings] = useState(false);
  
  const [showIntroButton, setShowIntroButton] = useState(false);
  const [showNextEpisodeOverlay, setShowNextEpisodeOverlay] = useState(false);
  const [nextCountdown, setNextCountdown] = useState(5);

  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);
  const settingsRef = useRef(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const details = await tmdb.getDetails(id, 'movie');
        setMovie(details);
      } catch (err) {
        console.error("Failed to load watch details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  // Keyboard Shortcuts & Settings Outside Clicks
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!videoRef.current) return;
      
      switch(e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          toggleMute();
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'arrowright':
          skip(10);
          break;
        case 'arrowleft':
          skip(-10);
          break;
        default:
          break;
      }
    };

    const handleClickOutside = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setShowSettings(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMuted, isFullscreen]);

  // Resume playback checkpoint
  useEffect(() => {
    if (!videoRef.current || !movie) return;
    
    // Auto-check if we have saved time in continue watching
    const savedHistory = localStorage.getItem('vam_history');
    if (savedHistory) {
      const parsed = JSON.parse(savedHistory);
      const record = parsed.find(item => item.id === movie.id);
      if (record && record.progress > 5 && record.progress < record.duration - 15) {
        videoRef.current.currentTime = record.progress;
        console.log(`Resumed playback from ${record.progress}s`);
      }
    }
  }, [movie]);

  // Track playback time events
  const handleTimeUpdate = () => {
    if (!videoRef.current || !movie) return;
    const time = videoRef.current.currentTime;
    setCurrentTime(time);

    // Skip Intro Trigger: Display button between 5s and 25s
    if (time >= 5 && time <= 25) {
      setShowIntroButton(true);
    } else {
      setShowIntroButton(false);
    }

    // Auto next episode overlay: Show countdown when remaining duration is under 15 seconds
    const remaining = duration - time;
    if (duration > 0 && remaining > 0 && remaining <= 15) {
      setShowNextEpisodeOverlay(true);
    } else {
      setShowNextEpisodeOverlay(false);
    }

    // Update history state in Redux & LocalStorage every 5 seconds
    if (Math.round(time) % 5 === 0) {
      dispatch(updateHistoryProgress({
        id: movie.id,
        title: movie.title || movie.name,
        backdrop_path: movie.backdrop_path,
        poster_path: movie.poster_path,
        progress: time,
        duration: videoRef.current.duration || 100,
        type: movie.media_type
      }));
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.warn("Autoplay block:", err));
    }
  };

  const skip = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + seconds));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMute = !isMuted;
    videoRef.current.muted = nextMute;
    setIsMuted(nextMute);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => console.error(err));
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const togglePictureInPicture = async () => {
    try {
      if (videoRef.current && videoRef.current !== document.pictureInPictureElement) {
        await videoRef.current.requestPictureInPicture();
      } else if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      }
    } catch (err) {
      console.warn("PiP not supported or blocked:", err);
    }
  };

  const handleSpeedChange = (rate) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
    setShowSettings(false);
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Next Episode click handler
  const handleNextEpisode = () => {
    setShowNextEpisodeOverlay(false);
    // Loop back or load another mock movie
    const nextId = movie.id === 101 ? 102 : 101;
    navigate(`/watch/${nextId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-vamPrimary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
        <p className="text-vamTextSecondary">Movie not found.</p>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-vamPrimary rounded">Go Home</button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-black flex flex-col justify-center items-center ${isTheaterMode ? 'p-0' : 'p-4 md:p-8'}`}>
      
      {/* Back Button */}
      {!isFullscreen && (
        <div className="w-full max-w-5xl mb-4 flex items-center justify-between px-2">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-vamTextSecondary hover:text-white transition-colors"
          >
            <FiChevronLeft size={20} />
            <span>Back to Details</span>
          </button>
          <span className="text-sm font-bold text-white/80">{movie.title || movie.name}</span>
        </div>
      )}

      {/* Video Container Wrapper */}
      <div 
        ref={playerContainerRef}
        className={`relative bg-zinc-950 overflow-hidden shadow-2xl border border-white/5 transition-all duration-300 ${
          isTheaterMode && !isFullscreen 
            ? 'w-full h-[75vh]' 
            : 'w-full max-w-5xl aspect-video rounded-xl'
        }`}
      >
        <video
          ref={videoRef}
          src={movie.video_url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onClick={togglePlay}
          className="w-full h-full object-contain cursor-pointer"
        />

        {/* MOCK SUBTITLES RENDERER */}
        {subtitle !== 'Off' && isPlaying && (
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-black/60 px-4 py-1.5 rounded text-white text-xs md:text-sm text-center select-none z-20 pointer-events-none">
            {currentTime < 10 ? `[Ambient dramatic entry music playing]` : 
             currentTime < 25 ? `Sintel: Scales! Where are you?` : 
             currentTime < 40 ? `[Wind blowing across the snowy canyon peak]` : 
             `I will find you, no matter how far.`}
          </div>
        )}

        {/* SKIP INTRO OVERLAY */}
        <AnimatePresence>
          {showIntroButton && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={() => {
                if (videoRef.current) videoRef.current.currentTime = 30;
                setShowIntroButton(false);
              }}
              className="absolute bottom-24 right-6 z-20 px-6 py-2.5 bg-white text-black hover:bg-vamSecondary hover:text-white text-xs font-black rounded border border-white/20 shadow-lg flex items-center gap-2 transform hover:scale-105 transition-all"
            >
              <span>Skip Intro</span>
              <FiSkipForward size={14} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* NEXT EPISODE COUNTDOWN OVERLAY */}
        <AnimatePresence>
          {showNextEpisodeOverlay && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute right-6 bottom-24 z-30 p-4 bg-vamCard/90 border border-white/10 rounded-xl max-w-xs text-xs space-y-3 shadow-2xl backdrop-blur-md"
            >
              <div className="flex gap-2.5 items-center">
                <div className="w-10 h-10 rounded bg-white/10 shimmer-loader flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-white/90">Next Episode Coming Up</p>
                  <p className="text-[10px] text-vamTextSecondary">Episode 2: The Search Continues</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleNextEpisode}
                  className="flex-1 py-1.5 bg-vamPrimary text-white font-bold rounded"
                >
                  Play Now
                </button>
                <button 
                  onClick={() => setShowNextEpisodeOverlay(false)}
                  className="px-2.5 py-1.5 bg-white/10 text-white rounded hover:bg-white/20"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CUSTOM CONTROLS OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 z-20">
          
          {/* Header Panel */}
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold truncate pr-4 text-white/90">{movie.title || movie.name}</h3>
            
            <div className="flex gap-2.5">
              <button 
                onClick={togglePictureInPicture}
                className="p-2 hover:bg-white/10 rounded-full text-white/80 hover:text-white"
                title="Picture in Picture"
              >
                <FiTv size={16} />
              </button>
              <button 
                onClick={() => setIsTheaterMode(!isTheaterMode)}
                className="p-2 hover:bg-white/10 rounded-full text-white/80 hover:text-white hidden md:block"
                title="Theater Mode"
              >
                <FiInfo size={16} />
              </button>
            </div>
          </div>

          {/* Bottom Control Section */}
          <div className="space-y-3.5">
            
            {/* Timeline Slider bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-white/80">{formatTime(currentTime)}</span>
              <input 
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setCurrentTime(val);
                  if (videoRef.current) videoRef.current.currentTime = val;
                }}
                className="flex-grow h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-vamPrimary"
              />
              <span className="text-xs text-white/80">{formatTime(duration)}</span>
            </div>

            {/* Controls Button Row */}
            <div className="flex items-center justify-between">
              
              <div className="flex items-center gap-4">
                {/* Play/Pause */}
                <button onClick={togglePlay} className="text-white hover:text-vamSecondary p-1 transition-colors">
                  {isPlaying ? <FiPause size={20} /> : <FiPlay size={20} className="fill-white" />}
                </button>

                {/* Back 10s */}
                <button onClick={() => skip(-10)} className="text-white/80 hover:text-white p-1" title="Rewind 10s">
                  <FiRotateCcw size={16} />
                </button>
                {/* Forward 10s */}
                <button onClick={() => skip(10)} className="text-white/80 hover:text-white p-1" title="Fast Forward 10s">
                  <FiRotateCw size={16} />
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-2 group/volume ml-2">
                  <button onClick={toggleMute} className="text-white/80 hover:text-white p-1">
                    {isMuted || volume === 0 ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
                  </button>
                  <input 
                    type="range" 
                    min={0}
                    max={1}
                    step={0.1}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-0 group-hover/volume:w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-vamSecondary transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 relative">
                
                {/* Settings Toggle */}
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-white/85 hover:text-white p-1"
                >
                  <FiSettings size={18} className={showSettings ? "animate-spin" : ""} />
                </button>

                {/* Settings Panel */}
                <AnimatePresence>
                  {showSettings && (
                    <motion.div 
                      ref={settingsRef}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute right-0 bottom-12 w-64 bg-zinc-950/95 border border-white/10 rounded-xl p-3 text-xs space-y-3 z-30 shadow-2xl backdrop-blur-md text-left"
                    >
                      <h4 className="font-bold border-b border-white/10 pb-1.5 text-white/90">Playback Settings</h4>
                      
                      {/* Speed selection */}
                      <div className="space-y-1">
                        <p className="text-[10px] text-vamTextSecondary">Speed</p>
                        <div className="flex gap-1.5">
                          {[0.5, 1, 1.5, 2].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => handleSpeedChange(rate)}
                              className={`px-1.5 py-0.5 rounded border transition-colors ${
                                playbackRate === rate 
                                  ? 'bg-vamPrimary border-vamPrimary text-white' 
                                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                              }`}
                            >
                              {rate === 1 ? 'Normal' : `${rate}x`}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Subtitle selection */}
                      <div className="space-y-1">
                        <p className="text-[10px] text-vamTextSecondary">Subtitles</p>
                        <div className="flex gap-1.5">
                          {['Off', 'English', 'Spanish'].map((sub) => (
                            <button
                              key={sub}
                              onClick={() => { setSubtitle(sub); setShowSettings(false); }}
                              className={`px-1.5 py-0.5 rounded border transition-colors ${
                                subtitle === sub 
                                  ? 'bg-vamSecondary border-vamSecondary text-white' 
                                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                              }`}
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quality selection */}
                      <div className="space-y-1">
                        <p className="text-[10px] text-vamTextSecondary">Quality (Simulated)</p>
                        <div className="flex gap-1.5">
                          {['Auto', '1080p', '720p'].map((q) => (
                            <button
                              key={q}
                              onClick={() => { setQuality(q); setShowSettings(false); }}
                              className={`px-1.5 py-0.5 rounded border transition-colors ${
                                quality === q 
                                  ? 'bg-vamPrimary border-vamPrimary text-white' 
                                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                              }`}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Fullscreen Toggle */}
                <button onClick={toggleFullscreen} className="text-white/80 hover:text-white p-1">
                  {isFullscreen ? <FiMinimize size={18} /> : <FiMaximize size={18} />}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Keyboard guide text */}
      {!isFullscreen && (
        <div className="mt-4 text-center text-[10px] text-white/40 max-w-md leading-relaxed hidden sm:block">
          <p>Keyboard Shortcuts: <span className="text-white/60">Space</span> (Play/Pause) | <span className="text-white/60">M</span> (Mute) | <span className="text-white/60">F</span> (Fullscreen) | <span className="text-white/60">← / →</span> (Skip 10s)</p>
        </div>
      )}
    </div>
  );
};

export default Watch;
