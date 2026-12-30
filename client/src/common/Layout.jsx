import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigate from './Navigate'
const Layout = () => {
  return (
    <div className="page">
        <header><Navigate/></header>
           <main>
            <Outlet />
           </main>

        <footer> Bat-sheva Peterburgsky &copy;</footer>
    </div>
  )
}

export default Layout