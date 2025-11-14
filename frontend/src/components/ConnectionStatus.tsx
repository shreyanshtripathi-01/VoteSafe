import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, Satellite, Globe, Signal, AlertTriangle, CheckCircle } from 'lucide-react';

interface ConnectionStatusProps {
  onModeChange?: (mode: 'online' | 'satellite') => void;
  onOpenSync?: () => void;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ onModeChange, onOpenSync }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionMode, setConnectionMode] = useState<'online' | 'satellite'>('online');
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor' | 'offline'>('excellent');
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (connectionMode === 'satellite') {
        setConnectionMode('online');
        onModeChange?.('online');
      }
      updateConnectionQuality();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setConnectionQuality('offline');
      setConnectionMode('satellite');
      onModeChange?.('satellite');
    };

    const updateConnectionQuality = () => {
      if (!navigator.onLine) {
        setConnectionQuality('offline');
        return;
      }

      // Simulate connection quality check
      const mockSpeed = Math.random() * 100;
      if (mockSpeed > 25) setConnectionQuality('excellent');
      else if (mockSpeed > 10) setConnectionQuality('good');
      else if (mockSpeed > 1) setConnectionQuality('poor');
      else setConnectionQuality('offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    updateConnectionQuality();

    const interval = setInterval(updateConnectionQuality, 10000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, [connectionMode, onModeChange]);


  const getStatusColor = () => {
    if (connectionMode === 'satellite') return 'from-purple-500 to-indigo-600';
    switch (connectionQuality) {
      case 'excellent': return 'from-green-500 to-emerald-600';
      case 'good': return 'from-blue-500 to-blue-600';
      case 'poor': return 'from-yellow-500 to-orange-600';
      case 'offline': return 'from-red-500 to-red-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = () => {
    if (connectionMode === 'satellite') return <Satellite className="w-4 h-4" />;
    if (!isOnline) return <WifiOff className="w-4 h-4" />;
    switch (connectionQuality) {
      case 'excellent': return <Wifi className="w-4 h-4" />;
      case 'good': return <Signal className="w-4 h-4" />;
      case 'poor': return <AlertTriangle className="w-4 h-4" />;
      default: return <WifiOff className="w-4 h-4" />;
    }
  };

  const getStatusText = () => {
    if (connectionMode === 'satellite') return 'Satellite Mode';
    if (!isOnline) return 'Offline';
    switch (connectionQuality) {
      case 'excellent': return 'Excellent';
      case 'good': return 'Good';
      case 'poor': return 'Poor';
      case 'offline': return 'No Connection';
      default: return 'Unknown';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <motion.button
          onClick={() => setShowDetails(!showDetails)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full text-white font-semibold shadow-lg transition-all duration-200 bg-gradient-to-r ${getStatusColor()}`}
        >
          {getStatusIcon()}
          <span className="text-sm">{getStatusText()}</span>
        </motion.button>

        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full right-0 mt-2 w-80 bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/50 p-6"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    Connection Status
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-gray-600">Internet:</span>
                      <div className="flex items-center">
                        {isOnline ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                            <span className="text-green-600 font-semibold">Online</span>
                          </>
                        ) : (
                          <>
                            <WifiOff className="w-4 h-4 text-red-500 mr-1" />
                            <span className="text-red-600 font-semibold">Offline</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-gray-600">Quality:</span>
                      <span className={`font-semibold capitalize ${
                        connectionQuality === 'excellent' ? 'text-green-600' :
                        connectionQuality === 'good' ? 'text-blue-600' :
                        connectionQuality === 'poor' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {connectionQuality}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Voting Mode</h3>
                  <div className="flex space-x-2">
                    <motion.button
                      onClick={() => {
                        setConnectionMode('online');
                        onModeChange?.('online');
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                        connectionMode === 'online'
                          ? 'bg-blue-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      } ${!isOnline ? 'opacity-50 cursor-not-allowed' : ''}`}
                      disabled={!isOnline}
                    >
                      <Wifi className="w-4 h-4 mx-auto mb-1" />
                      <div className="text-xs">Online</div>
                    </motion.button>
                    <motion.button
                      onClick={() => {
                        setConnectionMode('satellite');
                        onModeChange?.('satellite');
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                        connectionMode === 'satellite'
                          ? 'bg-purple-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Satellite className="w-4 h-4 mx-auto mb-1" />
                      <div className="text-xs">Satellite</div>
                    </motion.button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {connectionMode === 'satellite' 
                      ? 'Votes stored locally and synced when connection is restored'
                      : 'Votes submitted immediately to server'
                    }
                  </p>
                  
                  {connectionMode === 'satellite' && onOpenSync && (
                    <motion.button
                      onClick={onOpenSync}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-3 py-2 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 shadow-lg"
                    >
                      Manage Offline Votes
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ConnectionStatus;
