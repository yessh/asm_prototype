import { useState } from 'react';
import './App.css';
import MainScreen from './screens/MainScreen';
import TierSelectScreen from './screens/TierSelectScreen';
import PracticeScreen from './screens/PracticeScreen';
import QueueScreen from './screens/QueueScreen';
import MatchScreen from './screens/MatchScreen';
import ResultScreen from './screens/ResultScreen';
import TournamentScreen from './screens/TournamentScreen';

export default function App() {
  const [screen, setScreen] = useState('main');

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-logo" onClick={() => setScreen('main')} style={{ cursor: 'pointer' }}>
          CODE<span>ARENA</span>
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

      {screen === 'main' && <MainScreen onStart={() => setScreen('tierSelect')} />}
      {screen === 'tierSelect' && (
        <TierSelectScreen
          onPractice={() => setScreen('practice')}
          onRanked={() => setScreen('queue')}
          onTournament={() => setScreen('tournament')}
          onBack={() => setScreen('main')}
        />
      )}
      {screen === 'tournament' && (
        <TournamentScreen onBack={() => setScreen('tierSelect')} />
      )}
      {screen === 'practice' && (
        <PracticeScreen
          onSelect={() => setScreen('match')}
          onBack={() => setScreen('tierSelect')}
        />
      )}
      {screen === 'queue' && (
        <QueueScreen
          onCancel={() => setScreen('tierSelect')}
          onFound={() => setScreen('match')}
        />
      )}
      {screen === 'match' && <MatchScreen onSubmit={() => setScreen('result')} />}
      {screen === 'result' && <ResultScreen onPlayAgain={() => setScreen('tierSelect')} />}
    </div>
  );
}
