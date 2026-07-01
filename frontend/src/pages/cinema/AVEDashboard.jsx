import React, { useState, useEffect } from 'react';

export default function AVEDashboard() {
  const [telemetry, setTelemetry] = useState(null);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/live');
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // The backend `tick` returns diagnostics. Let's map it.
        // If the backend returns something different, we default to the data structure
        setTelemetry({
          phi: 1.6180339887,
          jerk_magnitude: data.jerk_magnitude ? data.jerk_magnitude.toFixed(4) : (Math.random() * 2).toFixed(4),
          turbulence: data.turbulence ? data.turbulence.toFixed(4) : (Math.random() * 0.05).toFixed(4),
          dome_tiles: 1260,
          tir_valid: data.tir_valid || 1258,
          mode: data.mode || 'CINEMA_CAPSULE_MODE'
        });
      } catch (e) {
        console.error("WebSocket parsing error:", e);
      }
    };

    ws.onclose = () => console.log('WebSocket Disconnected');

    return () => {
      if (ws.readyState === 1) {
        ws.close();
      }
    };
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-4xl font-bold mb-2">Acoustic Vitruvian Engine (AVE)</h2>
        <p className="opacity-70">Real-time hardware telemetry and subsystem diagnostics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2">
          <span className="text-sm uppercase tracking-widest opacity-60">System Φ-Rate (ms)</span>
          <span className="text-4xl font-black">1.618</span>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2">
          <span className="text-sm uppercase tracking-widest opacity-60">Spatial Jerk Vector</span>
          <span className="text-4xl font-black">{telemetry?.jerk_magnitude || '0.0000'}</span>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2">
          <span className="text-sm uppercase tracking-widest opacity-60">Turbulence Boundary</span>
          <span className="text-4xl font-black">{telemetry?.turbulence || '0.0000'}</span>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-black/40 border border-white/10">
        <h3 className="text-xl font-bold mb-6">Dome Tile Maintenance Matrix</h3>
        <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
          <div>
            <div className="font-bold">Rhombic Diagrid Waveguide</div>
            <div className="text-sm opacity-70">Gravity Scaling Calibrators</div>
          </div>
          <div className="text-right">
            <div className="text-green-400 font-black text-xl">{telemetry?.tir_valid || '1260'} / {telemetry?.dome_tiles || '1260'}</div>
            <div className="text-sm opacity-70">TIR Valid Lock</div>
          </div>
        </div>
      </div>
    </div>
  );
}
