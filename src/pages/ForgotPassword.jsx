import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiMail, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export const ForgotPassword = () => {
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await forgotPassword(email);
      setSuccess("A recovery link has been sent to your email address (Mock success shown if using demo).");
      setEmail('');
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to send recovery email.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-vamBackground relative flex items-center justify-center px-4 overflow-hidden py-10">
      {/* Background Graphic Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80" 
          alt="Cinematic background" 
          className="w-full h-full object-cover filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-vamBackground via-vamBackground/80 to-transparent"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glassmorphism rounded-2xl p-8 relative z-10 shadow-2xl border border-white/10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-3">
            <span className="text-3xl font-black bg-gradient-to-r from-vamPrimary to-vamSecondary bg-clip-text text-transparent tracking-widest">
              VAMSTREAM
            </span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight text-white/90">Reset Password</h2>
          <p className="text-xs text-vamTextSecondary mt-1.5">Enter your email and we'll send you a recovery link.</p>
        </div>

        {/* Error Notification */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg flex items-start gap-2.5"
          >
            <FiAlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        {/* Success Notification */}
        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-start gap-2.5"
          >
            <FiCheckCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{success}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/80 block">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-3.5 text-white/30" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-all text-white"
              />
            </div>
          </div>

          {/* Submit */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 bg-vamPrimary hover:bg-red-700 disabled:bg-red-900/50 text-white text-sm font-bold rounded-lg glow-primary hover:scale-[1.02] active:scale-100 transition-all flex items-center justify-center"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Send Recovery Link'
            )}
          </button>
        </form>

        {/* Info footer */}
        <div className="mt-8 text-center text-xs text-vamTextSecondary">
          Back to{' '}
          <Link to="/login" className="text-vamPrimary hover:underline font-bold">
            Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
