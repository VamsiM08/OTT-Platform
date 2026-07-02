import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiChevronLeft } from 'react-icons/fi';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-vamBackground flex flex-col items-center justify-center text-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6 max-w-md"
      >
        <div className="w-20 h-20 bg-vamPrimary/10 border border-vamPrimary/20 text-vamPrimary rounded-full flex items-center justify-center mx-auto glow-primary">
          <FiAlertTriangle size={36} />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black tracking-tight text-white/95">LOST IN TRANSLATION</h2>
          <p className="text-sm text-vamTextSecondary leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-white hover:bg-vamPrimary text-black hover:text-white text-xs font-bold rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 mx-auto transition-all shadow-lg hover:scale-105 active:scale-100"
        >
          <FiChevronLeft size={16} />
          <span>Return Home</span>
        </button>
      </motion.div>
    </div>
  );
};

export default NotFound;
