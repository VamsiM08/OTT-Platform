import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const footerLinks = {
    company: [
      { label: 'About Us', path: '#' },
      { label: 'Careers', path: '#' },
      { label: 'VamStream Originals', path: '#' },
      { label: 'Press & Media', path: '#' }
    ],
    support: [
      { label: 'Help Center', path: '#' },
      { label: 'FAQ', path: '#' },
      { label: 'Contact Support', path: '#' },
      { label: 'Supported Devices', path: '#' }
    ],
    legal: [
      { label: 'Privacy Policy', path: '#' },
      { label: 'Terms of Service', path: '#' },
      { label: 'Cookie Preferences', path: '#' },
      { label: 'Legal Notices', path: '#' }
    ]
  };

  return (
    <footer className="bg-[#0b0b0f] border-t border-white/5 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Details */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="inline-block">
            <span className="text-2xl font-black bg-gradient-to-r from-vamPrimary to-vamSecondary bg-clip-text text-transparent tracking-widest">
              VAMSTREAM
            </span>
          </Link>
          <p className="text-sm text-vamTextSecondary max-w-sm leading-relaxed">
            Experience unlimited streaming in ultra-high fidelity. Dive into immersive originals, cinema releases, anime, docuseries, and live sports on any device.
          </p>
          
          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            {[FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaGithub].map((Icon, idx) => (
              <a 
                key={idx}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-vamTextSecondary hover:text-white hover:bg-vamPrimary hover:border-vamPrimary hover:-translate-y-1 transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="text-sm font-bold tracking-wider uppercase mb-4 text-white/90">Platform</h4>
          <ul className="space-y-2.5 text-sm">
            {footerLinks.company.map((link, idx) => (
              <li key={idx}>
                <a href={link.path} className="text-vamTextSecondary hover:text-vamSecondary transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="text-sm font-bold tracking-wider uppercase mb-4 text-white/90">Support</h4>
          <ul className="space-y-2.5 text-sm">
            {footerLinks.support.map((link, idx) => (
              <li key={idx}>
                <a href={link.path} className="text-vamTextSecondary hover:text-vamSecondary transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-sm font-bold tracking-wider uppercase mb-4 text-white/90">Newsletter</h4>
          <p className="text-xs text-vamTextSecondary mb-3 leading-relaxed">
            Subscribe to get notifications of exclusive trailers and upcoming premieres.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <input 
              type="email" 
              required
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded bg-white/5 border border-white/10 text-xs focus:outline-none focus:border-vamPrimary focus:ring-1 focus:ring-vamPrimary transition-colors"
            />
            <button 
              type="submit"
              className="w-full py-2 bg-vamPrimary hover:bg-red-700 text-xs font-semibold rounded glow-primary transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <motion.p 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] text-vamSecondary mt-2"
            >
              🎉 Thank you for subscribing!
            </motion.p>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-vamTextSecondary gap-4">
        <p>&copy; {new Date().getFullYear()} VamStream Inc. Stream Without Limits.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:underline hover:text-white">Privacy</a>
          <a href="#" className="hover:underline hover:text-white">Terms</a>
          <a href="#" className="hover:underline hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
