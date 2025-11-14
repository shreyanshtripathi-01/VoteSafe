import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, FileCheck, Vote, Clock, CheckCircle, XCircle, LogOut, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Admin {
  id: number;
  name: string;
  role: string;
  username: string;
}

interface Verification {
  verification_id: number;
  voter_id: string;
  name: string;
  mobile_number: string;
  document_type: string;
  document_number: string;
  uploaded_at: string;
  status: string;
}

interface Stats {
  verified_voters: number;
  pending_verifications: number;
  total_votes: number;
  approved_documents: number;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [pendingVerifications, setPendingVerifications] = useState<Verification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVerification, setSelectedVerification] = useState<Verification | null>(null);

  useEffect(() => {
    const adminData = localStorage.getItem('admin_user');
    if (!adminData) {
      navigate('/admin/login', { replace: true });
      return;
    }
    setAdmin(JSON.parse(adminData));
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // No backend yet: load demo stats and verifications
    await new Promise((r) => setTimeout(r, 400));
    setStats({
      verified_voters: 1245,
      pending_verifications: 2,
      total_votes: 3567,
      approved_documents: 1200,
    });
    setPendingVerifications([
      {
        verification_id: 101,
        voter_id: 'VTR123456',
        name: 'Aman Gupta',
        mobile_number: '9876543210',
        document_type: 'Aadhaar',
        document_number: 'XXXX-XXXX-1234',
        uploaded_at: new Date(Date.now() - 3600_000).toISOString(),
        status: 'pending',
      },
      {
        verification_id: 102,
        voter_id: 'VTR654321',
        name: 'Priya Sharma',
        mobile_number: '9988776655',
        document_type: 'PAN',
        document_number: 'ABCDE1234F',
        uploaded_at: new Date(Date.now() - 7200_000).toISOString(),
        status: 'pending',
      },
    ]);
    setLoading(false);
  };

  const handleVerification = async (verificationId: number, action: 'approve' | 'reject') => {
    // Update local state only
    setPendingVerifications((prev) => prev.filter((v) => v.verification_id !== verificationId));
    setStats((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        pending_verifications: Math.max(0, prev.pending_verifications - 1),
        approved_documents: action === 'approve' ? prev.approved_documents + 1 : prev.approved_documents,
      };
    });
    setSelectedVerification(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_user');
    navigate('/admin/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-semibold text-gray-900">VoteSafe Admin Portal</h1>
                <p className="text-sm text-gray-500">Document Verification System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{admin?.name}</p>
                <p className="text-xs text-gray-500">{admin?.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats?.verified_voters || 0}</p>
                <p className="text-sm text-gray-500">Verified Voters</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats?.pending_verifications || 0}</p>
                <p className="text-sm text-gray-500">Pending Reviews</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Vote className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats?.total_votes || 0}</p>
                <p className="text-sm text-gray-500">Total Votes</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FileCheck className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats?.approved_documents || 0}</p>
                <p className="text-sm text-gray-500">Approved Documents</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pending Verifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100"
        >
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Pending Document Verifications</h2>
            <p className="text-sm text-gray-500">Review and approve voter ID applications</p>
          </div>

          <div className="divide-y divide-gray-100">
            {pendingVerifications.length === 0 ? (
              <div className="p-8 text-center">
                <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No pending verifications</p>
              </div>
            ) : (
              pendingVerifications.map((verification) => (
                <div key={verification.verification_id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h3 className="text-sm font-medium text-gray-900">{verification.name}</h3>
                          <p className="text-sm text-gray-500">{verification.mobile_number}</p>
                        </div>
                        <div className="px-2 py-1 bg-blue-100 rounded-full">
                          <p className="text-xs font-medium text-blue-800">{verification.document_type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">ID: {verification.voter_id}</p>
                          <p className="text-xs text-gray-500">Doc: {verification.document_number}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedVerification(verification)}
                        className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Review
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Verification Modal */}
      {selectedVerification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Document Verification</h3>
            
            <div className="space-y-3 mb-6">
              <div>
                <label className="text-sm font-medium text-gray-600">Applicant Name</label>
                <p className="text-gray-900">{selectedVerification.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Mobile Number</label>
                <p className="text-gray-900">{selectedVerification.mobile_number}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Voter ID</label>
                <p className="text-gray-900 font-mono">{selectedVerification.voter_id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Document Type</label>
                <p className="text-gray-900">{selectedVerification.document_type}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Document Number</label>
                <p className="text-gray-900">{selectedVerification.document_number}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Submitted</label>
                <p className="text-gray-900">{new Date(selectedVerification.uploaded_at).toLocaleString()}</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => handleVerification(selectedVerification.verification_id, 'approve')}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </button>
              <button
                onClick={() => handleVerification(selectedVerification.verification_id, 'reject')}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </button>
              <button
                onClick={() => setSelectedVerification(null)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
