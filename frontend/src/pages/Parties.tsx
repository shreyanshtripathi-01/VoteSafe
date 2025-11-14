import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, Clock } from 'lucide-react';
import { useToast } from '../components/Toast';

interface Party {
  id: string;
  name: string;
  shortName: string;
  color: string;
  description: string;
  leader: string;
  founded: string;
  seats: number;
  manifesto: string[];
}

const Parties = () => {
  const { showToast } = useToast();
  // Voting actions removed for Parties page; manifesto download coming soon
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number } | null>(null);

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(17, 0, 0, 0); // 5 PM today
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

  const parties: Party[] = [
    {
      id: 'bjp',
      name: 'Bharatiya Janata Party',
      shortName: 'BJP',
      color: 'from-orange-500 to-orange-600',
      description: 'Center-right political party focused on Hindu nationalism, economic development, and strong governance.',
      leader: 'Narendra Modi',
      founded: '1980',
      seats: 303,
      manifesto: ['Digital India Initiative', 'Make in India', 'Ayushman Bharat', 'Swachh Bharat Mission']
    },
    {
      id: 'inc',
      name: 'Indian National Congress',
      shortName: 'INC',
      color: 'from-blue-500 to-blue-600',
      description: 'Center-left political party with focus on secularism, social justice, and inclusive development.',
      leader: 'Mallikarjun Kharge',
      founded: '1885',
      seats: 52,
      manifesto: ['NYAY Scheme', 'Right to Apprenticeship', 'Women Empowerment', 'Healthcare for All']
    },
    {
      id: 'aap',
      name: 'Aam Aadmi Party',
      shortName: 'AAP',
      color: 'from-indigo-500 to-indigo-600',
      description: 'Anti-corruption party focused on transparency, education, healthcare, and common people\'s issues.',
      leader: 'Arvind Kejriwal',
      founded: '2012',
      seats: 62,
      manifesto: ['Free Education', 'Free Healthcare', 'Corruption-free Governance', 'Women Safety']
    },
    {
      id: 'tmc',
      name: 'All India Trinamool Congress',
      shortName: 'AITC',
      color: 'from-teal-500 to-teal-600',
      description: 'Regional party focused on federalism, cultural identity, and grassroots development.',
      leader: 'Mamata Banerjee',
      founded: '1998',
      seats: 22,
      manifesto: ['Ma-Mati-Manush', 'Rural Development', 'Cultural Preservation', 'Social Welfare']
    },
    {
      id: 'sp',
      name: 'Samajwadi Party',
      shortName: 'SP',
      color: 'from-red-500 to-red-600',
      description: 'Socialist party advocating for social justice, backward class welfare, and secular governance.',
      leader: 'Akhilesh Yadav',
      founded: '1992',
      seats: 5,
      manifesto: ['Backward Class Welfare', 'Free Laptop Scheme', 'Pension Scheme', 'Farmer Support']
    },
    {
      id: 'bsp',
      name: 'Bahujan Samaj Party',
      shortName: 'BSP',
      color: 'from-purple-500 to-purple-600',
      description: 'Party representing Dalits, Adivasis, and other marginalized communities.',
      leader: 'Mayawati',
      founded: '1984',
      seats: 10,
      manifesto: ['Dalit Empowerment', 'Social Justice', 'Reservation Policy', 'Educational Access']
    }
  ];

  // All vote actions removed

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
        <div className="absolute top-40 right-[10%] w-36 h-36 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-40 left-[8%] w-28 h-28 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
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
            Choose Your Representative
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exercise your democratic right by selecting the political party that best represents your values and vision for the future.
          </p>
          <div className="flex items-center justify-center mt-6 space-x-6">
            <div className="flex items-center text-blue-600">
              <Users className="w-5 h-5 mr-2" />
              <span className="font-semibold">6 Parties</span>
            </div>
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

        {/* Party Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {parties.map((party, index) => (
            <motion.div
              key={party.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-blue-100/50 relative overflow-hidden group"
            >
              {/* Party Header */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${party.color} rounded-full text-white font-bold text-2xl mb-4 shadow-lg`}>
                  {party.shortName}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{party.name}</h3>
                <p className="text-gray-600 leading-relaxed">{party.description}</p>
              </div>

              {/* Party Details */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-600">Leader:</span>
                  <span className="text-sm font-bold text-gray-800">{party.leader}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-600">Founded:</span>
                  <span className="text-sm font-bold text-gray-800">{party.founded}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-600">Current Seats:</span>
                  <span className="text-sm font-bold text-gray-800">{party.seats}</span>
                </div>
              </div>

              {/* Key Manifesto Points */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-700 mb-3">Key Manifesto Points:</h4>
                <div className="space-y-2">
                  {party.manifesto.slice(0, 3).map((point, idx) => (
                    <div key={idx} className="flex items-center text-xs text-gray-600">
                      <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>

              {/* Manifesto Button (coming soon) */}
              <motion.button
                onClick={() => showToast('Manifesto download coming soon', 'info')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-200 relative overflow-hidden group bg-gradient-to-r ${party.color} hover:shadow-xl`}
              >
                Download Manifesto
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Vote Confirmation Modal removed */}
      </div>
    </div>
  );
};

export default Parties;