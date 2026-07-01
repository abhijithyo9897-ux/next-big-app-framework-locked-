import React, { useState } from 'react';

export default function Registration() {
  const [formData, setFormData] = useState({ clientName: '', attendees: 1, serviceProfile: 'Premium' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/cinema_users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_name: formData.clientName,
          attendees: formData.attendees,
          service_profile: formData.serviceProfile
        })
      });
      const data = await response.json();
      setStatus(data.message || 'Registration successful!');
    } catch (err) {
      console.error(err);
      setStatus('Registration failed. Please check the backend connection.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-4xl font-bold mb-2">Location Details & Registration</h2>
        <p className="opacity-70">Register your service profile for the Next Big Cinema central hub.</p>
      </div>

      <form className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm uppercase tracking-wider font-semibold mb-2">Client Name</label>
          <input 
            type="text" 
            className="w-full bg-black/40 border border-white/20 rounded-xl p-4 text-current outline-none focus:border-cyan-400 transition-colors"
            placeholder="Enter client name"
            value={formData.clientName}
            onChange={(e) => setFormData({...formData, clientName: e.target.value})}
          />
        </div>
        
        <div>
          <label className="block text-sm uppercase tracking-wider font-semibold mb-2">Number of Attendees</label>
          <input 
            type="number" 
            min="1"
            className="w-full bg-black/40 border border-white/20 rounded-xl p-4 text-current outline-none focus:border-cyan-400 transition-colors"
            value={formData.attendees}
            onChange={(e) => setFormData({...formData, attendees: parseInt(e.target.value)})}
          />
        </div>

        <div>
          <label className="block text-sm uppercase tracking-wider font-semibold mb-2">User Service Profile</label>
          <select 
            className="w-full bg-black/40 border border-white/20 rounded-xl p-4 text-current outline-none focus:border-cyan-400 transition-colors"
            value={formData.serviceProfile}
            onChange={(e) => setFormData({...formData, serviceProfile: e.target.value})}
          >
            <option>Standard Capsule</option>
            <option>Premium Hologram</option>
            <option>CES-1 Wearable Calibration</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 text-cyan-100 font-bold tracking-widest uppercase p-4 rounded-xl transition-colors">
          Register Attendee Data
        </button>
        {status && <div className="text-cyan-300 text-center font-bold">{status}</div>}
      </form>
    </div>
  );
}
