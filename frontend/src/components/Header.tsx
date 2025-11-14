import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from '../contexts/AuthContext';

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Vote", path: "/vote" },
  { name: "Results", path: "/results" },
  { name: "Parties", path: "/parties" },
  { name: "Verify", path: "/verify" },
  { name: "Test", path: "/test" },
];

const Header = () => {
  const { user, admin, isLoggedIn, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const fullBleed = location.pathname === '/vote' || location.pathname === '/generate-voter-id';

  // Ripple effect handler
  const handleRipple = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement, MouseEvent>) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.className = "ripple";
    button.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  return (
    <header className={`w-[75%] py-3 px-8 flex items-center justify-between fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 rounded-full overflow-visible mx-auto group hover:scale-[1.025] ${fullBleed ? 'bg-white/20 backdrop-blur-md shadow-lg' : 'bg-white/60 backdrop-blur-xl shadow-xl'} border-2 border-transparent`}>
      {/* Animated Flowing Border (simple, performant) */}
      <div className="pointer-events-none absolute inset-0 z-0 rounded-full border-2" style={{
        border: '3px solid transparent',
        background: 'linear-gradient(270deg, #2563EB, #38BDF8, #2563EB, #fff)',
        backgroundSize: '400% 400%',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        animation: 'borderFlow 12s ease-in-out infinite'
      }} />
      {/* Header Content */}
      <div className="relative z-10 flex w-full items-center justify-between">
        {/* Logo with animated pulse and large shadow, bounce on hover */}
        <Link to="/" className="flex items-center gap-2 select-none group/logo relative hover:scale-110 transition-transform duration-300" aria-label="VoteSafe Home">
          <span className="absolute -left-4 -top-4 w-16 h-16 rounded-full bg-gray-400 opacity-20 blur-2xl z-0" />
          <span className="inline-block z-10 group-hover/logo:animate-bounce">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logo-gradient" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2563EB" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <path d="M18 3L32 8V16C32 25 24 31 18 33C12 31 4 25 4 16V8L18 3Z" fill="url(#logo-gradient)" />
              <path d="M13.5 18.5L17 22L23 15" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-2xl font-extrabold text-primary tracking-tight z-10">VoteSafe</span>
        </Link>
        {/* Centered Nav Links (desktop) */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path === '/vote' && !isLoggedIn ? '/login' : link.path}
              aria-label={link.name}
              className={`relative text-lg font-medium px-1 py-1 rounded transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${location.pathname === link.path ? "text-secondary font-bold" : "text-primary hover:text-secondary"}`}
            >
              <span className="relative z-10">{link.name}</span>
              {/* Animated underline */}
              <span
                className={`absolute left-0 -bottom-1 h-0.5 w-full rounded bg-gradient-to-r from-primary to-secondary transition-all duration-300 ${location.pathname === link.path ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
              />
            </Link>
          ))}
        </nav>
        {/* Login Button only (desktop) */}
        <div className="hidden md:flex gap-2 items-center">
          {isLoggedIn || isAdmin ? (
            <>
              {/* User/Admin Status */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">
                  {isAdmin ? admin?.name : user?.name}
                </span>
                {isAdmin && <span className="text-red-600 text-xs">(Admin)</span>}
                {!isAdmin && user?.has_voted && <span className="text-green-600 text-xs">(Voted)</span>}
              </div>
              
              {/* Dashboard/Vote Button */}
              {isAdmin ? (
                <Link
                  to="/admin/dashboard"
                  aria-label="Admin Dashboard"
                  className="px-4 h-10 flex items-center justify-center rounded-lg font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 shadow-md border-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 transition-all duration-200 relative overflow-hidden"
                  onClick={handleRipple}
                >
                  Dashboard
                </Link>
              ) : (
                !user?.has_voted && (
                  <Link
                    to="/vote"
                    aria-label="Vote Now"
                    className="px-4 h-10 flex items-center justify-center rounded-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-md border-none focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 transition-all duration-200 relative overflow-hidden"
                    onClick={handleRipple}
                  >
                    Vote Now
                  </Link>
                )
              )}
              
              {/* Logout Button */}
              <button
                onClick={logout}
                aria-label="Logout"
                className="px-4 h-10 flex items-center justify-center rounded-lg font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all duration-200 relative overflow-hidden"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                aria-label="Register"
                className="px-4 h-10 flex items-center justify-center rounded-lg font-semibold text-primary border-2 border-primary hover:bg-primary hover:text-white transition-all duration-200"
              >
                Register
              </Link>
              <Link
                to="/login"
                aria-label="Login"
                className="w-28 h-10 flex items-center justify-center rounded-lg font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-md border-none focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-all duration-200 relative overflow-hidden"
                onClick={handleRipple}
              >
                Login
              </Link>
            </>
          )}
        </div>
        {/* Hamburger for mobile */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 focus:outline-none ml-2"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
        >
          <span className={`block w-6 h-0.5 bg-primary mb-1 transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-primary mb-1 transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-primary transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white bg-opacity-95 backdrop-blur-md shadow-lg flex flex-col items-center py-4 md:hidden animate-fade-in z-50 rounded-b-3xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path === '/vote' && !isLoggedIn ? '/login' : link.path}
              aria-label={link.name}
              className={`text-lg font-medium py-2 w-full text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${location.pathname === link.path ? "text-secondary font-bold" : "text-primary hover:text-secondary"}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-2 mt-4">
            <Link
              to="/login"
              aria-label="Login"
              className="w-28 h-10 flex items-center justify-center rounded-lg font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-md border-none focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-all duration-200 relative overflow-hidden"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
      {/* Ripple effect CSS and Animated Border Keyframes */}
      <style>{`
        .ripple {
          position: absolute;
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          background: rgba(56, 189, 248, 0.3);
          pointer-events: none;
        }
        @keyframes ripple {
          to {
            transform: scale(2.5);
            opacity: 0;
          }
        }
        @keyframes borderFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 400% 50%; }
        }
      `}</style>
    </header>
  );
};

export default Header; 