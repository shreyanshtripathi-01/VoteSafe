import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, Copy, Shield, Fingerprint, Clock, AlertCircle, Scan, QrCode } from 'lucide-react';

interface VerificationResult {
  status: 'verified' | 'invalid' | 'not_found';
  voteDetails?: {
    timestamp: string;
    blockNumber: number;
    transactionHash: string;
    constituency: string;
    candidateEncrypted: boolean;
  };
  message: string;
}

const Verify = () => {
  const [hash, setHash] = useState('');
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [inputMethod, setInputMethod] = useState<'manual' | 'qr'>('manual');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hash.trim()) {
      setError('Please enter a vote hash.');
      return;
    }
    
    setError('');
    setIsVerifying(true);
    setResult(null);

    // Simulate verification delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check against stored vote hash
    const storedHash = localStorage.getItem('userVoteHash');
    const storedDetails = localStorage.getItem('voteDetails');
    
    if (hash === storedHash && storedDetails) {
      const voteDetails = JSON.parse(storedDetails);
      setResult({
        status: 'verified',
        voteDetails: {
          timestamp: voteDetails.timestamp,
          blockNumber: Math.floor(Math.random() * 1000000) + 2000000,
          transactionHash: hash,
          constituency: 'Mumbai North West',
          candidateEncrypted: false
        },
        message: `Vote verified! Cast for ${voteDetails.candidateName} (${voteDetails.party})`
      });
    } else {
      // Show verification error for any hash that doesn't match
      setResult({
        status: 'invalid',
        message: 'Verification Error: This hash was not found in our secure blockchain. Please check your vote hash and try again.'
      });
    }
    
    setIsVerifying(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleQRScan = () => {
    // Mock QR scan - in real implementation, this would open camera
    setHash('0x1234567890abcdef1234567890abcdef12345678');
    setInputMethod('manual');
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden py-20">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-100 animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute inset-0 opacity-60" 
             style={{
               background: 'linear-gradient(45deg, rgba(34, 197, 94, 0.1) 0%, rgba(59, 130, 246, 0.2) 25%, rgba(34, 197, 94, 0.15) 50%, rgba(59, 130, 246, 0.1) 75%, transparent 100%)',
               animation: 'gradientFlow 8s ease-in-out infinite'
             }} />
        <div className="absolute top-32 right-[12%] w-40 h-40 rounded-full bg-gradient-to-r from-green-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-40 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-100/40 to-green-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-full p-4 shadow-2xl">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-800 bg-clip-text text-transparent mb-4">
            Verify Your Vote
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Verify your vote's authenticity and integrity using blockchain technology. 
            Enter your unique vote hash to confirm your vote was recorded correctly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Verification Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-green-100/50"
          >
            <div className="flex items-center mb-6">
              <Scan className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">Vote Verification</h2>
            </div>

            {/* Input Method Toggle */}
            <div className="flex mb-6 bg-gray-100 rounded-2xl p-1">
              <button
                onClick={() => setInputMethod('manual')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                  inputMethod === 'manual'
                    ? 'bg-white text-green-600 shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Fingerprint className="w-4 h-4 inline mr-2" />
                Manual Entry
              </button>
              <button
                onClick={() => setInputMethod('qr')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                  inputMethod === 'qr'
                    ? 'bg-white text-green-600 shadow-lg'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <QrCode className="w-4 h-4 inline mr-2" />
                QR Scan
              </button>
            </div>

            {inputMethod === 'manual' ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="hash" className="block text-sm font-semibold text-gray-700 mb-2">
                    Vote Hash *
                  </label>
                  <div className="relative">
                    <input
                      id="hash"
                      type="text"
                      value={hash}
                      onChange={(e) => setHash(e.target.value)}
                      className="w-full px-4 py-4 bg-white/80 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 font-mono text-sm"
                      placeholder="0x1234567890abcdef..."
                      disabled={isVerifying}
                    />
                    <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Enter the 64-character hash you received after voting
                  </p>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center p-4 bg-red-50 border border-red-200 rounded-2xl"
                  >
                    <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                    <span className="text-red-700">{error}</span>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isVerifying}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-2xl font-semibold text-white shadow-lg transition-all duration-200 ${
                    isVerifying
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700'
                  }`}
                >
                  {isVerifying ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Verifying...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Verify Vote
                    </div>
                  )}
                </motion.button>
              </form>
            ) : (
              <div className="text-center py-12">
                <motion.button
                  onClick={handleQRScan}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg"
                >
                  <QrCode className="w-6 h-6 mr-2 inline" />
                  Scan QR Code
                </motion.button>
                <p className="text-gray-500 mt-4">Scan the QR code from your vote receipt</p>
              </div>
            )}
          </motion.div>

          {/* Verification Result */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {result ? (
              <div className={`bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border ${
                result.status === 'verified' ? 'border-green-100/50' :
                result.status === 'invalid' ? 'border-red-100/50' : 'border-yellow-100/50'
              }`}>
                <div className="flex items-center mb-6">
                  {result.status === 'verified' ? (
                    <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
                  ) : result.status === 'invalid' ? (
                    <XCircle className="w-8 h-8 text-red-500 mr-3" />
                  ) : (
                    <AlertCircle className="w-8 h-8 text-yellow-500 mr-3" />
                  )}
                  <h3 className={`text-2xl font-bold ${
                    result.status === 'verified' ? 'text-green-700' :
                    result.status === 'invalid' ? 'text-red-700' : 'text-yellow-700'
                  }`}>
                    {result.status === 'verified' ? 'Vote Verified' :
                     result.status === 'invalid' ? 'Invalid Hash' : 'Vote Not Found'}
                  </h3>
                </div>

                <p className="text-gray-600 mb-6">{result.message}</p>

                {result.voteDetails && (
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-800 border-b border-gray-200 pb-2">Vote Details</h4>
                    <div className="grid grid-cols-1 gap-3 text-sm">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
                        <span className="text-gray-600">Block Number:</span>
                        <span className="font-mono font-semibold">{result.voteDetails.blockNumber}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                        <span className="text-gray-600">Timestamp:</span>
                        <span className="font-mono">{new Date(result.voteDetails.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-600">Transaction Hash:</span>
                          <button
                            onClick={() => copyToClipboard(result.voteDetails!.transactionHash)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <code className="text-xs bg-white p-2 rounded block overflow-hidden">
                          {result.voteDetails.transactionHash}
                        </code>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-xl">
                        <span className="text-gray-600">Constituency:</span>
                        <span className="font-semibold">{result.voteDetails.constituency}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-100/50">
                <div className="text-center text-gray-500">
                  <Clock className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Verify</h3>
                  <p>Enter your vote hash to begin verification</p>
                </div>
              </div>
            )}

            {/* How it Works */}
            <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50">
              <h3 className="text-xl font-bold text-gray-800 mb-4">How Verification Works</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-blue-600 font-bold text-xs">1</span>
                  </div>
                  <p>Your vote hash is checked against the immutable blockchain ledger</p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-blue-600 font-bold text-xs">2</span>
                  </div>
                  <p>Cryptographic signatures ensure the vote hasn't been tampered with</p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-blue-600 font-bold text-xs">3</span>
                  </div>
                  <p>Your privacy is maintained while confirming vote authenticity</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Verify; 