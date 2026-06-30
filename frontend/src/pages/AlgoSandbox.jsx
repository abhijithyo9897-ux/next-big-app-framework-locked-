import React, { useState } from 'react';
import axios from 'axios';
import { Send, Terminal } from 'lucide-react';

export default function AlgoSandbox() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleProcess = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/algorithms/process', { input_text: inputText });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div>
        <h1 className="text-gradient">Algo Sandbox</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Test the theoretical "Least Memory Usability" database concept. Enter text to see simulated Paninian grammatical rules applied to generate an algorithmic output.
        </p>

        <form onSubmit={handleProcess} className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
              Input Root String
            </label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g. nara+indra"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Processing...' : 'Execute Grammar Engine'} <Send size={18} />
          </button>
        </form>
      </div>

      <div>
        <div className="glass-panel" style={{ height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ 
            background: 'rgba(0,0,0,0.4)', 
            padding: '1rem', 
            borderTopLeftRadius: '16px', 
            borderTopRightRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            borderBottom: '1px solid rgba(255,255,255,0.05)'
          }}>
            <Terminal size={18} color="var(--color-primary)" />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Output Console</span>
          </div>
          
          <div style={{ padding: '2rem', flex: 1, fontFamily: 'monospace', overflowY: 'auto' }}>
            {!result ? (
              <span style={{ color: 'var(--color-text-muted)' }}>Waiting for input...</span>
            ) : (
              <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>&gt; Generated Output: </span>
                  <span style={{ fontSize: '1.1rem' }}>{result.result}</span>
                </div>
                
                <div>
                  <span style={{ color: 'var(--color-secondary)', fontWeight: 'bold' }}>&gt; Quantum-Geometric Matrix State:</span>
                  <pre style={{ 
                    marginTop: '0.5rem',
                    background: 'rgba(0,0,0,0.3)', 
                    padding: '1rem', 
                    borderRadius: '8px',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.85rem'
                  }}>
                    {JSON.stringify(result.matrix_state, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
