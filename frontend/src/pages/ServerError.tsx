import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, ArrowLeft, Server, Wifi, Phone } from 'lucide-react';

const ServerError = () => {
  const [isRetrying, setIsRetrying] = useState(false);
  const [errorCode] = useState('ERR_500_INTERNAL');
  const [timestamp] = useState(new Date().toISOString());

  const handleRetry = () => {
    setIsRetrying(true);
    setTimeout(() => {
      setIsRetrying(false);
      window.location.reload();
    }, 2000);
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden py-20">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-red-100 animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" 
             style={{
               background: 'linear-gradient(45deg, rgba(239, 68, 68, 0.1) 0%, rgba(252, 165, 165, 0.2) 25%, rgba(239, 68, 68, 0.15) 50%, rgba(252, 165, 165, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        <div className="absolute top-32 right-[12%] w-40 h-40 rounded-full bg-gradient-to-r from-red-200/30 to-red-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-40 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-red-100/40 to-red-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Error Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mx-auto w-32 h-32 mb-8 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl">
              <Server className="w-16 h-16 text-white" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center"
            >
              <AlertTriangle className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>

          {/* Error Message */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-12 mb-12 border border-red-100/50">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-6xl font-bold text-red-600 mb-4"
            >
              500
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-3xl font-bold text-gray-800 mb-4"
            >
              Internal Server Error
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              We're experiencing some technical difficulties on our servers. Our team has been notified and is working to resolve the issue as quickly as possible.
            </motion.p>

            {/* Error Details */}
            <div className="bg-red-50 rounded-2xl p-6 mb-8 border border-red-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Error Code:</span>
                  <span className="font-mono text-red-600">{errorCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Timestamp:</span>
                  <span className="font-mono text-red-600">{new Date(timestamp).toLocaleString()}</span>
                </div>
                <div className="flex justify-between md:col-span-2">
                  <span className="text-gray-600">Status:</span>
                  <span className="text-red-600 font-semibold">Service Temporarily Unavailable</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                onClick={handleRetry}
                disabled={isRetrying}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center px-8 py-4 rounded-2xl font-semibold text-white shadow-lg transition-all duration-200 ${
                  isRetrying 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
                }`}
              >
                {isRetrying ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Retrying...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Try Again
                  </>
                )}
              </motion.button>

              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center px-8 py-4 bg-white/80 hover:bg-white text-gray-700 rounded-2xl font-semibold shadow-lg border border-gray-200 transition-all duration-200"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Go Home
                </motion.button>
              </Link>

              <button
                onClick={() => window.history.back()}
                className="flex items-center px-8 py-4 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-2xl font-semibold shadow-lg transition-all duration-200"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </button>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50"
            >
              <div className="flex items-center mb-4">
                <Wifi className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">System Status</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Database:</span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">Offline</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">API Gateway:</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">Degraded</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Authentication:</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">Operational</span>
                </div>
              </div>
            </motion.div>

            {/* Support Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-green-100/50"
            >
              <div className="flex items-center mb-4">
                <Phone className="w-6 h-6 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">Need Help?</h3>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">
                  If this problem persists, please contact our technical support team.
                </p>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="text-gray-500">Email:</span>
                    <span className="ml-2 text-blue-600 font-semibold">support@votesafe.gov.in</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">Phone:</span>
                    <span className="ml-2 text-blue-600 font-semibold">1800-VOTE-HELP</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">Reference ID:</span>
                    <span className="ml-2 font-mono text-gray-700 text-xs">{errorCode}-{Date.now().toString().slice(-6)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServerError; 