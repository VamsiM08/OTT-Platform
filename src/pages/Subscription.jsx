import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiCreditCard, FiCalendar, FiDollarSign, FiInfo } from 'react-icons/fi';

export const Subscription = () => {
  const { user, changeSubscriptionPlan } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(null); // Plan object to check out
  const [loading, setLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Billing Details states
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Experience VamStream with ad breaks.',
      features: ['1 Screen', 'SD Resolution (480p)', 'Contains Ads', 'No Downloads'],
      badge: 'Free Tier'
    },
    {
      name: 'Basic',
      price: '$5.99',
      period: 'month',
      description: 'Ad-free cinema on a single screen.',
      features: ['1 Screen', 'HD Resolution (720p)', 'No Ads', 'Downloads enabled'],
      badge: 'Popular'
    },
    {
      name: 'Standard',
      price: '$9.99',
      period: 'month',
      description: 'Stream on multiple screens in Full HD.',
      features: ['2 Screens', 'Full HD (1080p)', 'No Ads', 'Downloads enabled', 'Offline Viewing'],
      badge: 'Recommended'
    },
    {
      name: 'Premium',
      price: '$14.99',
      period: 'month',
      description: 'The ultimate ultra high-fidelity experience.',
      features: ['4 Screens', 'Ultra HD 4K + HDR', 'No Ads', 'Downloads enabled', 'Offline Viewing', 'Priority Drops'],
      badge: 'Best Value'
    }
  ];

  const comparisons = [
    { feature: 'Monthly Cost', free: '$0', basic: '$5.99', standard: '$9.99', premium: '$14.99' },
    { feature: 'Simultaneous Screens', free: '1 screen', basic: '1 screen', standard: '2 screens', premium: '4 screens' },
    { feature: 'Max Resolution', free: '480p (SD)', basic: '720p (HD)', standard: '1080p (Full HD)', premium: '4K + HDR' },
    { feature: 'Ad Support', free: 'Yes', basic: 'No', standard: 'No', premium: 'No' },
    { feature: 'Offline Downloads', free: 'No', basic: 'Yes', standard: 'Yes', premium: 'Yes' },
    { feature: 'Original Premieres Access', free: 'Delayed', basic: 'Instant', standard: 'Instant', premium: 'Priority Access' }
  ];

  const mockBillingLogs = [
    { invoice: 'INV-49293', date: '2026-06-15', amount: '$14.99', method: 'Visa ending 4242', status: 'Paid' },
    { invoice: 'INV-38291', date: '2026-05-15', amount: '$14.99', method: 'Visa ending 4242', status: 'Paid' },
    { invoice: 'INV-27182', date: '2026-04-15', amount: '$14.99', method: 'Visa ending 4242', status: 'Paid' }
  ];

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment transaction
    setTimeout(async () => {
      try {
        await changeSubscriptionPlan(selectedPlan.name);
        setCheckoutSuccess(true);
        setLoading(false);
        setTimeout(() => {
          setCheckoutSuccess(false);
          setSelectedPlan(null);
        }, 3000);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-vamBackground text-white px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-vamTextSecondary bg-clip-text text-transparent">
            Choose Your VamStream Plan
          </h2>
          <p className="text-sm text-vamTextSecondary max-w-xl mx-auto leading-relaxed">
            Cancel or change subscription tiers anytime. Upgrade to Premium for the ultimate cinematic 4K HDR entertainment.
          </p>
        </div>

        {/* ACTIVE SUBSCRIPTION REMINDER NOTIFICATION BANNER */}
        <div className="p-4 bg-vamSecondary/15 border border-vamSecondary/20 rounded-xl text-xs md:text-sm text-center flex items-center justify-center gap-2 max-w-2xl mx-auto text-white/90">
          <FiInfo className="text-vamSecondary" size={16} />
          <span>Your account is currently running on the <strong className="text-vamSecondary uppercase">{user?.membership || 'Free'} Plan</strong>. Upgrade below to unlock premium items.</span>
        </div>

        {/* PRICING CARDS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const isActive = user?.membership?.toLowerCase() === plan.name.toLowerCase();
            return (
              <div 
                key={plan.name}
                className={`p-6 bg-vamCard rounded-2xl border transition-all flex flex-col justify-between shadow-lg relative ${
                  isActive 
                    ? 'border-vamPrimary glow-primary scale-105' 
                    : 'border-white/5 hover:border-white/10'
                }`}
              >
                {/* Badge top right */}
                <span className={`absolute top-4 right-4 px-2 py-0.5 text-[9px] font-bold rounded-full uppercase tracking-wider ${
                  isActive ? 'bg-vamPrimary text-white' : 'bg-white/10 text-vamTextSecondary'
                }`}>
                  {plan.badge}
                </span>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-lg text-white/90">{plan.name}</h3>
                    <p className="text-xs text-vamTextSecondary leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="text-3xl font-black text-white">{plan.price}</span>
                    <span className="text-xs text-vamTextSecondary ml-1">/{plan.period}</span>
                  </div>

                  {/* Divider */}
                  <hr className="border-white/5" />

                  {/* Feature Checklist */}
                  <ul className="space-y-2 text-xs">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex gap-2 items-center">
                        <FiCheck className="text-vamSecondary flex-shrink-0" size={14} />
                        <span className="text-white/80">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  {isActive ? (
                    <button 
                      disabled
                      className="w-full py-2.5 bg-white/5 border border-white/10 text-white/50 text-xs font-bold rounded-lg cursor-not-allowed uppercase"
                    >
                      Active Plan
                    </button>
                  ) : (
                    <button 
                      onClick={() => setSelectedPlan(plan)}
                      className="w-full py-2.5 bg-vamPrimary hover:bg-red-700 text-white text-xs font-bold rounded-lg glow-primary transition-all duration-300 uppercase tracking-wide"
                    >
                      Choose {plan.name}
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* DETAILED COMPARISON TABLE */}
        <div className="space-y-4 pt-6">
          <h3 className="text-lg md:text-xl font-bold tracking-tight border-l-4 border-vamPrimary pl-2.5">
            Compare Tiers Side-by-Side
          </h3>
          
          <div className="overflow-x-auto rounded-xl border border-white/5 shadow-2xl">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#0b0b0f] uppercase tracking-wider text-vamTextSecondary text-[10px] border-b border-white/5">
                <tr>
                  <th className="p-4">Features</th>
                  <th className="p-4">Free</th>
                  <th className="p-4">Basic</th>
                  <th className="p-4">Standard</th>
                  <th className="p-4">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisons.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 font-bold text-white/95">{row.feature}</td>
                    <td className="p-4 text-vamTextSecondary">{row.free}</td>
                    <td className="p-4 text-vamTextSecondary">{row.basic}</td>
                    <td className="p-4 text-vamTextSecondary">{row.standard}</td>
                    <td className="p-4 text-vamSecondary font-semibold">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BILLING HISTORY LOG */}
        <div className="space-y-4 pt-6">
          <h3 className="text-lg md:text-xl font-bold tracking-tight border-l-4 border-vamPrimary pl-2.5 flex items-center gap-2">
            <FiCalendar /> Billing History
          </h3>

          <div className="overflow-x-auto rounded-xl border border-white/5 shadow-xl">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#0b0b0f] text-[10px] uppercase text-vamTextSecondary border-b border-white/5">
                <tr>
                  <th className="p-4">Invoice ID</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-vamTextSecondary">
                {mockBillingLogs.map((log) => (
                  <tr key={log.invoice}>
                    <td className="p-4 font-semibold text-white/80">{log.invoice}</td>
                    <td className="p-4">{log.date}</td>
                    <td className="p-4">{log.amount}</td>
                    <td className="p-4">{log.method}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CHECKOUT MODAL POPUP */}
        <AnimatePresence>
          {selectedPlan && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-md glassmorphism rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl relative border border-white/10"
              >
                {/* Close button */}
                <button 
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  <FiX size={18} />
                </button>

                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold">Secure Checkout</h3>
                  <p className="text-xs text-vamTextSecondary">Upgrading to <strong className="text-white uppercase">{selectedPlan.name}</strong> ({selectedPlan.price}/month)</p>
                </div>

                {checkoutSuccess ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                      <FiCheck size={24} />
                    </div>
                    <h4 className="text-sm font-bold text-emerald-400">Payment Successful!</h4>
                    <p className="text-xs text-vamTextSecondary">Welcome to the {selectedPlan.name} Tier. Platform permissions adjusted.</p>
                  </div>
                ) : (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-xs">
                    
                    {/* Cardholder Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Cardholder Name</label>
                      <input 
                        type="text" 
                        required
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                      />
                    </div>

                    {/* Card Number */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Card Number</label>
                      <div className="relative">
                        <FiCreditCard className="absolute left-3 top-3 text-white/30" />
                        <input 
                          type="text" 
                          required
                          maxLength="19"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className="w-full bg-white/5 border border-white/10 rounded pl-10 pr-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                        />
                      </div>
                    </div>

                    {/* Expiry / CVV Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">Expiry Date</label>
                        <input 
                          type="text" 
                          required
                          maxLength="5"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase text-vamTextSecondary font-bold block">CVV</label>
                        <input 
                          type="password" 
                          required
                          maxLength="3"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-vamPrimary"
                        />
                      </div>
                    </div>

                    {/* Payment disclaimer info */}
                    <div className="p-3 bg-white/5 rounded border border-white/5 text-[9px] text-vamTextSecondary flex gap-2">
                      <FiCheck className="text-vamSecondary flex-shrink-0 mt-0.5" />
                      <span>This is a mock transaction simulation. No real charges are made. Completing checks upgrades user permissions dynamically.</span>
                    </div>

                    {/* Complete button */}
                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-vamPrimary hover:bg-red-700 disabled:bg-red-900/50 text-white font-bold rounded-lg glow-primary hover:scale-[1.02] active:scale-100 transition-all flex items-center justify-center gap-1.5"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        <>
                          <FiDollarSign />
                          <span>Pay & Upgrade</span>
                        </>
                      )}
                    </button>

                  </form>
                )}

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Subscription;
