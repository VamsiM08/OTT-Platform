import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiUser, FiAlertCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

export const Register = () => {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await register(email, password, displayName);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed.');
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await googleLogin();
      navigate('/');
    } catch (err) {
      setError(err.message || 'Google authentication failed.');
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
          <h2 className="text-xl font-bold tracking-tight text-white/90">Create a New Account</h2>
          <p className="text-xs text-vamTextSecondary mt-1.5">Stream without limits. Access all devices.</p>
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

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Display Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/80 block">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-3.5 top-3.5 text-white/30" />
              <input 
                type="text" 
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-all text-white"
              />
            </div>
          </div>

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
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-all text-white"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/80 block">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-3.5 text-white/30" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-all text-white"
              />
            </div>
          </div>

          {/* Confirm Password field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/80 block">Confirm Password</label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-3.5 text-white/30" />
              <input 
                type="password" 
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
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
              'Create Account'
            )}
          </button>
        </form>

        <div className="my-6 flex items-center justify-between text-xs text-white/20">
          <hr className="w-5/12 border-white/10" />
          <span>OR</span>
          <hr className="w-5/12 border-white/10" />
        </div>

        {/* Social Google Sign-up */}
        <button 
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full py-2.5 bg-white/5 border border-white/10 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2.5 hover:bg-white/10 transition-colors"
        >
          <FcGoogle size={18} />
          <span>Sign up with Google</span>
        </button>

        {/* Info footer */}
        <div className="mt-8 text-center text-xs text-vamTextSecondary">
          Already have an account?{' '}
          <Link to="/login" className="text-vamPrimary hover:underline font-bold">
            Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
