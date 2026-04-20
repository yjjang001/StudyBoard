import type { BadgeState } from '@/lib/badges'

export default function BadgesGrid({ badges }: { badges: BadgeState[] }) {
  const unlocked = badges.filter(b => b.unlocked).length

  return (
    <div className="badges-section">
      <div className="badges-title">
        🏅 뱃지 ({unlocked}/{badges.length})
      </div>
      <div className="badges-grid">
        {badges.map(b => (
          <div key={b.id} className={`badge-item${b.unlocked ? ' unlocked' : ' locked'}`}>
            <span className="badge-emoji">{b.emoji}</span>
            <div>
              <div className="badge-name">{b.name}</div>
              <div className="badge-desc">{b.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
