import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Hexagon, ArrowLeft } from 'lucide-react';
import Landing from './Landing';
import Registration from './Registration';
import BookingAndTokens from './BookingAndTokens';
import AVEDashboard from './AVEDashboard';
import Blog from './Blog';

export default function CinemaLayout() {
  const themes = ['slate', 'pastel', 'light-neon', 'dark-neon'];
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    // We update both data-theme and className to ensure compatibility with existing CSS
    document.documentElement.setAttribute('data-theme', themes[themeIndex]);
    document.body.className = themes[themeIndex];
  }, [themeIndex]);

  const toggleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % themes.length);
  };

  return (
    <div className="app-container min-h-screen transition-colors duration-500 text-white" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--color-bg)', overflowY: 'auto', zIndex: 100 }}>
      <nav className="flex items-center justify-between p-6 bg-black/20 backdrop-blur-md border-b border-white/10" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" title="Back to Main Dashboard" style={{ color: 'inherit', textDecoration: 'none' }}>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer" style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%' }}>
              <ArrowLeft size={28} className="text-current" />
            </button>
          </Link>
          <button onClick={toggleTheme} className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer" title="Toggle Theme (slate, pastel, light-neon, dark-neon)" style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%' }}>
            <Hexagon size={32} className="text-current" />
          </button>
          <h1 className="text-2xl font-bold tracking-widest uppercase" style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>Next Big Cinema</h1>
        </div>
        <div className="flex gap-6" style={{ display: 'flex', gap: '1.5rem' }}>
          <Link to="/cinema" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>The Experience</Link>
          <Link to="/cinema/register" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>Register</Link>
          <Link to="/cinema/booking" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>Tokens & Tracking</Link>
          <Link to="/cinema/dashboard" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>AVE Telemetry</Link>
          <Link to="/cinema/blog" style={{ color: 'inherit', textDecoration: 'none', textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>Codex</Link>
        </div>
      </nav>
      
      <main className="p-8 max-w-7xl mx-auto" style={{ padding: '2rem', maxWidth: '80rem', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/booking" element={<BookingAndTokens />} />
          <Route path="/dashboard" element={<AVEDashboard />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>
    </div>
  );
}
