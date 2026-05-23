const FRIENDS = [
  { name: 'devhyun', color: '#9d4edd', status: 'in-game', tier: 'PLAT' },
  { name: 'silvertree', color: '#c0c0c0', status: 'online', tier: 'SILVER' },
  { name: 'kkokkio', color: '#00ff88', status: 'online', tier: 'GOLD' },
  { name: 'byte_me', color: '#00d4ff', status: 'in-game', tier: 'GOLD' },
  { name: 'n_plus_one', color: '#f0a500', status: 'offline', tier: 'BRONZE' },
  { name: 'recursion', color: '#ff3366', status: 'offline', tier: 'SILVER' },
  { name: 'heapsort', color: '#9d4edd', status: 'offline', tier: 'PLAT' },
];

const TIERS = [
  { key: 'bronze',   label: '브론즈',    color: '#cd7f32', glow: 'rgba(205,127,50,0.5)',  min: 0,    max: 999  },
  { key: 'silver',   label: '실버',      color: '#c0c0c0', glow: 'rgba(192,192,192,0.5)', min: 1000, max: 1999 },
  { key: 'gold',     label: '골드',      color: '#f0a500', glow: 'rgba(240,165,0,0.5)',   min: 2000, max: 3499 },
  { key: 'platinum', label: '플래티넘',  color: '#4fc3f7', glow: 'rgba(79,195,247,0.5)',  min: 3500, max: 4999 },
  { key: 'diamond',  label: '다이아',    color: '#b388ff', glow: 'rgba(179,136,255,0.5)', min: 5000, max: 6999 },
  { key: 'master',   label: '마스터',    color: '#ff4081', glow: 'rgba(255,64,129,0.5)',  min: 7000, max: 9999 },
];

const MY_POINTS = 3280;

function getTierIndex(pts) {
  return TIERS.findIndex(t => pts >= t.min && pts <= t.max);
}

function getProgressInTier(pts, tier) {
  return ((pts - tier.min) / (tier.max - tier.min)) * 100;
}

export default function TierSelectScreen({ onPractice, onRanked, onTournament, onBack }) {
  const myTierIdx = getTierIndex(MY_POINTS);
  const myTier = TIERS[myTierIdx];
  const progressInTier = getProgressInTier(MY_POINTS, myTier);

  const onlineFriends = FRIENDS.filter(f => f.status !== 'offline');
  const offlineFriends = FRIENDS.filter(f => f.status === 'offline');

  return (
    <div className="tier-select-page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <div className="tier-select-layout">
      <div className="tier-select-inner">
        <p className="hero-eyebrow">competitive programming · tier progression</p>
        <h2 className="tier-select-title">내 티어 확인</h2>
        <p className="tier-select-sub">현재 랭크 포인트를 기반으로 매칭됩니다.</p>

        {/* Tier bar */}
        <div className="tier-bar-wrap">
          {TIERS.map((tier, i) => {
            const isMe = i === myTierIdx;
            const isPast = i < myTierIdx;
            return (
              <div key={tier.key} className={`tier-segment ${isMe ? 'tier-segment-me' : ''} ${isPast ? 'tier-segment-past' : ''}`}>
                <div
                  className="tier-segment-fill"
                  style={{
                    background: isPast
                      ? `linear-gradient(135deg, ${tier.color}88, ${tier.color}44)`
                      : isMe
                      ? `linear-gradient(135deg, ${tier.color}, ${tier.color}99)`
                      : 'rgba(255,255,255,0.04)',
                    borderColor: isMe ? tier.color : isPast ? `${tier.color}55` : 'rgba(255,255,255,0.08)',
                    boxShadow: isMe ? `0 0 24px ${tier.glow}` : 'none',
                  }}
                >
                  {/* Inner progress bar for current tier */}
                  {isMe && (
                    <div
                      className="tier-inner-progress"
                      style={{
                        width: `${progressInTier}%`,
                        background: `linear-gradient(90deg, ${tier.color}44, ${tier.color}88)`,
                      }}
                    />
                  )}

                  <div className="tier-segment-label" style={{ color: isMe ? tier.color : isPast ? `${tier.color}99` : 'rgba(255,255,255,0.25)' }}>
                    <span className="tier-seg-name">{tier.label}</span>
                    <span className="tier-seg-range">{tier.min.toLocaleString()}–{tier.max.toLocaleString()}</span>
                  </div>

                  {/* My marker */}
                  {isMe && (
                    <div className="tier-me-marker" style={{ borderColor: tier.color, boxShadow: `0 0 12px ${tier.glow}` }}>
                      <span style={{ color: tier.color }}>ME</span>
                    </div>
                  )}
                </div>

                {/* Connector arrow between segments */}
                {i < TIERS.length - 1 && (
                  <div className="tier-connector" style={{ color: isPast ? TIERS[i].color : 'rgba(255,255,255,0.12)' }}>›</div>
                )}
              </div>
            );
          })}
        </div>

        {/* My stat summary */}
        <div className="tier-stat-row">
          <div className="tier-stat-box">
            <div className="tier-stat-label">현재 포인트</div>
            <div className="tier-stat-value" style={{ color: myTier.color }}>{MY_POINTS.toLocaleString()} pt</div>
          </div>
          <div className="tier-stat-box">
            <div className="tier-stat-label">현재 티어</div>
            <div className="tier-stat-value" style={{ color: myTier.color }}>{myTier.label.toUpperCase()}</div>
          </div>
          <div className="tier-stat-box">
            <div className="tier-stat-label">다음 티어까지</div>
            <div className="tier-stat-value" style={{ color: 'var(--accent-blue)' }}>
              {myTierIdx < TIERS.length - 1 ? `${(TIERS[myTierIdx + 1].min - MY_POINTS).toLocaleString()} pt` : 'MAX'}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="tier-cta">
          <div className="mode-buttons">
            <button className="btn-mode btn-practice" onClick={onPractice}>
              <span className="btn-mode-icon">⚡</span>
              <span className="btn-mode-label">연습</span>
              <span className="btn-mode-desc">랭크 영향 없음</span>
            </button>
            <button className="btn-mode btn-ranked" onClick={onRanked}>
              <span className="btn-mode-icon">🏆</span>
              <span className="btn-mode-label">경쟁전</span>
              <span className="btn-mode-desc">랭크 포인트 획득</span>
            </button>
            <button className="btn-mode btn-tournament" onClick={onTournament}>
              <span className="btn-mode-icon">🎯</span>
              <span className="btn-mode-label">대회</span>
              <span className="btn-mode-desc">오늘의 토너먼트</span>
            </button>
          </div>
          <button className="btn-tier-back" onClick={onBack}>
            뒤로
          </button>
        </div>
      </div>

      {/* Friends panel */}
      <div className="tier-friends-panel">
        <div className="friends-header">
          <span className="friends-title">FRIENDS</span>
          <span className="friends-online-count">{onlineFriends.length} online</span>
        </div>

        <div className="friends-section-label">온라인</div>
        {onlineFriends.map(f => (
          <div key={f.name} className="friend-row">
            <div className="friend-avatar" style={{ background: f.color + '22', color: f.color }}>
              {f.name[0].toUpperCase()}
            </div>
            <div className="friend-info">
              <div className="friend-name">{f.name}</div>
              <div className={`friend-status-text fst-${f.status}`}>
                {f.status === 'in-game' ? '게임 중' : '온라인'}
              </div>
            </div>
            <span className="friend-tier-badge">{f.tier}</span>
            {f.status === 'online' && (
              <button className="btn-invite">초대</button>
            )}
          </div>
        ))}

        <div className="friends-section-label" style={{ marginTop: 16 }}>오프라인</div>
        {offlineFriends.map(f => (
          <div key={f.name} className="friend-row friend-row-offline">
            <div className="friend-avatar" style={{ background: '#ffffff0a', color: 'var(--text-dim)' }}>
              {f.name[0].toUpperCase()}
            </div>
            <div className="friend-info">
              <div className="friend-name" style={{ color: 'var(--text-dim)' }}>{f.name}</div>
              <div className="friend-status-text fst-offline">오프라인</div>
            </div>
            <span className="friend-tier-badge" style={{ opacity: 0.4 }}>{f.tier}</span>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
