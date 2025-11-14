import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft, Vote, Shield } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-x-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" 
             style={{
               background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        <div className="absolute top-20 left-[8%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-32 right-[12%] w-24 h-24 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <div className="w-full max-w-4xl mx-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-12 border border-blue-100/50"
        >
          {/* Animated 404 */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
              4<motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block"
              >0</motion.span>4
            </h1>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops! Page Not Found</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have gone missing. It might have been moved, deleted, or you entered the wrong URL.
              Let's get you back on track!
            </p>
          </motion.div>

          {/* Navigation Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            <motion.a
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              <Home className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Home</span>
              <span className="text-sm opacity-80">Back to main</span>
            </motion.a>

            <motion.a
              href="/login"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              <Vote className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Login</span>
              <span className="text-sm opacity-80">Access voting</span>
            </motion.a>

            <motion.a
              href="/signup"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              <Search className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Register</span>
              <span className="text-sm opacity-80">Join platform</span>
            </motion.a>

            <motion.a
              href="/verify"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center p-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              <Shield className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Verify</span>
              <span className="text-sm opacity-80">Check your vote</span>
            </motion.a>
          </motion.div>

          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={() => window.history.back()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;