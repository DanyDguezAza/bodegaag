import React from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

export const Layout = ({ children }) => {
  return (
    <div className="app">
      <Header />
      <main className="main" style={{ width: '100%', padding: 0, margin: 0 }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}