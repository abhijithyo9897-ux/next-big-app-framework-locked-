import React, { useState } from 'react';
import { ArrowRight, UserPlus } from 'lucide-react';

export default function Registration() {
  const [formData, setFormData] = useState({
    client_name: '',
    email: '',
    phone: '',
    dosha_baseline: 'Unknown'
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, attendees: [] })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setStatus(`Registration successful! User ID: ${data.user_id}`);
      }
    } catch (err) {
      setStatus('Error registering user.');
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        <UserPlus size={28} color="var(--color-primary)" />
        Client Registration
      </h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Full Name</label>
          <input 
            type="text" 
            className="input" 
            required 
            value={formData.client_name}
            onChange={(e) => setFormData({...formData, client_name: e.target.value})}
            placeholder="Enter client name" 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Email Address</label>
          <input 
            type="email" 
            className="input" 
            required 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="Enter email" 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Phone Number</label>
          <input 
            type="tel" 
            className="input" 
            required 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            placeholder="Enter phone number" 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Prakriti (Dosha Baseline)</label>
          <select 
            className="input" 
            value={formData.dosha_baseline}
            onChange={(e) => setFormData({...formData, dosha_baseline: e.target.value})}
            style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          >
            <option value="Unknown">Select (or determine later via Jyotisha)</option>
            <option value="Vata">Vata Dominant</option>
            <option value="Pitta">Pitta Dominant</option>
            <option value="Kapha">Kapha Dominant</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>
          Complete Registration <ArrowRight size={20} />
        </button>
      </form>
      
      {status && (
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(47, 140, 130, 0.2)', borderRadius: '8px', color: 'var(--color-accent)' }}>
          {status}
        </div>
      )}
    </div>
  );
}
