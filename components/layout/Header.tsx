'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const TABS = [
  { href: '/plan',     label: '오늘의 플랜',      icon: '📋' },
  { href: '/timeline', label: '학습 타임라인',    icon: '📅' },
  { href: '/cards',    label: '복습 카드',        icon: '🃏' },
  { href: '/spec',     label: '스펙 & 뱃지',     icon: '🏆' },
  { href: '/roadmap',  label: '프로젝트 로드맵',  icon: '🗺️' },
]

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

export default function Header() {
  const pathname = usePathname()
  const [dateStr, setDateStr] = useState('')

  useEffect(() => {
    const d = new Date()
    setDateStr(
      `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} (${DAYS[d.getDay()]})`
    )
  }, [])

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">📚 StudyBoard</div>
        <nav className="nav">
          {TABS.map(tab => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`nav-item${pathname === tab.href ? ' active' : ''}`}
            >
              {tab.icon} <span>{tab.label}</span>
            </Link>
          ))}
        </nav>
        {dateStr && <span className="today-badge">{dateStr}</span>}
      </div>
    </header>
  )
}
