import React from 'react';
import { MapPin } from 'lucide-react';

export default function CentreDetails() {
  const centres = [
    {
      name: "Bio-Cosmic Healing Sanctuary (Flagship)",
      location: "Kerala Forest Biome, Sector 4",
      features: ["Acute Interventional Core", "Nature Adaptation Biome", "Vrikshayurveda Gardens"],
      status: "Operational"
    },
    {
      name: "Tribal Cultivation Node Alpha",
      location: "Tamil Nadu, Nilgiris District",
      features: ["Aerospace Drone Launchpad", "Raw Material Processing", "Smriti Vana (Sacred Groves)"],
      status: "Supply Only"
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Sanctuary & Centre Logistics</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {centres.map((centre, index) => (
          <div key={index} className="glass-panel card">
            <h3 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={24} />
              {centre.name}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', fontStyle: 'italic' }}>
              {centre.location}
            </p>
            
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {centre.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-secondary)' }}></div>
                  {f}
                </li>
              ))}
            </ul>
            
            <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', background: centre.status === 'Operational' ? 'rgba(47, 140, 130, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: centre.status === 'Operational' ? 'var(--color-accent)' : 'var(--color-error)' }}>
              Status: {centre.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
