import React, { useState } from 'react';

export default function BookingAndTokens() {
  const [token, setToken] = useState(null);
  const [orderId, setOrderId] = useState('');
  const [tracking, setTracking] = useState(null);

  const issueToken = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/cinema_tokens/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: 'guest',
          package: 'CSEWM-1 Access'
        })
      });
      const data = await response.json();
      setToken({
        number: data.window_number,
        time: new Date(data.token_time).toLocaleTimeString(),
        terms: 'Strict compliance to Token Time is required. Late arrivals forfeit the immersive session.'
      });
    } catch (err) {
      console.error(err);
      alert('Failed to connect to backend token service.');
    }
  };

  const trackOrder = async () => {
    if (!orderId) return;
    try {
      const response = await fetch(`http://localhost:8000/api/cinema_tokens/tracking/${orderId}`);
      const data = await response.json();
      setTracking({
        status: data.status,
        location: data.delivery_system || 'Autonomous Drone Fleet Node 4'
      });
    } catch (err) {
      console.error(err);
      alert('Tracking service unavailable.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in duration-500">
      <div className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold mb-2">Purchase Centre & Tokens</h2>
          <p className="opacity-70">Book your token and receive your strict Window Number.</p>
        </div>
        
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 space-y-6">
          <div className="flex justify-between items-center pb-6 border-b border-white/10">
            <span className="text-xl font-bold">CSEWM-1 Access</span>
            <span className="text-2xl font-black text-cyan-400">$499.00</span>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            Terms: Includes full use of the CES-1 Wearable Matrix and Golden Focus Seating. 
            Price tag spacing rules apply. Please read all conditions regarding the Bladeless Air Compression adjustments.
          </p>
          <button onClick={issueToken} className="w-full bg-white/10 hover:bg-white/20 border border-white/20 p-4 rounded-xl font-bold uppercase tracking-wider transition-colors">
            Issue Token
          </button>
          
          {token && (
            <div className="mt-6 p-6 bg-cyan-900/20 border border-cyan-500/30 rounded-xl space-y-2">
              <div className="text-sm uppercase tracking-widest opacity-70">Your Window Number</div>
              <div className="text-5xl font-black text-cyan-300">{token.number}</div>
              <div className="pt-4 flex justify-between text-sm">
                <span className="opacity-70">Token Time:</span>
                <span className="font-bold">{token.time}</span>
              </div>
              <p className="text-xs opacity-50 pt-2">{token.terms}</p>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold mb-2">Order Collection & Delivery</h2>
          <p className="opacity-70">Track system delivery for merchandise and CES-1 calibration kits.</p>
        </div>

        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 space-y-6">
          <input 
            type="text" 
            className="w-full bg-black/40 border border-white/20 rounded-xl p-4 text-current outline-none focus:border-cyan-400"
            placeholder="Enter Order ID (e.g., ORD-7721)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
          <button onClick={trackOrder} className="w-full bg-white/10 hover:bg-white/20 border border-white/20 p-4 rounded-xl font-bold uppercase tracking-wider">
            Track System Options
          </button>

          {tracking && (
            <div className="mt-6 p-6 bg-white/5 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="opacity-70">Status</span>
                <span className="font-bold text-green-400 uppercase tracking-widest">{tracking.status}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="opacity-70">Current Node</span>
                <span className="font-bold">{tracking.location}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
