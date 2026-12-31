import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigate from './Navigate'

const isGitHubPages =
  typeof window !== 'undefined' &&
  window.location.hostname.endsWith('github.io')

const Layout = () => {
  return (
    <div className="page">
      <header>
        <Navigate />
        {isGitHubPages && (
          <div style={{ fontSize: '0.8rem', textAlign: 'center', opacity: 0.75, padding: '4px 8px' }}>
            תצוגת דמו בלבד (GitHub Pages) — הנתונים אינם מחוברים לשרת אמיתי
          </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Bat-sheva Peterburgsky &copy;</footer>
    </div>
  )
}

export default Layout
