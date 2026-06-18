import React from 'react'
import '../styles/globals.css'
import Sidebar from '../components/layout/Sidebar'

export const metadata = {
  title: 'Service Board',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen bg-slate-50 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
