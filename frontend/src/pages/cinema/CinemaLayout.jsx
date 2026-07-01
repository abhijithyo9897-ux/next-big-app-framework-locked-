import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Hexagon, ArrowLeft } from 'lucide-react';
import Landing from './Landing';
import Registration from './Registration';
import BookingAndTokens from './BookingAndTokens';
import AVEDashboard from './AVEDashboard';
import Blog from './Blog';

export default function CinemaLayout() {
  const toggleTheme = () => {
    const themes = ['slate', 'pastel', 'light-neon', 'dark-neon'];
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'slate';
    const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="app-container" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 }}>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" title="Back to Main Dashboard">
            <ArrowLeft size={28} />
          </Link>
          <Link to="/cinema" className="nav-brand text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <Hexagon size={28} onClick={(e) => { e.preventDefault(); toggleTheme(); }} style={{ cursor: 'pointer' }} />
            Next Big Cinema
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/cinema" className="nav-link">The Experience</Link>
          <Link to="/cinema/register" className="nav-link">Register</Link>
          <Link to="/cinema/booking" className="nav-link">Tokens & Tracking</Link>
          <Link to="/cinema/dashboard" className="nav-link">AVE Telemetry</Link>
          <Link to="/cinema/blog" className="nav-link">Codex</Link>
        </div>
      </nav>
      
      <main className="main-content">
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
