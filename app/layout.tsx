import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'toiletGO - 駅トイレ問題を解決',
  description: '安心のトイレネットワーク',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
