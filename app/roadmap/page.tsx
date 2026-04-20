export default function RoadmapPage() {
  const stack = [
    { icon: '🗄️', name: 'Notion', desc: '별도 백엔드 없이 메인 DB로 사용. 복잡한 인증/운영 불필요.', tag: 'Database', tagColor: 'var(--pri-l)', tagText: 'var(--pri-d)' },
    { icon: '⚛️', name: 'Next.js', desc: 'App Router 기반 풀스택 프레임워크. API 라우트 내장.', tag: 'Framework', tagColor: 'var(--surface2)', tagText: 'var(--text2)' },
    { icon: '📅', name: 'react-big-calendar', desc: '학습 기록을 날짜별로 시각화하는 달력 라이브러리.', tag: 'UI Library', tagColor: 'var(--teal-l)', tagText: 'var(--teal)' },
    { icon: '🚀', name: 'Vercel', desc: 'GitHub 연동 자동 배포. 환경변수 관리 포함.', tag: 'Deploy', tagColor: 'var(--amber-l)', tagText: 'var(--amber)' },
  ]

  const options = [
    {
      label: 'A',
      title: '프로젝트 초기화 및 환경 설정',
      desc: 'Next.js 프로젝트를 생성하고 로컬 Git 환경을 설정합니다. 회사/개인 계정 분리 세팅 포함.',
      status: 'done',
    },
    {
      label: 'B',
      title: '노션 데이터 연동',
      desc: '노션 데이터베이스 ID를 확보하고, API를 통해 공부 데이터를 정상적으로 불러오는지 확인합니다.',
      status: 'doing',
    },
    {
      label: 'C',
      title: '달력 뷰 UI 구현',
      desc: 'react-big-calendar로 학습 기록을 날짜별로 시각화합니다. 리스트 뷰와 달력 뷰를 토글 가능.',
      status: 'doing',
    },
  ]

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 20 }}>🗺️ 프로젝트 로드맵</h1>

      <div className="roadmap-stack">
        {stack.map(s => (
          <div key={s.name} className="stack-card">
            <div className="stack-icon">{s.icon}</div>
            <div className="stack-name">{s.name}</div>
            <div className="stack-desc">{s.desc}</div>
            <span className="stack-tag" style={{ background: s.tagColor, color: s.tagText }}>
              {s.tag}
            </span>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, color: 'var(--text2)' }}>
        실행 단계
      </h2>
      <div className="option-cards">
        {options.map(opt => (
          <div key={opt.label} className={`option-card${opt.status === 'done' ? ' active' : ''}`}>
            <div className="option-header">
              <div className="option-label">{opt.label}</div>
              <div className="option-title">{opt.title}</div>
              <span style={{
                fontSize: 12,
                fontWeight: 600,
                padding: '3px 10px',
                borderRadius: 'var(--r-full)',
                background: opt.status === 'done' ? 'var(--green-l)' : opt.status === 'doing' ? 'var(--amber-l)' : 'var(--surface2)',
                color: opt.status === 'done' ? 'var(--green)' : opt.status === 'doing' ? 'var(--amber)' : 'var(--text3)',
              }}>
                {opt.status === 'done' ? '완료' : opt.status === 'doing' ? '진행 중' : '예정'}
              </span>
            </div>
            <div className="option-desc">{opt.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
