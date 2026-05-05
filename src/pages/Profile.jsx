import React, { useState } from 'react'
import { User, Shield, Globe, Save } from 'lucide-react'
import { AGENTS, CITIZEN_FEEDBACK, MAINTENANCE_EVENTS } from '../data/mockData'

function StarRating({ val }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`text-base ${i <= val ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
      ))}
    </div>
  )
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className="p-6 space-y-5">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#DCCCAC] pb-0">
        {[
          { id: 'profile', label: '👤 Profil' },
          { id: 'agents', label: '🧑‍💼 Agents' },
          { id: 'feedback', label: '⭐ Feedback citoyens' },
          { id: 'calendar', label: '📅 Calendrier maintenance' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === tab.id
                ? 'border-[#546B41] text-[#546B41]'
                : 'border-transparent text-gray-400 hover:text-[#546B41]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[#546B41] flex items-center justify-center text-white text-2xl font-bold font-playfair">A</div>
              <div>
                <h2 className="font-playfair text-xl font-semibold text-[#546B41]">Administrateur</h2>
                <p className="text-sm text-gray-400">admin@citycare.ma</p>
                <span className="px-2 py-0.5 rounded-full bg-[#99AD7A]/20 text-[#546B41] text-xs font-semibold">Super Admin</span>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Nom complet', val: 'Administrateur CityCare' },
                { label: 'Email', val: 'admin@citycare.ma' },
                { label: 'Téléphone', val: '+212 6XX XXX XXX' },
                { label: 'Région', val: 'Casablanca-Settat' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs text-gray-400 mb-1">{f.label}</label>
                  <input className="filter-select w-full" defaultValue={f.val} />
                </div>
              ))}
              <button className="btn-primary w-full justify-center mt-2">
                <Save size={15} /> Sauvegarder
              </button>
            </div>
          </div>
          <div className="card p-6 space-y-4">
            <h3 className="font-playfair text-base font-semibold text-[#546B41]">Sécurité & Accès</h3>
            {[
              { icon: Shield, label: 'Changer le mot de passe', action: 'Modifier' },
              { icon: Globe, label: 'Langue de l\'interface', action: 'Français ▾' },
              { icon: User, label: 'Sessions actives', action: '2 sessions' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-3 border border-[#DCCCAC] rounded-xl">
                <div className="flex items-center gap-3">
                  <item.icon size={18} className="text-[#546B41]" />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                <button className="text-xs font-semibold text-[#546B41] hover:underline">{item.action}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Agents tab */}
      {activeTab === 'agents' && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#546B41] text-white">
                <th className="px-5 py-3 text-left">Agent</th>
                <th className="px-5 py-3 text-left">Rôle</th>
                <th className="px-5 py-3 text-left">Ville</th>
                <th className="px-5 py-3 text-center">Issues traitées</th>
                <th className="px-5 py-3 text-center">Statut</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((agent, i) => (
                <tr key={agent.id} className={`border-b border-[#DCCCAC]/40 hover:bg-[#99AD7A]/10 ${i%2===0?'bg-[#FFF8EC]':'bg-[#DCCCAC]/15'}`}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#546B41] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{agent.avatar}</div>
                      <span className="font-medium text-[#546B41]">{agent.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-500">{agent.role}</td>
                  <td className="px-5 py-3 text-gray-600">{agent.city}</td>
                  <td className="px-5 py-3 text-center">
                    <span className="font-bold text-[#546B41]">{agent.issues}</span>
                  </td>
                  <td className="px-5 py-3 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${agent.status==='active'?'bg-green-100 text-green-700':'bg-gray-100 text-gray-500'}`}>
                      {agent.status === 'active' ? 'Actif' : 'Congé'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Feedback tab */}
      {activeTab === 'feedback' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="kpi-card text-center">
              <div className="font-playfair text-3xl font-bold text-yellow-500 mb-1">
                {(CITIZEN_FEEDBACK.reduce((s,f)=>s+f.rating,0)/CITIZEN_FEEDBACK.length).toFixed(1)}
              </div>
              <div className="text-sm text-gray-500">Note moyenne citoyens</div>
            </div>
            <div className="kpi-card text-center">
              <div className="font-playfair text-3xl font-bold text-[#546B41] mb-1">{CITIZEN_FEEDBACK.length}</div>
              <div className="text-sm text-gray-500">Évaluations reçues</div>
            </div>
            <div className="kpi-card text-center">
              <div className="font-playfair text-3xl font-bold text-green-500 mb-1">
                {Math.round(CITIZEN_FEEDBACK.filter(f=>f.rating>=4).length/CITIZEN_FEEDBACK.length*100)}%
              </div>
              <div className="text-sm text-gray-500">Satisfaction ≥4/5</div>
            </div>
          </div>
          {CITIZEN_FEEDBACK.map((fb, i) => (
            <div key={i} className="card p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#DCCCAC] flex items-center justify-center text-[#546B41] font-bold text-sm flex-shrink-0">C</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <StarRating val={fb.rating} />
                  <span className="text-xs text-gray-400">{fb.city} · {fb.date}</span>
                </div>
                <p className="text-sm text-gray-600 italic">"{fb.comment}"</p>
                <div className="text-xs text-gray-400 mt-1">Issue: {fb.issueId}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Calendar tab */}
      {activeTab === 'calendar' && (
        <div className="space-y-4">
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#546B41] text-white">
                  <th className="px-5 py-3 text-left">Maintenance</th>
                  <th className="px-5 py-3 text-left">Ville</th>
                  <th className="px-5 py-3 text-left">Type</th>
                  <th className="px-5 py-3 text-left">Date prévue</th>
                  <th className="px-5 py-3 text-left">Issue liée</th>
                  <th className="px-5 py-3 text-center">Statut</th>
                </tr>
              </thead>
              <tbody>
                {MAINTENANCE_EVENTS.map((ev, i) => (
                  <tr key={ev.id} className={`border-b border-[#DCCCAC]/40 ${i%2===0?'bg-[#FFF8EC]':'bg-[#DCCCAC]/15'}`}>
                    <td className="px-5 py-3 font-medium text-[#546B41]">{ev.title}</td>
                    <td className="px-5 py-3 text-gray-500">{ev.city}</td>
                    <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full bg-[#99AD7A]/20 text-[#546B41] text-xs">{ev.type}</span></td>
                    <td className="px-5 py-3 text-gray-600">{ev.date}</td>
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">{ev.linkedIssue}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${ev.status==='planned'?'bg-blue-100 text-blue-700':'bg-orange-100 text-orange-700'}`}>
                        {ev.status === 'planned' ? 'Planifié' : 'En cours'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
