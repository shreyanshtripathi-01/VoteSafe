import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, Shield, ArrowLeft, CheckCircle } from 'lucide-react';
import { useToast } from '../components/Toast';
import { useNavigate } from 'react-router-dom';

const ForgotPin = () => {
  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      showToast('Please enter your registered mobile or Voter ID', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast('Reset instructions sent (demo)', 'success');
    }, 900);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-x-hidden py-20">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" style={{ animationDuration: '4s' }} />
      </div>

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg mx-4"
      >
        <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
              Reset PIN
            </h1>
            <p className="text-gray-600">Enter your registered mobile number or Voter ID</p>
          </div>

          <div className="space-y-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Phone className="inline w-4 h-4 mr-2" />Mobile or Voter ID
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="e.g., 9876543210 or VOT-XXXX-YYYY-ZZZZ"
                autoComplete="username"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-200 relative overflow-hidden group ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl'
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                Sending Reset...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                Send Reset Instructions
              </div>
            )}
            <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </motion.button>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="inline-flex items-center text-blue-700 hover:text-blue-900 font-semibold"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Login
            </button>
          </div>

          <div className="mt-6 p-4 bg-green-50/50 border border-green-200/50 rounded-xl">
            <div className="flex items-center text-green-700">
              <CheckCircle className="w-4 h-4 mr-2" />
              <span className="text-sm">Demo mode: No SMS/email is actually sent.</span>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ForgotPin;
