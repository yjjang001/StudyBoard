interface Props {
  total: number
  done: number
  minutes: number
}

export default function PlanStats({ total, done, minutes }: Props) {
  const rate = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="plan-stats">
      <div className="stat-card">
        <div className="stat-num">{done}</div>
        <div className="stat-label">완료</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">{total}</div>
        <div className="stat-label">전체</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">{minutes}</div>
        <div className="stat-label">총 분</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">{rate}%</div>
        <div className="stat-label">달성률</div>
      </div>
    </div>
  )
}
