const TIERS = [
  { name: 'BRONZE', icon: '🥉', color: '#cd7f32', range: '0 – 999', bg: 'rgba(205,127,50,0.15)' },
  { name: 'SILVER', icon: '🥈', color: '#a0a8b8', range: '1000 – 2499', bg: 'rgba(160,168,184,0.15)' },
  { name: 'GOLD', icon: '🥇', color: '#f0a500', range: '2500 – 4999', bg: 'rgba(240,165,0,0.15)', active: true },
  { name: 'PLATINUM', icon: '💎', color: '#00d4ff', range: '5000 – 8999', bg: 'rgba(0,212,255,0.15)' },
  { name: 'DIAMOND', icon: '🔷', color: '#9d4edd', range: '9000 – 14999', bg: 'rgba(157,78,221,0.15)' },
  { name: 'MASTER', icon: '👑', color: '#ff3366', range: '15000+', bg: 'rgba(255,51,102,0.15)' },
];

const LEADERBOARD = [
  { rank: 1, name: 'algorithm_god', pts: 24810, color: '#9d4edd' },
  { rank: 2, name: 'codemaster99', pts: 21340, color: '#00d4ff' },
  { rank: 3, name: 'ps_warrior', pts: 18920, color: '#f0a500' },
  { rank: 4, name: 'bfs_queen', pts: 15600, color: '#00ff88' },
  { rank: 5, name: 'jinyoung', pts: 3280, color: '#f0a500', me: true },
];

const AVATARS = ['#9d4edd', '#00d4ff', '#f0a500', '#00ff88', '#ff3366'];

function rankClass(rank) {
  if (rank === 1) return 'gold';
  if (rank === 2) return 'silver';
  if (rank === 3) return 'bronze';
  return '';
}

export default function MainScreen({ onStart }) {
  return (
    <div className="main-page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* Hero */}
      <section className="hero-section">
        <p className="hero-eyebrow">competitive programming · ranked mode</p>
        <h1 className="hero-title">
          <div className="line1">CODE.</div>
          <div className="line2">COMPETE.</div>
        </h1>
        <p className="hero-subtitle">
          실력이 같은 상대와 실시간으로 매칭되어 문제를 풀고,<br />
          진짜 내 실력을 증명하세요.
        </p>
        <div className="cta-area">
          <button className="btn-start-game" onClick={onStart}>
            게임 시작
          </button>
          <div className="online-count">
            <span className="online-dot" />
            <span>현재 <strong style={{color:'var(--accent-green)'}}>1,284</strong>명 접속 중</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-strip">
        {[
          { value: '312,841', label: '총 대전' },
          { value: '98,214', label: '등록 유저' },
          { value: '2,841', label: '수록 문제' },
          { value: '1,284', label: '현재 접속' },
        ].map(s => (
          <div className="stat-item" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="bottom-section">
        {/* Tier list */}
        <div className="section-card">
          <div className="section-title">티어 시스템</div>
          <div className="tier-list">
            {TIERS.map(t => (
              <div className={`tier-row${t.active ? ' active' : ''}`} key={t.name}>
                <div className="tier-icon" style={{ background: t.bg, color: t.color }}>
                  {t.icon}
                </div>
                <span className="tier-name" style={{ color: t.active ? t.color : undefined }}>
                  {t.name}
                  {t.active && <span style={{fontSize:11, marginLeft:8, color:'var(--accent-gold)', opacity:0.8}}>← 현재</span>}
                </span>
                <span className="tier-range">{t.range}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="section-card">
          <div className="section-title">랭킹</div>
          <div className="leaderboard-list">
            {LEADERBOARD.map(p => (
              <div className={`lb-row${p.me ? ' me' : ''}`} key={p.rank}>
                <span className={`lb-rank ${rankClass(p.rank)}`}>
                  {p.rank <= 3 ? ['🥇','🥈','🥉'][p.rank-1] : `#${p.rank}`}
                </span>
                <div className="lb-avatar" style={{ background: p.color + '33', color: p.color }}>
                  {p.name[0].toUpperCase()}
                </div>
                <span className="lb-name">
                  {p.name}
                  {p.me && <span className="lb-me-tag">YOU</span>}
                </span>
                <span className="lb-points">{p.pts.toLocaleString()} pt</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
