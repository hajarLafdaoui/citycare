import React, { useState } from 'react'
import { AlertTriangle, Map, Download, Megaphone, TrendingUp, TrendingDown, Clock, CheckCircle, Loader2, AlertCircle } from 'lucide-react'
import { ISSUES } from '../data/mockData'
import { StatusBadge, CategoryBadge } from '../components/StatusBadge'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  const openIssues     = ISSUES.filter(i => i.status === 'pending').length
  const inProgress     = ISSUES.filter(i => i.status === 'in-progress').length
  const resolved       = ISSUES.filter(i => i.status === 'resolved').length
  const urgentCities   = ['Casablanca', 'Rabat'].filter(c => ISSUES.filter(i => i.city === c && i.status === 'pending').length >= 2)
  const recentIssues   = [...ISSUES].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10)

  const KPI_CARDS = [
    { label: 'Issues ouvertes', value: openIssues, icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50', trend: 'up', trendVal: '+3 aujourd\'hui' },
    { label: 'En cours', value: inProgress, icon: Loader2, color: 'text-blue-500', bg: 'bg-blue-50', trend: 'up', trendVal: '+2 cette semaine' },
    { label: 'Résolus cette semaine', value: resolved, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', trend: 'up', trendVal: '+5 vs semaine passée' },
    { label: 'Temps moyen résolution', value: '2.4j', icon: Clock, color: 'text-[#546B41]', bg: 'bg-[#99AD7A]/10', trend: 'down', trendVal: '-0.5j amélioration' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Alert banner */}
      {urgentCities.length > 0 && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-card px-5 py-3">
          <AlertTriangle size={20} className="text-red-500 flex-shrink-0" />
          <span className="text-sm font-medium text-red-700">
            ⚠ {openIssues} issues urgentes — principalement à {urgentCities.join(' et ')}. Action immédiate requise.
          </span>
        </div>
      )}

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <button onClick={() => navigate('/map')} className="btn-primary">
          <Map size={16} /> Voir la carte
        </button>
        <button className="btn-secondary">
          <Download size={16} /> Exporter rapport
        </button>
        <button onClick={() => navigate('/articles')} className="btn-secondary">
          <Megaphone size={16} /> Ajouter annonce
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_CARDS.map((card) => (
          <div key={card.label} className="kpi-card">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${card.bg}`}>
                <card.icon size={22} className={card.color} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${card.trend === 'up' ? 'text-green-600' : 'text-blue-600'}`}>
                {card.trend === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              </div>
            </div>
            <div className="font-playfair text-3xl font-bold text-[#546B41] mb-1">{card.value}</div>
            <div className="text-sm text-gray-500 font-medium mb-1">{card.label}</div>
            <div className="text-xs text-gray-400">{card.trendVal}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="card p-5">
        <h2 className="font-playfair text-lg font-semibold text-[#546B41] mb-4">Activité récente</h2>
        <div className="overflow-y-auto max-h-[480px] space-y-0 rounded-xl border border-[#DCCCAC] overflow-hidden">
          {recentIssues.map((issue, i) => (
            <div
              key={issue.id}
              className={`flex items-center gap-4 px-4 py-3 hover:bg-[#99AD7A]/10 transition-colors cursor-pointer border-b border-[#DCCCAC]/50 last:border-0 ${i % 2 === 0 ? 'bg-[#FFF8EC]' : 'bg-[#DCCCAC]/15'}`}
              onClick={() => navigate('/issues')}
            >
              <img src={issue.photo} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0 bg-[#DCCCAC]"
                onError={e => { e.target.style.background='#DCCCAC'; e.target.style.opacity=0 }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#546B41] truncate">{issue.title}</div>
                <div className="text-xs text-gray-400">{issue.city} · {issue.category}</div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <StatusBadge status={issue.status} />
                <span className="text-xs text-gray-400 hidden md:block">{issue.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Top cities */}
        <div className="card p-5 md:col-span-2">
          <h3 className="font-playfair text-base font-semibold text-[#546B41] mb-4">Issues par ville — Top 5</h3>
          <div className="space-y-3">
            {Object.entries(
              ISSUES.reduce((acc, i) => { acc[i.city] = (acc[i.city]||0)+1; return acc }, {})
            ).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([city, count]) => (
              <div key={city} className="flex items-center gap-3">
                <div className="text-sm font-medium text-[#546B41] w-28 flex-shrink-0">{city}</div>
                <div className="flex-1 h-2 bg-[#DCCCAC]/40 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-[#546B41]" style={{ width: `${(count/ISSUES.length)*100}%` }} />
                </div>
                <div className="text-xs font-semibold text-[#546B41] w-6 text-right">{count}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Status donut text */}
        <div className="card p-5">
          <h3 className="font-playfair text-base font-semibold text-[#546B41] mb-4">Répartition statuts</h3>
          <div className="space-y-3">
            {[
              { label: 'En attente', val: openIssues, color: 'bg-orange-400' },
              { label: 'En cours', val: inProgress, color: 'bg-blue-400' },
              { label: 'Résolu', val: resolved, color: 'bg-green-400' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
                  <span className="text-sm text-gray-600">{s.label}</span>
                </div>
                <span className="text-sm font-bold text-[#546B41]">{s.val}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-[#DCCCAC]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#546B41]">Total</span>
                <span className="text-sm font-bold text-[#546B41]">{ISSUES.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
