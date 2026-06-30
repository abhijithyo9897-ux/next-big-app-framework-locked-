import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight, Activity, Globe } from 'lucide-react';

export default function Landing() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      {/* Hero Section */}
      <section className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-primary)', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '9999px' }}>
          <Activity size={14} style={{ display: 'inline', marginRight: '0.5rem' }} />
          The Final Synthesis
        </span>
        
        <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginTop: '2rem', marginBottom: '1.5rem' }}>
          Bharat <span className="text-gradient">Next Big Elixir</span><br/>
          <span style={{ color: 'var(--color-secondary)' }}>Ayurveda Protocol</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          Bridging high-stakes acute medicine with deep, immersive eco-rehabilitation. 
          Proving that high-tech emergency intervention and deeply rooted traditional science can coexist seamlessly.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary">
            Begin Registration <ArrowRight size={20} />
          </Link>
          <Link to="/centres" className="btn btn-secondary">
            View Sanctuaries
          </Link>
        </div>
      </section>

      {/* Info Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel card">
          <Leaf size={32} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Nature Adaptation Biome</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            A highly controlled, deeply forested recovery zone where patients transition once stabilized. 
            Synthetic pharmaceuticals are meticulously replaced with precise, tribal-sourced botanical alternatives.
          </p>
        </div>
        
        <div className="glass-panel card">
          <Globe size={32} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Bio-Cosmic Healing</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Integrating medical astrology (Jyotisha) and astrophysics to calculate exact cosmic variables, 
            determining baseline constitutional balance (Prakriti) for perfect biological tuning.
          </p>
        </div>
      </section>
    </div>
  );
}
