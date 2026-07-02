import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiTv, FiInfo, FiSliders, FiFileText, FiShield, FiVolume2, FiMoon, FiSun } from 'react-icons/fi';

export const Settings = () => {
  const { user } = useAuth();

  // Settings states
  const [darkMode, setDarkMode] = useState(true);
  const [autoPlayNext, setAutoPlayNext] = useState(true);
  const [autoPlayTrailers, setAutoPlayTrailers] = useState(true);
  
  const [subLanguage, setSubLanguage] = useState('English');
  const [subSize, setSubSize] = useState('medium'); // small, medium, large
  const [subColor, setSubColor] = useState('white');
  
  const [audioLang, setAudioLang] = useState('English [Original]');
  const [streamQuality, setStreamQuality] = useState('Auto'); // Auto, High, Medium, Low
  const [downloadQuality, setDownloadQuality] = useState('High (1080p)');

  const [notificationNew, setNotificationNew] = useState(true);
  const [notificationBilling, setNotificationBilling] = useState(true);

  // Success indicator
  const [saved, setSaved] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Title */}
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight border-l-4 border-vamPrimary pl-3">
            Settings & Preferences
          </h2>
          <p className="text-xs text-vamTextSecondary">Personalize video quality, subtitles styling, and system behavior.</p>
        </div>

        {saved && (
          <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">
            ✨ Settings saved successfully.
          </div>
        )}

        <form onSubmit={handleSaveSettings} className="space-y-6 text-xs sm:text-sm">
          
          {/* Theme & AutoPlay (General) */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-md">
            <h3 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiSliders /> General Settings
            </h3>

            <div className="space-y-4">
              {/* Theme Mode Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white/95">Theme Colors</p>
                  <p className="text-[10px] text-vamTextSecondary">Switch between cinematic dark and light mode.</p>
                </div>
                <button 
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10"
                >
                  {darkMode ? (
                    <>
                      <FiMoon className="text-vamSecondary" />
                      <span>Cinematic Dark</span>
                    </>
                  ) : (
                    <>
                      <FiSun className="text-vamHighlight" />
                      <span>Studio Light</span>
                    </>
                  )}
                </button>
              </div>

              {/* AutoPlay Next Episode */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white/95">AutoPlay Next Episode</p>
                  <p className="text-[10px] text-vamTextSecondary">Automatically start the next episode in a series.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={autoPlayNext}
                    onChange={(e) => setAutoPlayNext(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-vamPrimary"></div>
                </label>
              </div>

              {/* AutoPlay Previews */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white/95">AutoPlay Video Trailers</p>
                  <p className="text-[10px] text-vamTextSecondary">Auto-play muted clips on the home cinematic banner.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={autoPlayTrailers}
                    onChange={(e) => setAutoPlayTrailers(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-vamPrimary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Subtitle Preferences */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-md">
            <h3 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiFileText /> Subtitles Formatting
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Subtitle Language */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Default Subtitles</label>
                <select 
                  value={subLanguage}
                  onChange={(e) => setSubLanguage(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="English" className="bg-vamCard">English</option>
                  <option value="Spanish" className="bg-vamCard">Spanish</option>
                  <option value="Japanese" className="bg-vamCard">Japanese</option>
                  <option value="Off" className="bg-vamCard">Off</option>
                </select>
              </div>

              {/* Subtitle Size */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Text Size</label>
                <select 
                  value={subSize}
                  onChange={(e) => setSubSize(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="small" className="bg-vamCard">Small</option>
                  <option value="medium" className="bg-vamCard">Medium</option>
                  <option value="large" className="bg-vamCard">Large</option>
                </select>
              </div>

              {/* Subtitle Text Color */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Text Color</label>
                <select 
                  value={subColor}
                  onChange={(e) => setSubColor(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="white" className="bg-vamCard">White</option>
                  <option value="yellow" className="bg-vamCard">Yellow</option>
                  <option value="cyan" className="bg-vamCard">Cyan</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quality & Playback Preferences */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-md">
            <h3 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiTv /> Playback & Quality
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Default Audio */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Default Audio Language</label>
                <select 
                  value={audioLang}
                  onChange={(e) => setAudioLang(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="English [Original]" className="bg-vamCard">English [Original]</option>
                  <option value="Japanese" className="bg-vamCard">Japanese</option>
                  <option value="Spanish" className="bg-vamCard">Spanish</option>
                </select>
              </div>

              {/* Stream Quality */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Streaming Quality</label>
                <select 
                  value={streamQuality}
                  onChange={(e) => setStreamQuality(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="Auto" className="bg-vamCard">Auto (Recommended)</option>
                  <option value="High" className="bg-vamCard">High Quality (HD/4K)</option>
                  <option value="Medium" className="bg-vamCard">Save Data (SD)</option>
                </select>
              </div>

              {/* Download Quality */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase text-vamTextSecondary font-bold">Download Resolution</label>
                <select 
                  value={downloadQuality}
                  onChange={(e) => setDownloadQuality(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-2 text-white"
                >
                  <option value="High (1080p)" className="bg-vamCard">High (1080p)</option>
                  <option value="Standard (720p)" className="bg-vamCard">Standard (720p)</option>
                  <option value="Basic (480p)" className="bg-vamCard">Basic (480p)</option>
                </select>
              </div>
            </div>
          </div>

          {/* System Alerts */}
          <div className="p-6 bg-vamCard rounded-2xl border border-white/5 space-y-4 shadow-md">
            <h3 className="font-bold text-sm uppercase text-white/90 tracking-wide border-b border-white/5 pb-2 flex items-center gap-2">
              <FiShield /> Notifications Settings
            </h3>

            <div className="space-y-4">
              {/* Alert: New Releases */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white/95">New Releases & Premieres</p>
                  <p className="text-[10px] text-vamTextSecondary">Notify me when movies or originals drop on the platform.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={notificationNew}
                    onChange={(e) => setNotificationNew(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-vamPrimary"></div>
                </label>
              </div>

              {/* Alert: Subscriptions & Billing */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white/95">Billing & Renewals Notices</p>
                  <p className="text-[10px] text-vamTextSecondary">Notify me 3 days prior to plan renewal date cycles.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={notificationBilling}
                    onChange={(e) => setNotificationBilling(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-vamPrimary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 justify-end">
            <button 
              type="submit"
              className="px-8 py-3 bg-vamPrimary hover:bg-red-700 text-white font-bold rounded-lg glow-primary transition-all hover:scale-[1.02] active:scale-100"
            >
              Save Preferences
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Settings;
