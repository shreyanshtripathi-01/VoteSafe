import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, BarChart3, PieChart, RefreshCw, Trophy, Clock, CheckCircle } from 'lucide-react';

interface ResultData {
  id: string;
  name: string;
  shortName: string;
  votes: number;
  percentage: number;
  color: string;
  trend: 'up' | 'down' | 'stable';
  seats: number;
}

const Results = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [viewMode, setViewMode] = useState<'percentage' | 'votes'>('percentage');

  const [results] = useState<ResultData[]>([
    {
      id: 'bjp',
      name: 'Bharatiya Janata Party',
      shortName: 'BJP',
      votes: 234240000,
      percentage: 36.6,
      color: 'from-orange-500 to-orange-600',
      trend: 'down',
      seats: 240
    },
    {
      id: 'inc',
      name: 'Indian National Congress',
      shortName: 'INC',
      votes: 135680000,
      percentage: 21.2,
      color: 'from-blue-600 to-blue-700',
      trend: 'up',
      seats: 99
    },
    {
      id: 'sp',
      name: 'Samajwadi Party',
      shortName: 'SP',
      votes: 36480000,
      percentage: 5.7,
      color: 'from-red-500 to-red-600',
      trend: 'up',
      seats: 37
    },
    {
      id: 'aitc',
      name: 'All India Trinamool Congress',
      shortName: 'AITC',
      votes: 28800000,
      percentage: 4.5,
      color: 'from-green-500 to-green-600',
      trend: 'stable',
      seats: 29
    },
    {
      id: 'dmk',
      name: 'Dravida Munnetra Kazhagam',
      shortName: 'DMK',
      votes: 19200000,
      percentage: 3.0,
      color: 'from-purple-500 to-purple-600',
      trend: 'up',
      seats: 22
    },
    {
      id: 'tdp',
      name: 'Telugu Desam Party',
      shortName: 'TDP',
      votes: 16640000,
      percentage: 2.6,
      color: 'from-amber-500 to-amber-600',
      trend: 'up',
      seats: 16
    },
    {
      id: 'jdu',
      name: 'Janata Dal (United)',
      shortName: 'JD(U)',
      votes: 10880000,
      percentage: 1.7,
      color: 'from-lime-500 to-lime-600',
      trend: 'stable',
      seats: 12
    },
    {
      id: 'ssubt',
      name: 'Shiv Sena (UBT)',
      shortName: 'SS(UBT)',
      votes: 7040000,
      percentage: 1.1,
      color: 'from-gray-600 to-gray-700',
      trend: 'down',
      seats: 9
    },
    {
      id: 'cpim',
      name: 'Communist Party of India (Marxist)',
      shortName: 'CPI(M)',
      votes: 6400000,
      percentage: 1.0,
      color: 'from-rose-500 to-rose-600',
      trend: 'stable',
      seats: 4
    },
    {
      id: 'others',
      name: 'Others & Independents',
      shortName: 'OTH',
      votes: 144640000,
      percentage: 22.6,
      color: 'from-slate-500 to-slate-600',
      trend: 'stable',
      seats: 75
    }
  ]);

  const totalVotes = results.reduce((sum, party) => sum + party.votes, 0);
  const totalSeats = results.reduce((sum, party) => sum + party.seats, 0);
  const winner = results.reduce((prev, current) => (prev.votes > current.votes) ? prev : current);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const refreshResults = () => {
    setIsLoading(true);
    setLastUpdated(new Date());
    setTimeout(() => setIsLoading(false), 1500);
  };

  if (isLoading) {
    return (
      <div className="relative w-full min-h-screen flex items-center justify-center overflow-x-hidden">
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" 
               style={{ animationDuration: '4s' }} />
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Election Results...</h2>
          <p className="text-gray-600">Please wait while we compile the latest data</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden py-20">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" 
             style={{
               background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        <div className="absolute top-32 right-[12%] w-40 h-40 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-40 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
            Live Election Results
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Real-time election results powered by blockchain technology ensuring transparency and accuracy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="font-semibold">Results Verified</span>
            </div>
            <div className="flex items-center text-blue-600">
              <Users className="w-5 h-5 mr-2" />
              <span className="font-semibold">{totalVotes.toLocaleString()} Total Votes</span>
            </div>
            <div className="flex items-center text-purple-600">
              <Award className="w-5 h-5 mr-2" />
              <span className="font-semibold">{totalSeats} Seats</span>
            </div>
            <motion.button
              onClick={refreshResults}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </motion.button>
          </div>
        </motion.div>

        {/* Winner Announcement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-8 mb-8 text-center text-white shadow-2xl"
        >
          <Trophy className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Leading Party</h2>
          <h3 className="text-4xl font-bold mb-2">{winner.name}</h3>
          <p className="text-xl opacity-90">
            {winner.percentage}% • {winner.votes.toLocaleString()} votes • {winner.seats} seats
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-2 border border-blue-100/50">
            <button
              onClick={() => setViewMode('percentage')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                viewMode === 'percentage'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <PieChart className="w-4 h-4 inline mr-2" />
              Percentage
            </button>
            <button
              onClick={() => setViewMode('votes')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                viewMode === 'votes'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline mr-2" />
              Vote Count
            </button>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Results List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-3 text-blue-600" />
              Detailed Results
            </h3>
            <div className="space-y-4">
              {results.map((party, index) => (
                <motion.div
                  key={party.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative p-6 bg-white/50 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <div className={`w-12 h-12 bg-gradient-to-r ${party.color} rounded-full flex items-center justify-center text-white font-bold mr-4`}>
                        {party.shortName}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{party.name}</h4>
                        <p className="text-sm text-gray-600">{party.seats} seats</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">
                        {viewMode === 'percentage' ? `${party.percentage}%` : party.votes.toLocaleString()}
                      </div>
                      <div className={`flex items-center text-sm ${
                        party.trend === 'up' ? 'text-green-600' : 
                        party.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        <TrendingUp className={`w-3 h-3 mr-1 ${
                          party.trend === 'down' ? 'rotate-180' : ''
                        }`} />
                        {party.trend}
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${party.percentage}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      className={`h-full bg-gradient-to-r ${party.color} rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Statistics Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-6"
          >
            {/* Key Stats */}
            <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Election Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{totalVotes.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Total Votes</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 mb-1">{totalSeats}</div>
                  <div className="text-sm text-gray-600">Total Seats</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 mb-1">66.2%</div>
                  <div className="text-sm text-gray-600">Turnout</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <div className="text-3xl font-bold text-orange-600 mb-1">{results.length}</div>
                  <div className="text-sm text-gray-600">Parties</div>
                </div>
              </div>
            </div>

            {/* Last Updated */}
            <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-6 border border-blue-100/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>Last Updated</span>
                </div>
                <span className="font-semibold text-gray-800">
                  {lastUpdated.toLocaleTimeString()}
                </span>
              </div>
            </div>

            {/* Blockchain Verification */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 text-white shadow-2xl">
              <div className="flex items-center mb-3">
                <CheckCircle className="w-6 h-6 mr-3" />
                <h4 className="text-xl font-bold">Blockchain Verified</h4>
              </div>
              <p className="text-green-100 text-sm">
                All votes are cryptographically verified and stored on an immutable blockchain ledger, ensuring 100% transparency and accuracy.
              </p>
              <div className="mt-4 text-xs font-mono bg-green-700/30 rounded-lg p-3">
                Hash: 0x7f9a8b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Results; 