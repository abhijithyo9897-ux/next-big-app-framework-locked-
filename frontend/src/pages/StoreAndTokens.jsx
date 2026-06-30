import React, { useState } from 'react';
import { ShoppingCart, Clock, ShieldCheck, Map } from 'lucide-react';

export default function StoreAndTokens() {
  const [tokenData, setTokenData] = useState(null);
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);

  const purchaseStoreItems = async () => {
    setLoading(true);
    try {
      // Simulate purchase & token generation
      const res = await fetch('http://localhost:8000/api/tokens/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: "user-mock-123",
          service_type: "Ayurvedic Post-Care FMCG",
          items: ["Ashwagandha Base", "Triphala Protocol"]
        })
      });
      const data = await res.json();
      setTokenData(data);
      
      // Simulate fetching tracking status after token is generated
      setTimeout(async () => {
        const trackRes = await fetch('http://localhost:8000/api/tracking/TRK-1001');
        const trackData = await trackRes.json();
        setTrackingData(trackData);
        setLoading(false);
      }, 1500);
      
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>FMCG Store & Collection Tokens</h2>
      
      <div className="glass-panel card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
          <ShoppingCart size={24} />
          Ayurvedic Post-Care Kit
        </h3>
        <p style={{ color: 'var(--color-text-muted)' }}>
          Standardized FMCG package specifically mapped to your Jyotisha/Dosha profile.
          Contains: Ashwagandha Base, Triphala Protocol, and Tamper-Evident Biosphere sealed packaging.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>₹1,500.00</span>
          <button className="btn btn-primary" onClick={purchaseStoreItems} disabled={loading || tokenData}>
            {loading ? 'Processing...' : (tokenData ? 'Purchased' : 'Purchase & Generate Token')}
          </button>
        </div>
        
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}/>
          Terms & Conditions: All items are processed via exclusive tribal trust monopolies. Delivery is algorithmically scheduled.
        </p>
      </div>

      {tokenData && (
        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(47, 140, 130, 0.1)', border: '1px solid var(--color-accent)' }}>
          <h3 style={{ color: 'var(--color-accent)', marginBottom: '1.5rem' }}>Active Collection Token</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Token Number</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{tokenData.token_number}</p>
            </div>
            <div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Window Assignment</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{tokenData.window}</p>
            </div>
            <div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Estimated Collection Time</p>
              <p style={{ fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} color="var(--color-secondary)" />
                {new Date(tokenData.collection_epoch * 1000).toLocaleTimeString()}
              </p>
            </div>
          </div>
          
          {trackingData && (
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--color-secondary)' }}>
                <Map size={20} /> Drone Delivery Tracker
              </h4>
              <p style={{ color: 'var(--color-text-muted)' }}><strong>Status:</strong> {trackingData.status}</p>
              <p style={{ color: 'var(--color-text-muted)' }}><strong>Location:</strong> {trackingData.current_location}</p>
              <p style={{ color: 'var(--color-text-muted)' }}><strong>ETA:</strong> {trackingData.eta_minutes} minutes</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
