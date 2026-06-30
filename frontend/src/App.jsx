import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Hexagon } from 'lucide-react';
import Landing from './pages/Landing';
import Registration from './pages/Registration';
import CentreDetails from './pages/CentreDetails';
import StoreAndTokens from './pages/StoreAndTokens';
import Blog from './pages/Blog';

function Navigation() {
  const [theme, setTheme] = useState('pastel');

  const toggleTheme = () => {
    const newTheme = theme === 'pastel' ? 'cool-slate-black' : 'pastel';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand text-gradient">
        <Hexagon size={28} onClick={(e) => { e.preventDefault(); toggleTheme(); }} style={{ cursor: 'pointer' }} />
        Next Big Elixir
      </Link>
      <div className="nav-links">
        <Link to="/register" className="nav-link">Registration</Link>
        <Link to="/centres" className="nav-link">Centres</Link>
        <Link to="/store" className="nav-link">Store & Tokens</Link>
        <Link to="/blog" className="nav-link">Blog</Link>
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
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/centres" element={<CentreDetails />} />
            <Route path="/store" element={<StoreAndTokens />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
