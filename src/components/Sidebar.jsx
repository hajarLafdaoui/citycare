import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  Home, Map, ClipboardList, Newspaper, BarChart2,
  Bell, User, ChevronLeft, ChevronRight, Leaf
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', icon: Home, label: 'Vue d\'ensemble' },
  { to: '/map', icon: Map, label: 'Carte Nationale' },
  { to: '/issues', icon: ClipboardList, label: 'Gestion Issues' },
  { to: '/articles', icon: Newspaper, label: 'Annonces' },
  { to: '/analytics', icon: BarChart2, label: 'Analytiques' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/profile', icon: User, label: 'Profil Admin' },
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className="flex flex-col h-screen sticky top-0 transition-all duration-300 z-30"
      style={{
        width: collapsed ? '72px' : '240px',
        background: '#546B41',
        minHeight: '100vh',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-[#99AD7A] flex items-center justify-center flex-shrink-0">
          <Leaf size={18} color="#546B41" />
        </div>
        {!collapsed && (
          <div>
            <div className="font-playfair font-bold text-white text-lg leading-none">CityCare</div>
            <div className="text-[#99AD7A] text-[11px] font-outfit">Autorités Municipales</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 mx-2 mb-1 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 ${
                isActive
                  ? 'bg-[#99AD7A] text-[#546B41] font-semibold'
                  : 'text-[#d4e8b0] hover:bg-white/10 hover:text-white'
              }`
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={20} className="flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse button */}
      <div className="border-t border-white/10 p-3">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-[#d4e8b0] hover:bg-white/10 hover:text-white transition-all duration-200 text-sm"
        >
          {collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /><span>Réduire</span></>}
        </button>
      </div>
    </aside>
  )
}
