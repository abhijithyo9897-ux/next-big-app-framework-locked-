import React from 'react';

export default function Landing() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <section className="text-center space-y-6 py-20">
        <h1 className="text-6xl font-black tracking-tighter">The Continuum Spatial Environment</h1>
        <p className="text-xl opacity-80 max-w-3xl mx-auto leading-relaxed">
          Experience the CSEWM-1. A room-scale, location-based stadium theater capsule powered by the Acoustic Vitruvian Engine.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <h3 className="text-2xl font-bold mb-4">The Fullerene Cinematic Sphere</h3>
          <p className="opacity-70 leading-relaxed">
            Buckminster Fuller Geodesic Sphere (V5) with tensegrity decoupling. Logarithmic seating based on the Golden Focus (Φ ≈ 1.6180339887). 
            Every surface acts as a micro-perforated Helmholtz-type honeycomb sandwich panel.
          </p>
        </div>
        
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <h3 className="text-2xl font-bold mb-4">Continuum Eye-System (CES-1)</h3>
          <p className="opacity-70 leading-relaxed">
            Personal wearable biometric goggle variant featuring Quantum-Dot Time-of-Flight Inscribed Color Tone Matrix LUTs, 
            Fluidic Alvarez Optotunable Varifocal Lenses, and Bladeless Ferrofluid Oscillation Drives for cooling.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <h3 className="text-2xl font-bold mb-4">Volumetric Light-Field Holography</h3>
          <p className="opacity-70 leading-relaxed">
            Inverted Compact Projection via Subterranean rear-projection vaults. Kaleidoscopic Pixel Multiplexers bend the 16K image, 
            converging through a Reversed Parabolic Collector Array for True Floating Holograms without artificial smoke.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <h3 className="text-2xl font-bold mb-4">Decoupled 24.4.10 Spatial Matrix</h3>
          <p className="opacity-70 leading-relaxed">
            Massless Gas-Plasma Ionization Tweeters handle the highs. 24-inch Under-Floor Infinite-Baffle Subwoofers produce infrasonic weight. 
            All perfectly aligned via the Acoustic Vitruvian Engine.
          </p>
        </div>
      </div>
    </div>
  );
}
