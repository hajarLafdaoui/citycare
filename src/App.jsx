import React, { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import MapView from './pages/MapView'
import IssuesList from './pages/IssuesList'
import Articles from './pages/Articles'
import Analytics from './pages/Analytics'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'

const PAGE_TITLES = {
  '/':              'Vue d\'ensemble',
  '/map':           'Carte Nationale — Maroc',
  '/issues':        'Gestion des Issues',
  '/articles':      'Articles & Annonces',
  '/analytics':     'Analytiques & Rapports',
  '/notifications': 'Notifications & Paramètres',
  '/profile':       'Profil Administrateur',
}

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const title = PAGE_TITLES[location.pathname] || 'CityCare'

  return (
    <div className="flex h-screen overflow-hidden bg-[#FFF8EC]">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(p => !p)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/"              element={<Dashboard />} />
            <Route path="/map"           element={<MapView />} />
            <Route path="/issues"        element={<IssuesList />} />
            <Route path="/articles"      element={<Articles />} />
            <Route path="/analytics"     element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile"       element={<Profile />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
