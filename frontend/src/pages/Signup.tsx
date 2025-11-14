import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Lock, Eye, EyeOff, Shield, Upload, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { uploadDocument, submitRegistration, getSessionStatus } from '../lib/api';

const Signup = () => {
  const [formData, setFormData] = useState({
    voterId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    pin: '',
    confirmPin: '',
    aadhaar: '',
    dateOfBirth: ''
  });
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();
  const [errorDocs, setErrorDocs] = useState('');
  const [sessionId] = useState(() => {
    const key = 'vs_session_id';
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    const s = 'SID-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    localStorage.setItem(key, s);
    return s;
  });

  interface DocumentType {
    id: string;
    name: string;
    icon: React.ElementType;
    required: boolean;
    file?: File;
  }
  const [documents, setDocuments] = useState<DocumentType[]>([
    { id: 'aadhaar', name: 'Aadhaar Card', icon: FileText, required: true },
    { id: 'driving', name: 'Driving License', icon: FileText, required: false },
    { id: 'pan', name: 'PAN Card', icon: FileText, required: false },
    { id: 'passport', name: 'Passport', icon: FileText, required: false },
    { id: 'marksheet', name: '10th/12th Marksheet', icon: FileText, required: false },
  ]);

  const handleFileUpload = async (docId: string, file: File) => {
    try {
      setErrorDocs('');
      setDocuments(prev => prev.map(d => d.id === docId ? { ...d, file } : d));
      const res = await uploadDocument(sessionId, docId, file);
      if (res.ok) showToast(`${docId.toUpperCase()} uploaded`, 'success');
    } catch (e) {
      console.error(e);
      setErrorDocs('Upload failed. Please use PDF/JPG/PNG up to 10MB.');
      showToast('Upload failed', 'error');
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || 
        !formData.phone || !formData.address || !formData.pin || !formData.confirmPin || 
        !formData.aadhaar || !formData.dateOfBirth) {
      setError('All fields are required.');
      return false;
    }
    if (formData.pin !== formData.confirmPin) {
      setError('PIN and Confirm PIN do not match.');
      return false;
    }
    if (formData.pin.length < 4) {
      setError('PIN must be at least 4 digits.');
      return false;
    }
    if (formData.aadhaar.length !== 12) {
      setError('Aadhaar number must be 12 digits.');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    // Require Aadhaar document upload
    const aadhaar = documents.find(d => d.id === 'aadhaar');
    if (!aadhaar?.file) {
      setErrorDocs('Please upload your Aadhaar document before submitting.');
      return;
    }
    
    setLoading(true);
    setError('');
    try {
      await submitRegistration(sessionId);
      setSubmitted(true);
      showToast('Submitted for manual review. You will be notified within 24 hours.', 'success');
    } catch (err) {
      console.error(err);
      setError('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
        <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-32 right-[15%] w-24 h-24 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
      </div>

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl mx-auto px-4 py-16"
      >
        <div className="max-w-5xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-4"
            >
              <Shield className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
              Register as E-Voter
            </h1>
            <p className="text-gray-600">Join the future of democratic participation</p>
          </div>

          {/* Personal Information Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">


            {/* First Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter first name"
                autoComplete="given-name"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter last name"
                autoComplete="family-name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Mail className="inline w-4 h-4 mr-2" />Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter email address"
                autoComplete="email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Phone className="inline w-4 h-4 mr-2" />Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="Enter 10-digit phone number"
                autoComplete="tel"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-2" />Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200 h-20 resize-none"
                placeholder="Enter complete address"
              />
            </div>

            {/* Aadhaar */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Aadhaar Number</label>
              <input
                type="text"
                value={formData.aadhaar}
                onChange={(e) => handleInputChange('aadhaar', e.target.value.replace(/\D/g, '').slice(0, 12))}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                placeholder="12-digit Aadhaar number"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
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
                  placeholder="Create secure PIN"
                  autoComplete="new-password"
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

            {/* Confirm PIN */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm PIN</label>
              <div className="relative">
                <input
                  type={showConfirmPin ? 'text' : 'password'}
                  value={formData.confirmPin}
                  onChange={(e) => handleInputChange('confirmPin', e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm transition-all duration-200"
                  placeholder="Confirm your PIN"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPin(!showConfirmPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors"
                >
                  {showConfirmPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Document Upload Section */}
          <div className="mb-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">Upload Identity Documents</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Please upload clear, readable copies of your identity documents for verification</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-3xl p-8 border border-blue-100/30 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {documents.map((doc) => (
                  <div key={doc.id} className="bg-white/90 backdrop-blur-sm rounded-2xl border border-blue-100/40 p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:bg-white">
                    <div className="flex items-center mb-5">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-md">
                        <doc.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-base">{doc.name}</h4>
                        {doc.required && (
                          <span className="inline-block text-xs text-red-600 font-semibold bg-red-50 px-2 py-1 rounded-full mt-1">Required</span>
                        )}
                      </div>
                    </div>
                    <div className="relative border-2 border-dashed border-blue-200 rounded-2xl p-6 text-center bg-blue-50/50 hover:bg-blue-50/80 transition-all duration-200 min-h-[120px] flex items-center justify-center">
                      {doc.file ? (
                        <div className="text-green-600">
                          <CheckCircle className="w-12 h-12 mx-auto mb-3" />
                          <p className="text-sm font-semibold text-gray-800 mb-1">{doc.file.name}</p>
                          <p className="text-xs text-green-600 font-medium">✓ Uploaded successfully</p>
                        </div>
                      ) : (
                        <div className="w-full">
                          <Upload className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                          <p className="text-base font-semibold text-gray-700 mb-2">Click to upload</p>
                          <p className="text-sm text-gray-500">PDF, JPG, PNG (Max 10MB)</p>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFileUpload(doc.id, file);
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {errorDocs && (
                <div className="mt-6 p-5 bg-red-50 border border-red-200 rounded-2xl text-red-700 flex items-center shadow-sm">
                  <AlertTriangle className="w-6 h-6 mr-4 flex-shrink-0" />
                  <span className="font-semibold text-base">{errorDocs}</span>
                </div>
              )}
              
              <div className="mt-6 p-5 bg-blue-50 border border-blue-200 rounded-2xl shadow-sm">
                <div className="flex items-start">
                  <Shield className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-base font-bold text-blue-800 mb-2">Document Security & Privacy</p>
                    <p className="text-sm text-blue-700 leading-relaxed">Your documents are encrypted and stored securely using industry-standard protocols. They will only be used for identity verification purposes and will be reviewed by our authorized verification team within 24 hours. We never share your personal information with third parties.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Voter ID Information */}
          <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl shadow-sm">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center mr-3">
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-green-800 text-lg">Voter ID Generation Process</span>
            </div>
            <p className="text-base text-green-700 leading-relaxed">
              Your unique Voter ID will be automatically generated and sent to you via email/SMS after our verification team approves your uploaded documents. This secure verification process typically takes up to 24 hours to ensure the authenticity of all submitted documents.
            </p>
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

          {/* Submit Button or Status */}
          {submitted ? (
            <div className="text-center">
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-green-800 font-semibold">Registration Submitted Successfully!</p>
                <p className="text-green-700 text-sm mt-1">Your application is under review. You'll be notified within 24 hours.</p>
              </div>
              <button
                onClick={async () => {
                  try {
                    const res = await getSessionStatus(sessionId);
                    if (res.ok) {
                      const status = res.data?.status || 'pending';
                      const voterId = res.data?.voter_id;
                      if (status === 'approved' && voterId) {
                        showToast(`Approved! Your Voter ID: ${voterId}`, 'success');
                      } else {
                        showToast(`Current status: ${status}`, 'info');
                      }
                    }
                  } catch (e) {
                    showToast('Unable to fetch status', 'error');
                  }
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-semibold transition-colors"
              >
                Check Status
              </button>
            </div>
          ) : (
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
                  Creating Account...
                </div>
              ) : (
                'Register as E-Voter'
              )}
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </motion.button>
          )}

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                Login here
              </Link>
            </p>
          </div>
        </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;