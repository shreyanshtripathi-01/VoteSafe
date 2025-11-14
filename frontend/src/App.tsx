import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import ScrollProgress from "./components/ScrollProgress";
import FloatingShapes from "./components/FloatingShapes";
import ConnectionStatus from "./components/ConnectionStatus";
import SyncInterface from "./components/SyncInterface";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Vote from "./pages/VoteNew";
import Results from "./pages/Results";
import Parties from "./pages/Parties";
import Verify from "./pages/Verify";
import VoterIdGeneration from "./pages/VoterIdGeneration";
import TestLab from "./pages/TestLab";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AuthProvider from "./contexts/AuthContext";
import { ToastProvider } from "./components/Toast";
import { RequireAdmin } from "./routes/guards";
import NotFound from "./pages/NotFound";
import ServerError from "./pages/ServerError";
import ForgotPin from "./pages/ForgotPin";

const AppContent = () => {
    const [showSyncInterface, setShowSyncInterface] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const fullBleed = location.pathname === '/vote' || location.pathname === '/generate-voter-id';

    return (
        <SmoothScrollProvider>
            <div className="min-h-screen flex flex-col font-sans relative">
                <ScrollProgress />
                <FloatingShapes />
                {!isHomePage && (
                    <ConnectionStatus onOpenSync={() => setShowSyncInterface(true)} />
                )}
                <Header />
                    <main className={`flex-1 flex flex-col w-full items-stretch justify-start ${fullBleed ? 'px-0' : 'px-4'} pt-24 relative z-10`}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/vote" element={<Vote />} />
                            <Route path="/results" element={<Results />} />
                            <Route path="/parties" element={<Parties />} />
                            <Route path="/generate-voter-id" element={<VoterIdGeneration />} />
                            <Route path="/verify" element={<Verify />} />
                            <Route path="/test" element={<TestLab />} />
                            <Route path="/admin/login" element={<AdminLogin />} />
                            <Route path="/admin/dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
                            <Route path="/forgot-pin" element={<ForgotPin />} />
                            <Route path="/server-error" element={<ServerError />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </main>
                    <Footer />
                    <SyncInterface 
                        isVisible={showSyncInterface} 
                        onClose={() => setShowSyncInterface(false)} 
                    />
                </div>
            </SmoothScrollProvider>
    );
};

const App = () => {
    return (
        <Router>
            <ToastProvider>
                <AuthProvider>
                    <AppContent />
                </AuthProvider>
            </ToastProvider>
        </Router>
    );
};

export default App;
