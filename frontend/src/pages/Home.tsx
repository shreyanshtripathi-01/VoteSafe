import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Vote, Eye, Lock, Hash, Database, CheckCircle, Users, Building, Landmark, Copy, Search, ChevronDown, ChevronUp } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import TypewriterText from '../components/TypewriterText';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';



// Vote Hash Demo Component
const VoteHashDemo = () => {
    const [isVerified, setIsVerified] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    
    const fullHash = "a8d2f1b3c4e5f6a7b8c9d0e1f2a3b4c5";
    const maskedHash = "a8d2xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
    
    const handleCopy = () => {
        navigator.clipboard.writeText(fullHash);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };
    
    const handleVerify = () => {
        setIsVerified(true);
        setTimeout(() => setIsVerified(false), 5000); // Reset after 5 seconds for demo
    };
    
    return (
        <div className="bg-gradient-to-br from-blue-50 to-white backdrop-blur-sm border border-blue-200 rounded-2xl p-8 shadow-xl w-full max-w-md">
            <h4 className="text-lg font-semibold text-blue-800 mb-4 text-center">Your Vote Hash</h4>
            <div className={`border-2 border-dashed rounded-lg p-4 mb-6 transition-all duration-300 ${
                isVerified 
                    ? 'bg-green-50 border-green-300' 
                    : 'bg-gray-50 border-gray-300'
            }`}>
                <code className={`text-sm font-mono break-all transition-colors duration-300 ${
                    isVerified 
                        ? 'text-green-700' 
                        : 'text-gray-800'
                }`}>
                    {isVerified ? fullHash : maskedHash}
                </code>
                {isVerified && (
                    <div className="flex items-center gap-2 mt-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Vote verified successfully!</span>
                    </div>
                )}
            </div>
            <div className="flex gap-3">
                <MagneticButton 
                    onClick={handleCopy}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                    <Copy className="w-4 h-4" />
                    {isCopied ? 'Copied!' : 'Copy'}
                </MagneticButton>
                <MagneticButton 
                    onClick={handleVerify}
                    className={`flex-1 px-4 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                        isVerified 
                            ? 'bg-green-500 text-white' 
                            : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:opacity-90'
                    }`}
                >
                    {isVerified ? (
                        <>
                            <CheckCircle className="w-4 h-4" />
                            Verified
                        </>
                    ) : (
                        <>
                            <Search className="w-4 h-4" />
                            Verify
                        </>
                    )}
                </MagneticButton>
            </div>
        </div>
    );
};

// FAQ Accordion Component
const FAQAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "How secure is digital voting?",
            answer: "Our system uses advanced cryptographic techniques, blockchain technology, and multi-layer security protocols to ensure your vote is completely secure and tamper-proof."
        },
        {
            question: "Can I verify my vote was counted?",
            answer: "Yes! After voting, you receive a unique hash that serves as proof of your vote. You can use this hash anytime to verify your vote was included in the final count."
        },
        {
            question: "What if I lose my vote hash?",
            answer: "Your vote hash is permanently stored in your account. Simply log in to VoteSafe to view your hash and verification status at any time."
        },
        {
            question: "Is my vote anonymous?",
            answer: "Absolutely. While your vote is verifiable, it remains completely anonymous. The hash proves you voted but doesn't reveal your choice to anyone."
        },
        {
            question: "What devices can I use to vote?",
            answer: "VoteSafe works on any device with internet access - smartphones, tablets, laptops, or desktop computers. All you need is a web browser."
        }
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full space-y-4">
            {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
                    <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                    >
                        <h3 className="text-lg font-semibold text-blue-800">{faq.question}</h3>
                        {openIndex === index ? (
                            <ChevronUp className="w-5 h-5 text-blue-600" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-blue-600" />
                        )}
                    </button>
                    {openIndex === index && (
                        <div className="px-6 pb-4">
                            <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

const Home = () => {
    const { user, isLoggedIn, isAdmin } = useAuth();
    
    return (
    <div className="relative w-full min-h-[120vh] flex flex-col items-center justify-start overflow-x-hidden">
        {/* Animated Gradient Background */}
        <div className="fixed inset-0 -z-10">
            {/* Base flowing gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-pulse" 
                 style={{ animationDuration: '4s' }} />
            
            {/* Moving diagonal gradient */}
            <div className="absolute inset-0 opacity-60" 
                 style={{
                   background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 25%, rgba(59, 130, 246, 0.15) 50%, rgba(147, 197, 253, 0.1) 75%, transparent 100%)',
                   animation: 'gradientFlow 8s ease-in-out infinite'
                 }} />
            
            {/* Floating radial gradients */}
            <div className="absolute inset-0 opacity-40" 
                 style={{
                   background: 'radial-gradient(ellipse 800px 600px at 20% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(ellipse 1000px 800px at 80% 70%, rgba(147, 197, 253, 0.2) 0%, transparent 50%)',
                   animation: 'float 6s ease-in-out infinite'
                 }} />
            
            {/* Animated geometric shapes */}
            <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-blue-300/20 animate-bounce" style={{ animationDuration: '3s' }} />
            <div className="absolute top-[60%] right-[15%] w-24 h-24 rounded-full bg-gradient-to-r from-blue-100/40 to-blue-200/25 animate-pulse" style={{ animationDuration: '2s' }} />
            <div className="absolute bottom-32 left-[20%] w-40 h-40 rounded-full bg-gradient-to-r from-blue-300/25 to-blue-400/15 animate-ping" style={{ animationDuration: '4s' }} />
            <div className="absolute top-[30%] right-[5%] w-20 h-20 rounded-full bg-gradient-to-r from-blue-150/35 to-blue-250/20 animate-bounce" style={{ animationDuration: '2.5s' }} />
        </div>
        
        {/* Hero Section */}
        <section className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between py-14 px-4 md:px-8 mb-10">
            {/* Left: Headline and CTA */}
            <div className="flex-1 flex flex-col items-start justify-center gap-6">
                <div className="mb-8">
                    <div className="text-5xl md:text-6xl font-bold leading-tight">
                        <TypewriterText 
                            text="VoteSafe: " 
                            className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent"
                            delay={500}
                            speed={120}
                        />
                        <br />
                        <TypewriterText 
                            text="Digital Voting Platform" 
                            className="animate-shimmer"
                            delay={2500}
                            speed={80}
                        />
                    </div>
                </div>
                <motion.p 
                    className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 4.5 }}
                >
                    A secure, transparent, and verifiable way to conduct elections. Trusted by citizens. Powered by technology. Built for democracy.
                </motion.p>
                <div className="flex gap-3 mt-1">
                    {isAdmin ? (
                        // Admin-specific buttons
                        <>
                            <MagneticButton className="w-56 h-14 flex items-center justify-center rounded-lg font-semibold text-white text-lg bg-gradient-to-r from-red-600 to-red-700 shadow-lg hover:scale-105 active:scale-95 transition-transform">
                                <Link to="/admin/dashboard">Admin Dashboard</Link>
                            </MagneticButton>
                        </>
                    ) : isLoggedIn && user ? (
                        // Logged-in user buttons
                        <>
                            {!user.has_voted ? (
                                <MagneticButton className="w-56 h-14 flex items-center justify-center rounded-lg font-semibold text-white text-lg bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg hover:scale-105 active:scale-95 transition-transform">
                                    <Link to="/vote">Vote Now</Link>
                                </MagneticButton>
                            ) : (
                                <MagneticButton className="w-56 h-14 flex items-center justify-center rounded-lg font-semibold text-white text-lg bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg hover:scale-105 active:scale-95 transition-transform">
                                    <Link to="/results">View Results</Link>
                                </MagneticButton>
                            )}
                            <MagneticButton className="w-48 h-14 flex items-center justify-center rounded-lg font-semibold text-blue-600 text-lg border-2 border-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                                <Link to="/verify">Verify Vote</Link>
                            </MagneticButton>
                        </>
                    ) : (
                        // Unauthenticated user buttons
                        <>
                            <MagneticButton className="w-56 h-14 flex items-center justify-center rounded-lg font-semibold text-white text-lg bg-gradient-to-r from-primary to-secondary shadow-lg hover:scale-105 active:scale-95 transition-transform">
                                <Link to="/generate-voter-id">Generate Voter ID</Link>
                            </MagneticButton>
                            <MagneticButton className="w-48 h-14 flex items-center justify-center rounded-lg font-semibold text-blue-600 text-lg border-2 border-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                                <Link to="/login">Login</Link>
                            </MagneticButton>
                        </>
                    )}
                </div>
            </div>
            {/* Right: Animated SVG Shield */}
            <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0 relative">
                {/* Shield-Shaped Shadow */}
                <svg
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 animate-shield-shadow"
                    width="400" height="400" viewBox="0 0 180 180" fill="none"
                    style={{ filter: 'blur(0px)', opacity: 0.55 }}
                >
                    <defs>
                        <radialGradient id="shield-shadow-gradient" cx="50%" cy="50%" r="60%">
                            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
                            <stop offset="80%" stopColor="#2563EB" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <path d="M90 20L160 45V90C160 140 110 170 90 175C70 170 20 140 20 90V45L90 20Z" fill="url(#shield-shadow-gradient)" />
                </svg>
                {/* Main Shield Logo */}
                <motion.svg
                    width="260" height="260" viewBox="0 0 180 180" fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="relative z-10"
                >
                    <defs>
                        <linearGradient id="hero-shield-gradient" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#2563EB" />
                            <stop offset="1" stopColor="#1E293B" />
                        </linearGradient>
                        <filter id="shield-shadow" x="0" y="0" width="180" height="180" filterUnits="userSpaceOnUse">
                            <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#888" flood-opacity="0.18" />
                        </filter>
                    </defs>
                    <g>
                        {/* Shadow (kept for subtle depth) */}
                        <path d="M90 20L160 45V90C160 140 110 170 90 175C70 170 20 140 20 90V45L90 20Z" fill="#888" opacity="0.13" filter="url(#shield-shadow)" />
                        {/* Shield */}
                        <path d="M90 20L160 45V90C160 140 110 170 90 175C70 170 20 140 20 90V45L90 20Z" fill="url(#hero-shield-gradient)" />
                        {/* Animated Checkmark */}
                        <motion.path
                            d="M65 100L90 125L120 85"
                            stroke="#fff"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.2, delay: 0.7 }}
                        />
                    </g>
                </motion.svg>
            </div>
        </section>

        {/* Why Digital Voting? */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-4xl font-bold text-center text-blue-900 mb-8">Why Digital Voting?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
                    {
                        [
                            {
                                title: 'Secure & Transparent',
                                desc: 'Every vote is cryptographically secured and publicly verifiable.',
                                icon: Shield
                            },
                            {
                                title: 'Fast & Efficient',
                                desc: 'Results are available instantly after voting ends.',
                                icon: CheckCircle
                            },
                            {
                                title: 'Accessible to All',
                                desc: 'Vote from anywhere with internet access.',
                                icon: Users
                            },
                            {
                                title: 'Tamper-Proof',
                                desc: 'Advanced cryptographic techniques ensure vote integrity.',
                                icon: Lock
                            }
                        ].map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <TiltCard className="h-full">
                                        <div className="flex flex-col items-center text-center p-6 rounded-2xl shadow-lg bg-gradient-to-br from-blue-50 to-white hover:shadow-xl transition-all duration-300 group h-full">
                                            <IconComponent className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                                            <h3 className="text-xl font-semibold text-blue-800 mb-3">{item.title}</h3>
                                            <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </TiltCard>
                                </motion.div>
                            );
                        })
                    }
                </div>
            </div>
        </section>

        {/* How It Works */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-4xl font-bold text-center text-blue-900 mb-8">How It Works</h2>
                <div className="flex flex-col md:flex-row gap-6 w-full">
                    {
                        [
                            {
                                title: 'Register',
                                desc: 'Create your secure voter account with government-verified identity.',
                                icon: Users,
                                step: 1
                            },
                            {
                                title: 'Vote',
                                desc: 'Cast your vote securely using our encrypted digital ballot system.',
                                icon: Vote,
                                step: 2
                            },
                            {
                                title: 'Process',
                                desc: 'Votes are processed through our secure blockchain infrastructure.',
                                icon: Database,
                                step: 3
                            },
                            {
                                title: 'Verify',
                                desc: 'Anyone can verify votes using the public Merkle root and your unique hash.',
                                icon: Eye,
                                step: 4
                            }
                        ].map((step, idx) => {
                            const IconComponent = step.icon;
                            return (
                                <motion.div 
                                    key={step.title} 
                                    className="flex-1 flex flex-col md:flex-row items-center gap-4"
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: idx * 0.2 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex flex-col items-center text-center md:text-left">
                                        <motion.div 
                                            className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg"
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </motion.div>
                                        <TiltCard>
                                            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg max-w-xs">
                                                <h3 className="text-xl font-semibold text-blue-800 mb-2">{step.title}</h3>
                                                <p className="text-gray-700 text-sm leading-relaxed">{step.desc}</p>
                                            </div>
                                        </TiltCard>
                                    </div>
                                    {idx < 3 && (
                                        <motion.div 
                                            className="hidden md:block w-8 h-0.5 bg-blue-300 mx-4"
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: 1 }}
                                            transition={{ duration: 0.8, delay: idx * 0.2 + 0.3 }}
                                            viewport={{ once: true }}
                                        />
                                    )}
                                </motion.div>
                            );
                        })
                    }
                </div>
            </div>
        </section>

        {/* Security & Technology */}
        <section className="w-full bg-white py-24 px-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-12">
                <h2 className="text-4xl font-bold text-center text-blue-900 mb-10">Security & Technology</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {
                        [
                            { title: 'Hash Table', desc: 'Efficient voter authentication and lookup using hash-based data structures for O(1) access time.', icon: Hash },
                            { title: 'Queue System', desc: 'Fair vote processing using FIFO queue ensuring every vote is handled in order of submission.', icon: Database },
                            { title: 'Array Storage', desc: 'Secure vote storage in optimized arrays with constant-time access and efficient memory usage.', icon: Lock },
                            { title: 'Merkle Tree', desc: 'Tamper-proof verification using cryptographic Merkle trees for vote integrity and transparency.', icon: Shield }
                        ].map((tech) => {
                            const IconComponent = tech.icon;
                            return (
                                <div key={tech.title} className="flex flex-col items-center text-center p-6 rounded-2xl shadow-lg backdrop-blur-md bg-white/60 border border-blue-100 hover:shadow-lg transition-shadow duration-300 group">
                                    <IconComponent className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-xl font-semibold text-blue-800 mb-3"><span className="font-mono">{tech.title}</span></h3>
                                    <p className="text-gray-700 text-sm leading-relaxed">{tech.desc}</p>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
        </section>

        {/* Your Vote, Your Proof */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-3xl font-bold text-blue-900 mb-8">Your Vote, Your Proof</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full items-center">
                    <div className="flex flex-col gap-6">
                        <h3 className="text-2xl font-semibold text-blue-800">Transparent & Verifiable</h3>
                        <p className="text-gray-700 leading-relaxed">
                            Every vote generates a unique cryptographic hash that serves as your permanent proof of participation. 
                            This hash allows you to verify your vote was counted while maintaining complete anonymity.
                        </p>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-gray-700">Cryptographically secure</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-gray-700">Publicly verifiable</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-gray-700">Completely anonymous</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <VoteHashDemo />
                    </div>
                </div>
            </div>
        </section>

        {/* Trusted By Section */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">
                <h2 className="text-3xl font-bold text-blue-900 mb-6">Trusted By</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 w-full">
                    {
                        [
                            { name: 'Election Commission of India', icon: Landmark },
                            { name: 'Ministry of Electronics & IT', icon: Building },
                            { name: 'National Informatics Centre', icon: Database },
                            { name: 'Cyber Security Agency', icon: Shield },
                            { name: 'Digital India Initiative', icon: Users }
                        ].map((org, idx) => {
                            const IconComponent = org.icon;
                            return (
                                <motion.div
                                    key={org.name}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <TiltCard>
                                        <div className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                                            <IconComponent className="w-12 h-12 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
                                            <span className="text-lg font-semibold text-blue-800">{org.name}</span>
                                        </div>
                                    </TiltCard>
                                </motion.div>
                            );
                        })
                    }
                </div>
            </div>
        </section>

        {/* Testimonials */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-3xl font-bold text-blue-900 mb-8">What Citizens Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {
                        [
                            {
                                quote: "VoteSafe made voting so convenient! I could participate in democracy from my home during the pandemic.",
                                name: "Priya Sharma",
                                role: "Software Engineer"
                            },
                            {
                                quote: "The transparency and security features give me complete confidence in the electoral process.",
                                name: "Rajesh Kumar",
                                role: "Teacher"
                            },
                            {
                                quote: "Finally, a voting system that's accessible to everyone, including people with disabilities like me.",
                                name: "Dr. Meera Patel",
                                role: "Senior Citizen"
                            }
                        ].map((t, idx) => (
                            <motion.div 
                                key={idx} 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex flex-col items-center bg-gradient-to-br from-blue-50 to-white rounded-2xl px-8 py-8 shadow-md hover:shadow-lg transition-shadow duration-300"
                            >
                                <span className="text-4xl mb-4 text-blue-600">"</span>
                                <p className="text-base text-gray-700 text-center mb-6 leading-relaxed">{t.quote}</p>
                                <div className="text-center">
                                    <span className="font-semibold text-blue-800 block">{t.name}</span>
                                    <span className="text-sm text-gray-600">{t.role}</span>
                                </div>
                            </motion.div>
                        ))
                    }
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full bg-white py-20 px-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-3xl font-bold text-blue-900 mb-8">Frequently Asked Questions</h2>
                <div className="w-full space-y-4">
                    <FAQAccordion />
                </div>
            </div>
        </section>

 {/* Animations CSS */}
        <style>{`
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
      .animate-gradient-move {
        background-size: 200% 200%;
        animation: gradient-move 4s ease-in-out infinite;
      }
      @keyframes gradient-move {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .animate-float-slow {
        animation: float-slow 8s ease-in-out infinite alternate;
      }
      @keyframes float-slow {
        0% { transform: translateY(0); }
        100% { transform: translateY(30px); }
      }
      .animate-float-medium {
        animation: float-medium 6s ease-in-out infinite alternate;
      }
      @keyframes float-medium {
        0% { transform: translateY(0); }
        100% { transform: translateY(-20px); }
      }
      .animate-float-fast {
        animation: float-fast 4s ease-in-out infinite alternate;
      }
      @keyframes float-fast {
        0% { transform: translateY(0); }
        100% { transform: translateY(15px); }
      }
      /* Shield shadow subtle pulse */
      .animate-shield-shadow {
        animation: shield-shadow-pulse 7s ease-in-out infinite alternate;
      }
      @keyframes shield-shadow-pulse {
        0% { opacity: 0.55; transform: scale(1); }
        100% { opacity: 0.7; transform: scale(1.08); }
      }
    `}</style>
    </div>
    );
};

export default Home;
