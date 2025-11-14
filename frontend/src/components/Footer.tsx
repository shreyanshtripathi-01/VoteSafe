import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const fullBleed = location.pathname === '/vote' || location.pathname === '/generate-voter-id';
  const bgClass = fullBleed ? 'bg-white/20 backdrop-blur-md shadow-md' : 'bg-white/30 backdrop-blur-md shadow-lg';

  return (
    <footer className={`w-full py-8 px-8 ${bgClass} text-primary mt-auto flex flex-col items-center`}>
      <div className="flex gap-8 mb-4 justify-center">
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-secondary text-2xl transition-colors">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="hover:text-secondary text-2xl transition-colors">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href="mailto:info@votesafe.in" aria-label="Email" className="hover:text-secondary text-2xl transition-colors">
          <i className="fas fa-envelope"></i>
        </a>
      </div>
      <div className="text-sm text-center text-primary opacity-80">
        &copy; {new Date().getFullYear()} VoteSafe. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer; 