import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Shield, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { uploadDocument, submitRegistration, getSessionStatus } from '../lib/api';

interface DocumentType {
  id: string;
  name: string;
  icon: React.ElementType;
  required: boolean;
  verified: boolean;
  file?: File;
}

const VoterIdGeneration = () => {
  const [step, setStep] = useState<'upload' | 'submitted'>('upload');
  const [documents, setDocuments] = useState<DocumentType[]>([
    { id: 'aadhaar', name: 'Aadhaar Card', icon: FileText, required: true, verified: false },
    { id: 'driving', name: 'Driving License', icon: FileText, required: false, verified: false },
    { id: 'pan', name: 'PAN Card', icon: FileText, required: false, verified: false },
    { id: 'passport', name: 'Passport', icon: FileText, required: false, verified: false },
    { id: 'marksheet', name: '10th/12th Marksheet', icon: FileText, required: false, verified: false },
  ]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [sessionId] = useState(() => {
    const key = 'vs_session_id';
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    const s = 'SID-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    localStorage.setItem(key, s);
    return s;
  });

  

  const handleFileUpload = async (docId: string, file: File) => {
    try {
      setError('');
      // Optimistically show file
      setDocuments(prev => prev.map(doc => doc.id === docId ? { ...doc, file } : doc));
      const res = await uploadDocument(sessionId, docId, file);
      if (res.ok) {
        showToast(`${docId.toUpperCase()} uploaded`, 'success');
      }
    } catch (e) {
      console.error(e);
      showToast('Upload failed', 'error');
      setError('Upload failed. Please try again.');
    }
  };

  const handleSubmitForReview = async () => {
    setIsVerifying(true);
    setError('');
    const aadhaar = documents.find(doc => doc.id === 'aadhaar');
    if (!aadhaar?.file) {
      setError('Aadhaar card is required before submission');
      setIsVerifying(false);
      return;
    }
    try {
      await submitRegistration(sessionId);
      showToast('Submitted for manual review. You will be notified.', 'success');
      setStep('submitted');
    } catch (e) {
      console.error(e);
      setError('Submission failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Full-viewport Animated Background (under header/footer) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="relative z-10 w-full px-0 py-20">
        <AnimatePresence mode="wait">
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="text-center mb-12 px-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-6 w-20 h-20 mx-auto mb-6"
                >
                  <Shield className="w-8 h-8 text-white" />
                </motion.div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Generate Your Voter ID</h1>
                <p className="text-xl text-gray-600">
                  Upload your verified government documents to generate a secure, unique voter ID for the VoteSafe platform.
                </p>
              </div>

              <div className="px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 mb-12">
                  {documents.map((doc) => (
                    <TiltCard key={doc.id}>
                      <div className="bg-white/25 backdrop-blur-sm rounded-lg shadow-none p-6 h-full border border-blue-100/40">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <doc.icon className="w-6 h-6 text-blue-600 mr-3" />
                            <span className="font-semibold text-gray-800">{doc.name}</span>
                            {doc.required && (
                              <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-full border border-red-200/70 ml-2">
                                Required
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="relative border border-dashed border-blue-200 rounded-lg p-4 text-center bg-white/30">
                          {doc.file ? (
                            <div className="text-green-600">
                              <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                              <p className="text-sm font-medium">{doc.file.name}</p>
                              <p className="text-xs text-gray-500">Ready for verification</p>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-sm text-gray-600 mb-2">Click to upload</p>
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileUpload(doc.id, file);
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              />
                            </>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-md mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-center"
                >
                  <AlertTriangle className="w-5 h-5 text-red-500 mx-auto mb-2" />
                  <p className="text-red-600 font-medium">{error}</p>
                </motion.div>
              )}
              {/* Submit for manual review */}
              <div className="text-center">
                <MagneticButton
                  onClick={handleSubmitForReview}
                  disabled={isVerifying || !documents.find(doc => doc.id === 'aadhaar')?.file}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                    documents.find(doc => doc.id === 'aadhaar')?.file && !isVerifying
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl hover:shadow-2xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isVerifying ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </div>
                  ) : (
                    'Submit for Manual Review'
                  )}
                </MagneticButton>
              </div>
            </motion.div>
          )}

          {step === 'submitted' && (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full text-center"
            >
              <div className="w-full px-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 w-full max-w-2xl mx-auto mb-6 text-white"
                >
                  <Clock className="w-12 h-12 text-white mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Submitted for Manual Verification</h2>
                  <p className="text-lg opacity-90">
                    Thank you. Please allow up to 24 hours for our team to verify your documents. You will receive your Voter ID via email or SMS once approved.
                  </p>
                </motion.div>

                {/* Status helper */}
                <div className="bg-white/80 rounded-2xl p-6 mb-8">
                  <h3 className="font-bold text-gray-800 mb-3">Check Status</h3>
                  <p className="text-sm text-gray-600 mb-4">Use this button to check your submission status.</p>
                  <button
                    onClick={async () => {
                      try {
                        const res = await getSessionStatus(sessionId);
                        if (res.ok) {
                          const status = res.data?.status || 'pending';
                          showToast(`Current status: ${status}`, 'info');
                        }
                      } catch (e) {
                        showToast('Unable to fetch status', 'error');
                      }
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Check Status
                  </button>
                </div>

                <div className="flex justify-center space-x-4">
                  <MagneticButton
                    onClick={() => navigate('/')}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Back to Home
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VoterIdGeneration;
