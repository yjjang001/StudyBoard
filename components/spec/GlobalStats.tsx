interface Props {
  plansCount: number
  donePlans: number
  timelineCount: number
  cardsCount: number
  totalHours: number
}

export default function GlobalStats({ plansCount, donePlans, timelineCount, cardsCount, totalHours }: Props) {
  return (
    <div className="global-stats">
      <div className="global-stats-title">📊 전체 통계</div>
      <div className="global-stats-grid">
        <div className="gstat">
          <div className="gstat-num">{donePlans}</div>
          <div className="gstat-label">완료한 플랜</div>
        </div>
        <div className="gstat">
          <div className="gstat-num">{timelineCount}</div>
          <div className="gstat-label">학습 기록</div>
        </div>
        <div className="gstat">
          <div className="gstat-num">{cardsCount}</div>
          <div className="gstat-label">복습 카드</div>
        </div>
        <div className="gstat">
          <div className="gstat-num">{totalHours}h</div>
          <div className="gstat-label">누적 학습 시간</div>
        </div>
      </div>
    </div>
  )
}
