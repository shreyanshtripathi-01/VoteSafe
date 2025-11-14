import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, LogIn, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    voterId: '',
    pin: ''
  });
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // DEMO MODE - Hardcoded login for presentation
    setTimeout(() => {
      // Demo credentials check
      if ((formData.voterId === 'demo' || formData.voterId === 'user' || formData.voterId === '9876543210') && formData.pin === 'demo') {
        const demoUser = {
          voter_id: 'DEMO123',
          name: 'Demo User',
          mobile_number: '9876543210',
          has_voted: false,
          verified: true,
          vote_hash: undefined
        };
        login(demoUser);
        navigate('/vote', { replace: true });
      } else if (formData.voterId === 'admin' && formData.pin === 'admin123') {
        const admin = { id: 1, name: 'Admin User', role: 'admin', username: 'admin' };
        localStorage.setItem('admin_user', JSON.stringify(admin));
        navigate('/admin/dashboard', { replace: true });
      } else {
        setError('Demo Credentials: user/demo with PIN "demo" OR admin/admin123');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-x-hidden py-20">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" 
             style={{
               background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        <div className="absolute top-32 right-[15%] w-40 h-40 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-40 left-[10%] w-28 h-28 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl mx-auto px-6 py-20"
      >
        <div className="max-w-md mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={prefersReducedMotion ? {} : { scale: 0 }}
              animate={prefersReducedMotion ? {} : { scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-4"
            >
              <LogIn className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              {isAdmin ? 'Government Employee Login' : 'Sign in to access your voter account'}
            </p>

            {/* Voter ID Reminder */}
            {!isAdmin && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700">
                Don't have a Voter ID yet? <Link to="/generate-voter-id" className="font-semibold text-blue-700 underline">Generate your Voter ID first</Link> using your documents.
              </div>
            )}
            
            {/* Admin Toggle */}
            <div className="flex items-center justify-center mt-4 space-x-3">
              <span className={`text-sm font-medium ${!isAdmin ? 'text-blue-600' : 'text-gray-500'}`}>
                Voter
              </span>
              <button
                type="button"
                onClick={() => setIsAdmin(!isAdmin)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isAdmin ? 'bg-red-600' : 'bg-blue-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    isAdmin ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${isAdmin ? 'text-red-600' : 'text-gray-500'}`}>
                <Shield className="inline w-4 h-4 mr-1" />Admin
              </span>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6 mb-6">
            {/* Mobile Number or Voter ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <User className="inline w-4 h-4 mr-2" />Mobile Number or Voter ID
              </label>
              <input
                type="text"
                value={formData.voterId}
                onChange={(e) => handleInputChange('voterId', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter your mobile number or Voter ID"
                autoComplete="username"
              />
            </div>

            {/* PIN */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Lock className="inline w-4 h-4 mr-2" />PIN
              </label>
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  value={formData.pin}
                  onChange={(e) => handleInputChange('pin', e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                  placeholder="Enter your PIN"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors"
                >
                  {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-blue-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link to="/forgot-pin" className="text-sm text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                Forgot PIN?
              </Link>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center font-medium"
            >
              {error}
            </motion.div>
          )}

          {/* Submit Button */}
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
                Signing In...
              </div>
            ) : (
              <>Sign In to Vote</>  
            )}
            <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </motion.button>

          {/* Signup Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                Register here
              </Link>
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-50/50 border border-blue-200/50 rounded-xl">
            <div className="flex items-center text-blue-700">
              <Shield className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Your data is encrypted and secure</span>
            </div>
          </div>
        </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login; 