import { useState } from 'react';
import './App.css';
import MainScreen from './screens/MainScreen';
import QueueScreen from './screens/QueueScreen';
import MatchScreen from './screens/MatchScreen';
import ResultScreen from './screens/ResultScreen';

// screens: 'main' | 'queue' | 'match' | 'result'

export default function App() {
  const [screen, setScreen] = useState('main');

  return (
    <div className="app">
      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => setScreen('main')} style={{ cursor: 'pointer' }}>
          CODE<span>ARENA</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['main', 'queue', 'match', 'result'].map(s => (
            <button
              key={s}
              onClick={() => setScreen(s)}
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 10,
                letterSpacing: 2,
                padding: '4px 12px',
                background: screen === s ? 'rgba(0,212,255,0.15)' : 'transparent',
                color: screen === s ? 'var(--accent-blue)' : 'var(--text-secondary)',
                border: `1px solid ${screen === s ? 'var(--accent-blue)' : 'transparent'}`,
                cursor: 'pointer',
                borderRadius: 3,
                textTransform: 'uppercase',
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="nav-right">
          <div className="nav-user">
            <div className="nav-avatar">J</div>
            <div>
              <div className="nav-username">jinyoung</div>
              <div style={{ fontSize: 11, color: 'var(--accent-gold)' }}>3,280 pt</div>
            </div>
            <span className="tier-badge-small">GOLD</span>
          </div>
        </div>
      </nav>

      {/* Screens */}
      {screen === 'main' && <MainScreen onStart={() => setScreen('queue')} />}
      {screen === 'queue' && (
        <QueueScreen
          onCancel={() => setScreen('main')}
          onFound={() => setScreen('match')}
        />
      )}
      {screen === 'match' && <MatchScreen onSubmit={() => setScreen('result')} />}
      {screen === 'result' && <ResultScreen onPlayAgain={() => setScreen('queue')} />}
    </div>
  );
}
