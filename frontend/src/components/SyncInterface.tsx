import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, CheckCircle, XCircle, Clock, Upload } from 'lucide-react';
import offlineVoteStorage from '../services/offlineVoteStorage';

interface SyncInterfaceProps {
  isVisible: boolean;
  onClose: () => void;
}

const SyncInterface: React.FC<SyncInterfaceProps> = ({ isVisible, onClose }) => {
  const [isSync, setIsSync] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [syncResults, setSyncResults] = useState<{
    syncedCount: number;
    errors: string[];
  }>({ syncedCount: 0, errors: [] });
  const [votingStats, setVotingStats] = useState(offlineVoteStorage.getVotingStats());
  const [storageInfo, setStorageInfo] = useState(offlineVoteStorage.getStorageInfo());

  useEffect(() => {
    if (isVisible) {
      updateStats();
      const interval = setInterval(updateStats, 5000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const updateStats = () => {
    setVotingStats(offlineVoteStorage.getVotingStats());
    setStorageInfo(offlineVoteStorage.getStorageInfo());
  };

  const handleSync = async () => {
    setIsSync(true);
    setSyncStatus('syncing');
    setSyncProgress(0);

    try {
      const progressInterval = setInterval(() => {
        setSyncProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await offlineVoteStorage.syncVotesToServer();
      
      clearInterval(progressInterval);
      setSyncProgress(100);
      
      setSyncResults(result);
      setSyncStatus(result.success ? 'success' : 'error');
      
      // Clean up synced votes after successful sync
      if (result.success && result.syncedCount > 0) {
        setTimeout(() => {
          offlineVoteStorage.removeSyncedVotes();
          updateStats();
        }, 2000);
      }
      
    } catch (error) {
      setSyncStatus('error');
      setSyncResults({ syncedCount: 0, errors: [`Sync failed: ${error}`] });
    }
    
    setIsSync(false);
    updateStats();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all offline votes? This action cannot be undone.')) {
      offlineVoteStorage.clearAllVotes();
      updateStats();
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const getStorageColor = () => {
    if (storageInfo.percentage > 80) return 'text-red-600';
    if (storageInfo.percentage > 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full p-3 mr-4">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Offline Vote Sync</h2>
                    <p className="text-gray-600">Manage your offline votes and synchronization</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 rounded-2xl p-4">
                  <div className="flex items-center mb-2">
                    <Clock className="w-5 h-5 text-blue-600 mr-2" />
                    <span className="text-sm font-semibold text-blue-800">Total Votes</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{votingStats.totalVotes}</div>
                </div>
                <div className="bg-green-50 rounded-2xl p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-sm font-semibold text-green-800">Synced</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">{votingStats.syncedVotes}</div>
                </div>
                <div className="bg-orange-50 rounded-2xl p-4">
                  <div className="flex items-center mb-2">
                    <Upload className="w-5 h-5 text-orange-600 mr-2" />
                    <span className="text-sm font-semibold text-orange-800">Pending</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">{votingStats.unsyncedVotes}</div>
                </div>
              </div>

              {/* Storage Info */}
              <div className="bg-gray-50 rounded-2xl p-4 mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Storage Usage</span>
                  <span className={`text-sm font-bold ${getStorageColor()}`}>
                    {storageInfo.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      storageInfo.percentage > 80 ? 'bg-red-500' :
                      storageInfo.percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(storageInfo.percentage, 100)}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {Math.round(storageInfo.used / 1024)} KB used of ~5MB available
                </div>
              </div>

              {/* Sync Controls */}
              <div className="space-y-4">
                {votingStats.unsyncedVotes > 0 && (
                  <motion.button
                    onClick={handleSync}
                    disabled={isSync}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-2xl font-semibold text-white shadow-lg transition-all duration-200 ${
                      isSync 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700'
                    }`}
                  >
                    {isSync ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Syncing... {syncProgress}%
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <Upload className="w-5 h-5 mr-2" />
                        Sync {votingStats.unsyncedVotes} Vote{votingStats.unsyncedVotes !== 1 ? 's' : ''}
                      </div>
                    )}
                  </motion.button>
                )}

                {/* Sync Progress */}
                {isSync && (
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${syncProgress}%` }}
                    />
                  </div>
                )}

                {/* Sync Results */}
                {syncStatus !== 'idle' && !isSync && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl ${
                      syncStatus === 'success' 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-red-50 border border-red-200'
                    }`}
                  >
                    <div className="flex items-center mb-2">
                      {syncStatus === 'success' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mr-2" />
                      )}
                      <span className={`font-semibold ${
                        syncStatus === 'success' ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {syncStatus === 'success' ? 'Sync Successful!' : 'Sync Failed'}
                      </span>
                    </div>
                    <p className={`text-sm ${
                      syncStatus === 'success' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {syncStatus === 'success' 
                        ? `${syncResults.syncedCount} vote${syncResults.syncedCount !== 1 ? 's' : ''} synced successfully`
                        : `${syncResults.errors.length} error${syncResults.errors.length !== 1 ? 's' : ''} occurred`
                      }
                    </p>
                    {syncResults.errors.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {syncResults.errors.map((error, index) => (
                          <div key={index} className="text-xs text-red-600 bg-red-100 p-2 rounded">
                            {error}
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Clear All Button */}
                {votingStats.totalVotes > 0 && (
                  <motion.button
                    onClick={handleClearAll}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-2xl font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-all duration-200"
                  >
                    Clear All Votes
                  </motion.button>
                )}
              </div>

              {/* Last Vote Info */}
              {votingStats.lastVoteTime && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-500 text-center">
                    Last vote: {formatTimestamp(votingStats.lastVoteTime)}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SyncInterface;
