import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Hexagon } from 'lucide-react';
import Landing from './pages/Landing';
import Registration from './pages/Registration';
import CentreDetails from './pages/CentreDetails';
import StoreAndTokens from './pages/StoreAndTokens';
import Blog from './pages/Blog';
import Dashboard from './pages/Dashboard';
import AlgoSandbox from './pages/AlgoSandbox';
import CinemaLayout from './pages/cinema/CinemaLayout';
import ProjectBlog from './pages/ProjectBlog';

function Navigation() {
  const [theme, setTheme] = useState('slate');
  const location = useLocation();

  const toggleTheme = () => {
    const themes = ['slate', 'pastel', 'light-neon', 'dark-neon'];
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'slate';
    const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];
    
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const isAyurvedaFlow = ['/ayurveda', '/register', '/centres', '/store', '/blog'].includes(location.pathname);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand text-gradient">
        <Hexagon size={28} onClick={(e) => { e.preventDefault(); toggleTheme(); }} style={{ cursor: 'pointer' }} />
        Bharat NBT
      </Link>
      <div className="nav-links">
        {!isAyurvedaFlow ? (
          <>
            <Link to="/ayurveda" className={`nav-link ${location.pathname === '/ayurveda' ? 'active' : ''}`}>Ayurveda</Link>
            <Link to="/algo" className={`nav-link ${location.pathname === '/algo' ? 'active' : ''}`}>Algo Sandbox</Link>
          </>
        ) : (
          <>
            <Link to="/register" className={`nav-link ${location.pathname === '/register' ? 'active' : ''}`}>Registration</Link>
            <Link to="/centres" className={`nav-link ${location.pathname === '/centres' ? 'active' : ''}`}>Centres</Link>
            <Link to="/store" className={`nav-link ${location.pathname === '/store' ? 'active' : ''}`}>Store & Tokens</Link>
            <Link to="/blog" className={`nav-link ${location.pathname === '/blog' ? 'active' : ''}`}>Blog</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function BackgroundEffects() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = Math.round((clientX / window.innerWidth) * 100);
      const y = Math.round((clientY / window.innerHeight) * 100);
      document.documentElement.style.setProperty('--mouse-x', `${x}%`);
      document.documentElement.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return null;
}

function App() {
  return (
    <Router>
      <BackgroundEffects />
      <div className="app-container">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ayurveda" element={<Landing />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/centres" element={<CentreDetails />} />
            <Route path="/store" element={<StoreAndTokens />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/algo" element={<AlgoSandbox />} />
            <Route path="/cinema/*" element={<CinemaLayout />} />
            <Route path="/project-blog" element={<ProjectBlog />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
