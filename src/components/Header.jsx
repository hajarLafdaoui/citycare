import React, { useState } from 'react'
import { Search, Bell, ChevronDown } from 'lucide-react'
import { ISSUES } from '../data/mockData'

export default function Header({ title }) {
  const [showNotif, setShowNotif] = useState(false)
  const pendingCount = ISSUES.filter(i => i.status === 'pending').length

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-3 bg-[#FFF8EC] border-b border-[#DCCCAC]">
      <h1 className="font-playfair text-xl font-semibold text-[#546B41]">{title}</h1>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search size={16} className="absolute left-3 text-[#99AD7A]" />
          <input
            type="text"
            placeholder="Rechercher issues, villes..."
            className="pl-9 pr-4 py-2 rounded-xl border border-[#DCCCAC] bg-white text-sm text-[#546B41] placeholder-[#DCCCAC] focus:outline-none focus:ring-2 focus:ring-[#99AD7A] w-64"
          />
        </div>

        {/* Notifications bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 rounded-xl hover:bg-[#DCCCAC]/40 transition-colors"
          >
            <Bell size={20} className="text-[#546B41]" />
            {pendingCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-orange-500 text-white text-[10px] flex items-center justify-center font-bold">
                {pendingCount}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 card shadow-lg z-50">
              <div className="p-4 border-b border-[#DCCCAC]">
                <span className="font-semibold text-[#546B41] text-sm">Notifications récentes</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {ISSUES.filter(i => i.status === 'pending').slice(0, 5).map(issue => (
                  <div key={issue.id} className="px-4 py-3 border-b border-[#DCCCAC]/50 hover:bg-[#DCCCAC]/20">
                    <div className="text-sm font-medium text-[#546B41]">{issue.title}</div>
                    <div className="text-xs text-gray-500">{issue.city} · {issue.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-[#546B41] flex items-center justify-center text-white text-sm font-bold">
            A
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-semibold text-[#546B41] leading-none">Admin</div>
            <div className="text-xs text-gray-400">Autorité</div>
          </div>
          <ChevronDown size={14} className="text-gray-400 hidden md:block" />
        </div>
      </div>
    </header>
  )
}
