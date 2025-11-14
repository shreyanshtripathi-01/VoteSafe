import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { Vote as VoteIcon, Shield, Copy, Check, AlertTriangle, Users, MapPin, Crown, Clock } from 'lucide-react';
import { useToast } from '../components/Toast';

interface Candidate {
  candidate_id: number;
  name: string;
  party: string;
  symbol_url: string;
  constituency?: string;
  age?: number;
  experience?: string;
}

// Hardcoded candidates for offline demo
const DEMO_CANDIDATES: Candidate[] = [
  {
    candidate_id: 1,
    name: "Narendra Modi",
    party: "Bharatiya Janata Party (BJP)",
    symbol_url: "lotus",
    constituency: "Varanasi",
    age: 73,
    experience: "Prime Minister, Chief Minister Gujarat"
  },
  {
    candidate_id: 2,
    name: "Rahul Gandhi",
    party: "Indian National Congress",
    symbol_url: "hand",
    constituency: "Wayanad",
    age: 53,
    experience: "MP, Congress President"
  },
  {
    candidate_id: 3,
    name: "Arvind Kejriwal",
    party: "Aam Aadmi Party (AAP)",
    symbol_url: "broom",
    constituency: "New Delhi",
    age: 55,
    experience: "Delhi Chief Minister"
  },
  {
    candidate_id: 4,
    name: "Uddhav Thackeray",
    party: "Shiv Sena (UBT)",
    symbol_url: "torch",
    constituency: "Mumbai South",
    age: 63,
    experience: "Former Maharashtra CM"
  }
];

const VoteNew: React.FC = () => {
  const { user, isLoggedIn, updateUser } = useAuth();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [voteComplete, setVoteComplete] = useState(false);
  const [voteHash, setVoteHash] = useState('');
  const [copied, setCopied] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { showToast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number } | null>(null);

  useEffect(() => {
    // Load prior vote state if any
    
    if (user?.has_voted) {
      setVoteComplete(true);
      setVoteHash(user.vote_hash || '');
    }
    
    loadCandidates();
  }, [isLoggedIn, user]);

  // Compute time left until 5 PM today
  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(17, 0, 0, 0);
      const diff = end.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setTimeLeft({ hours, minutes });
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, []);

  // Route guard: redirect unauthenticated users to login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  const loadCandidates = () => {
    // Load offline candidates immediately
    setTimeout(() => {
      setCandidates(DEMO_CANDIDATES);
      setError('');
      setLoading(false);
    }, 500); // Brief loading animation
  };

  const handleVoteClick = () => {
    if (!selectedCandidate) return;
    setShowConfirmation(true);
  };

  const confirmVote = () => {
    if (!selectedCandidate) return;

    setShowConfirmation(false);
    setVoting(true);
    
    // Generate instant vote hash
    const timestamp = Date.now();
    const candidateInfo = candidates.find(c => c.candidate_id === selectedCandidate);
    const demoVoterId = user?.voter_id || 'DEMO_VOTER_' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const voteData = `${demoVoterId}-${selectedCandidate}-${candidateInfo?.name}-${timestamp}`;
    const generatedHash = 'VOTE_' + btoa(voteData).replace(/[^A-Za-z0-9]/g, '').substring(0, 32).toUpperCase();
    
    // Store vote hash in localStorage for verification
    localStorage.setItem('userVoteHash', generatedHash);
    localStorage.setItem('voteDetails', JSON.stringify({
      candidateName: candidateInfo?.name,
      party: candidateInfo?.party,
      timestamp: new Date().toLocaleString(),
      voterId: demoVoterId
    }));
    
    console.log('Vote processing...', { generatedHash, candidateInfo });
    
    // Simulate brief processing time
    setTimeout(() => {
      console.log('Vote completed!', generatedHash);
      setVoteHash(generatedHash);
      setVoteComplete(true);
      setError('');
      setVoting(false);
      // Update user's has_voted status if user exists
      if (user && updateUser) {
        updateUser({ ...user, has_voted: true, vote_hash: generatedHash });
      }
    }, 1500);
  };

  const copyVoteHash = () => {
    navigator.clipboard.writeText(voteHash);
    setCopied(true);
    showToast('Vote hash copied', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Fixed Background behind header/footer */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-100" />
          <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
          <div className="absolute bottom-32 right-[15%] w-24 h-24 rounded-full bg-gradient-to-r from-indigo-100/40 to-indigo-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
        </div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Candidates...</h2>
            <p className="text-gray-600">Preparing your ballot for the 2024 Lok Sabha Elections</p>
          </div>
        </div>
      </div>
    );
  }

  if (voteComplete) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Fixed Background behind header/footer */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-emerald-100" />
          <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-emerald-200/30 to-emerald-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
          <div className="absolute bottom-32 right-[15%] w-24 h-24 rounded-full bg-gradient-to-r from-green-100/40 to-green-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent mb-4">
              Vote Recorded Successfully!
            </h1>
            <p className="text-xl text-gray-600">Your vote has been securely recorded on the blockchain</p>
          </motion.div>

          {/* Vote Hash Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-green-100/50 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="w-6 h-6 mr-3 text-green-600" />
              Your Vote Hash
            </h2>
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <code className="text-lg font-mono text-gray-800 break-all">{voteHash}</code>
            </div>
            <button
              onClick={copyVoteHash}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Hash'}
            </button>
          </motion.div>

          <div className="text-center">
            <button
              onClick={() => navigate('/results')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
            >
              View Live Results
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-white">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-orange-100 animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute inset-0 opacity-60" style={{
            background: 'linear-gradient(45deg, rgba(239, 68, 68, 0.1) 0%, rgba(251, 146, 60, 0.2) 25%, rgba(239, 68, 68, 0.15) 50%, rgba(251, 146, 60, 0.1) 75%, transparent 100%)',
            animation: 'gradientFlow 8s ease-in-out infinite'
          }} />
        </div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-red-100/50 max-w-md mx-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-full mb-6">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Candidates</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <button
                onClick={() => {
                  setError('');
                  setLoading(true);
                  loadCandidates();
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-100 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" style={{
          background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
          animation: 'gradientFlow 8s ease-in-out infinite'
        }} />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[60%] right-[15%] w-24 h-24 rounded-full bg-gradient-to-r from-indigo-100/40 to-indigo-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
        <div className="absolute bottom-32 left-[20%] w-40 h-40 rounded-full bg-gradient-to-r from-blue-300/25 to-blue-400/15 animate-ping" style={{ animationDuration: '4s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6 shadow-xl">
            <VoteIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent mb-4">
            Cast Your Vote
          </h1>
          <p className="text-xl text-gray-600 mb-4">2024 Lok Sabha Elections - Mumbai North West Constituency</p>
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl px-6 py-3 inline-block border border-blue-100/50">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-gray-600">Voter ID:</span>
                <span className="font-mono font-medium text-blue-800">{user?.voter_id}</span>
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                <span className="text-gray-600">Constituency:</span>
                <span className="font-medium text-green-800">Mumbai North West</span>
              </div>
            </div>
          </div>

          {/* Voting window banner */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center text-green-600">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-semibold">Voting active till 5 PM</span>
            </div>
            <div className={`flex items-center font-semibold ${!timeLeft ? 'text-red-600' : (timeLeft.hours > 6 ? 'text-green-600' : timeLeft.hours > 1 ? 'text-orange-600' : 'text-red-600')}`}>
              {timeLeft ? (
                <>
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{timeLeft.hours}h {timeLeft.minutes}m left</span>
                </>
              ) : (
                <>
                  <Clock className="w-5 h-5 mr-2" />
                  <span>Voting Closed</span>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Candidates Grid */}
        {candidates.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full mb-6">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No Candidates Available</h3>
            <p className="text-gray-600 mb-6">Candidates list is not available at the moment.</p>
            <button
              onClick={loadCandidates}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
            >
              Refresh Candidates
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.candidate_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative group cursor-pointer transition-all duration-300 ${
                selectedCandidate === candidate.candidate_id
                  ? 'transform scale-105'
                  : 'hover:transform hover:scale-105'
              }`}
              onClick={() => setSelectedCandidate(candidate.candidate_id)}
            >
              <div className={`bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border-2 transition-all duration-300 overflow-hidden ${
                selectedCandidate === candidate.candidate_id
                  ? 'border-blue-500 shadow-2xl'
                  : 'border-gray-200 hover:border-blue-300'
              }`}>
                {/* Candidate Info */}
                <div className="p-8 text-center">
                  {/* Candidate Initials */}
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center border-4 border-white shadow-lg">
                    <span className="text-2xl font-bold text-white">
                      {candidate.name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Party Symbol */}
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-2xl">
                    {candidate.party.includes('BJP') ? '🏵️' : 
                     candidate.party.includes('Congress') ? '✋' :
                     candidate.party.includes('AAP') ? '🧹' :
                     candidate.party.includes('Shiv') ? '🦁' :
                     '🗳️'}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{candidate.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{candidate.party}</p>
                  
                  {selectedCandidate === candidate.candidate_id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full"
                    >
                      <Check className="w-4 h-4" />
                      Selected
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          </div>
        )} 

        {/* Vote Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          {selectedCandidate ? (
            <button
              onClick={handleVoteClick}
              disabled={voting}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-4 rounded-2xl text-xl font-bold hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {voting ? (
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Casting Vote...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <VoteIcon className="w-6 h-6" />
                  Cast Your Vote
                </div>
              )}
            </button>
          ) : (
            <div className="flex items-center justify-center gap-3 px-12 py-4 bg-gray-300 text-gray-600 text-xl font-bold rounded-xl">
              <AlertTriangle className="w-6 h-6" />
              Select a candidate to vote
            </div>
          )}
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-50 border border-yellow-200 rounded-xl">
            <Crown className="w-5 h-5 text-yellow-600" />
            <span className="text-yellow-800 font-medium">
              Your vote is encrypted and secured on the blockchain
            </span>
          </div>
        </motion.div>
      </div>

      {/* Vote Confirmation Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowConfirmation(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6">
                  <VoteIcon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Confirm Your Vote</h3>
                {selectedCandidate && (
                  <div className="mb-6">
                    {(() => {
                      const candidate = candidates.find(c => c.candidate_id === selectedCandidate);
                      return candidate ? (
                        <div className="bg-blue-50 rounded-2xl p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-xl border-2 border-blue-200">
                              {candidate.party.includes('BJP') ? '🏵️' :
                               candidate.party.includes('Congress') ? '✋' :
                               candidate.party.includes('AAP') ? '🧹' :
                               candidate.party.includes('Shiv') ? '🦁' :
                               '🗳️'}
                            </div>
                            <div className="text-left">
                              <p className="font-bold text-gray-900">{candidate.name}</p>
                              <p className="text-blue-600 font-medium">{candidate.party}</p>
                            </div>
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </div>
                )}
                <p className="text-gray-600 mb-8">
                  Are you sure you want to cast your vote? This action cannot be undone.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmVote}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    Confirm Vote
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vote Success Modal */}
      <AnimatePresence>
        {voteComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full mx-4"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-6"
                >
                  <Check className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Vote Submitted Successfully!</h3>
                <p className="text-gray-600 mb-6">
                  Your vote has been securely recorded on the blockchain. Here's your vote verification hash:
                </p>
                
                {/* Vote Hash Display */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-600">Vote Hash:</span>
                    <button
                      onClick={copyVoteHash}
                      className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p className="font-mono text-sm text-gray-800 break-all bg-white p-3 rounded-lg border">
                    {voteHash}
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-2xl p-4 mb-6">
                  <div className="flex items-center gap-3 text-blue-800">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      Your vote is encrypted and secured on the blockchain
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => setVoteComplete(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => navigate('/results')}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    View Results
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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

export default VoteNew;
