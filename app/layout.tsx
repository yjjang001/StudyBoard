import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import { ToastProvider } from '@/components/layout/ToastProvider'

export const metadata: Metadata = {
  title: 'StudyBoard',
  description: '나만의 학습 관리 대시보드',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <ToastProvider>
          <Header />
          <main className="main">{children}</main>
        </ToastProvider>
      </body>
    </html>
  )
}
