import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, User, Lock, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // No backend yet: accept demo credentials locally
    try {
      await new Promise((r) => setTimeout(r, 800));

      const { username, password } = formData;
      const isAdminDemo = username === 'admin' && password === 'admin123';
      const isVerifierDemo = username === 'verifier1' && password === 'verify123';

      if (isAdminDemo || isVerifierDemo) {
        const admin = {
          id: isAdminDemo ? 1 : 2,
          name: isAdminDemo ? 'Admin User' : 'Document Verifier',
          role: isAdminDemo ? 'admin' : 'verifier',
          username
        };
        localStorage.setItem('admin_user', JSON.stringify(admin));
        navigate('/admin/dashboard', { replace: true });
      } else {
        setError('Invalid credentials. Try admin/admin123 or verifier1/verify123');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Multi-layer gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100" />
        
        {/* Pulsing gradient overlay */}
        <div className="absolute inset-0 opacity-60"
             style={{
               background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        
        {/* Floating shapes */}
        <div className="absolute top-20 left-[15%] w-32 h-32 rounded-full bg-gradient-to-r from-red-200/30 to-red-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-32 right-[20%] w-24 h-24 rounded-full bg-gradient-to-r from-red-100/40 to-red-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md mx-4 relative z-10"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-red-100/50"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-full mb-4"
            >
              <Shield className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-2">
              Admin Portal
            </h1>
            <p className="text-gray-600">Government Employee Access</p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="text-red-700 text-sm">{error}</span>
            </motion.div>
          )}

          {/* Form Fields */}
          <div className="space-y-6 mb-6">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <User className="inline w-4 h-4 mr-2" />Username
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-red-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter your username"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Lock className="inline w-4 h-4 mr-2" />Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-red-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Signing In...
              </div>
            ) : (
              'Sign In to Admin Portal'
            )}
          </motion.button>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-600 font-medium mb-2">Demo Credentials:</p>
            <div className="text-xs text-gray-500 space-y-1">
              <div>Admin: admin / admin123</div>
              <div>Verifier: verifier1 / verify123</div>
            </div>
          </div>
        </form>
      </motion.div>

      <style>{`
        @keyframes gradientFlow {
          0%, 100% { opacity: 0.6; transform: translateX(0) translateY(0); }
          25% { opacity: 0.8; transform: translateX(2px) translateY(-2px); }
          50% { opacity: 0.7; transform: translateX(-1px) translateY(1px); }
          75% { opacity: 0.9; transform: translateX(1px) translateY(-1px); }
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
