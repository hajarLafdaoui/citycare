import React, { useState } from 'react'
import { Plus, Trash2, Bell, Mail, Smartphone } from 'lucide-react'
import { ALERT_RULES, CITY_LIST } from '../data/mockData'

const MESSAGE_TEMPLATES = [
  { id: 1, name: 'Issue reçue', content: 'Votre signalement {id} a bien été reçu et sera traité dans les plus brefs délais.' },
  { id: 2, name: 'Issue en cours', content: 'Votre signalement {id} est désormais pris en charge par notre équipe.' },
  { id: 3, name: 'Issue résolue', content: 'Votre signalement {id} a été résolu. Merci pour votre participation citoyenne!' },
]

export default function Notifications() {
  const [rules, setRules] = useState(ALERT_RULES)
  const [templates, setTemplates] = useState(MESSAGE_TEMPLATES)
  const [editTpl, setEditTpl] = useState(null)

  const toggleChannel = (id, channel) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, [channel]: !r[channel] } : r))
  }
  const toggleActive = (id) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))
  }

  return (
    <div className="p-6 space-y-8">
      {/* Alert Rules */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-playfair text-lg font-semibold text-[#546B41]">Règles d'alerte</h2>
          <button className="btn-primary text-sm py-1.5">
            <Plus size={14} /> Nouvelle règle
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#546B41] text-white text-left">
                <th className="px-4 py-2.5 rounded-tl-lg">Condition</th>
                <th className="px-4 py-2.5">Ville</th>
                <th className="px-4 py-2.5 text-center"><Mail size={14} className="inline" /></th>
                <th className="px-4 py-2.5 text-center"><Smartphone size={14} className="inline" /></th>
                <th className="px-4 py-2.5 text-center"><Bell size={14} className="inline" /></th>
                <th className="px-4 py-2.5">Statut</th>
                <th className="px-4 py-2.5 rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule, i) => (
                <tr key={rule.id} className={`border-b border-[#DCCCAC]/40 ${i%2===0 ? 'bg-[#FFF8EC]' : 'bg-[#DCCCAC]/15'}`}>
                  <td className="px-4 py-3 font-medium text-[#546B41]">{rule.condition}</td>
                  <td className="px-4 py-3 text-gray-500">{rule.city}</td>
                  {['email', 'sms', 'push'].map(ch => (
                    <td key={ch} className="px-4 py-3 text-center">
                      <label className="toggle-switch">
                        <input type="checkbox" checked={rule[ch]} onChange={() => toggleChannel(rule.id, ch)} />
                        <span className="toggle-slider" />
                      </label>
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <label className="toggle-switch">
                      <input type="checkbox" checked={rule.active} onChange={() => toggleActive(rule.id)} />
                      <span className="toggle-slider" />
                    </label>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setRules(prev => prev.filter(r => r.id !== rule.id))} className="text-red-400 hover:text-red-600">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notification channels global */}
      <div className="card p-5">
        <h2 className="font-playfair text-lg font-semibold text-[#546B41] mb-4">Canaux de notification globaux</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Email', icon: Mail, desc: 'Recevoir les alertes par email', enabled: true },
            { label: 'SMS', icon: Smartphone, desc: 'Recevoir les alertes par SMS', enabled: false },
            { label: 'Push', icon: Bell, desc: 'Notifications push navigateur', enabled: true },
          ].map(ch => (
            <div key={ch.label} className="flex items-center gap-4 p-4 border border-[#DCCCAC] rounded-card">
              <div className="p-2.5 bg-[#99AD7A]/20 rounded-xl">
                <ch.icon size={20} className="text-[#546B41]" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-[#546B41] text-sm">{ch.label}</div>
                <div className="text-xs text-gray-400">{ch.desc}</div>
              </div>
              <label className="toggle-switch flex-shrink-0">
                <input type="checkbox" defaultChecked={ch.enabled} />
                <span className="toggle-slider" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Message templates */}
      <div className="card p-5">
        <h2 className="font-playfair text-lg font-semibold text-[#546B41] mb-4">Modèles de messages citoyens</h2>
        <div className="space-y-3">
          {templates.map(tpl => (
            <div key={tpl.id} className="border border-[#DCCCAC] rounded-card p-4 hover:border-[#99AD7A] transition-colors">
              {editTpl === tpl.id ? (
                <div className="space-y-2">
                  <input
                    className="filter-select w-full font-semibold"
                    defaultValue={tpl.name}
                    id={`tpl-name-${tpl.id}`}
                  />
                  <textarea
                    className="filter-select w-full h-20 resize-none text-sm"
                    defaultValue={tpl.content}
                    id={`tpl-content-${tpl.id}`}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const name = document.getElementById(`tpl-name-${tpl.id}`).value
                        const content = document.getElementById(`tpl-content-${tpl.id}`).value
                        setTemplates(prev => prev.map(t => t.id === tpl.id ? {...t, name, content} : t))
                        setEditTpl(null)
                      }}
                      className="btn-primary text-xs py-1.5"
                    >Sauvegarder</button>
                    <button onClick={() => setEditTpl(null)} className="btn-secondary text-xs py-1.5">Annuler</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-[#546B41] text-sm mb-1">{tpl.name}</div>
                    <div className="text-xs text-gray-500 italic">{tpl.content}</div>
                  </div>
                  <button onClick={() => setEditTpl(tpl.id)} className="btn-secondary text-xs py-1 px-2 flex-shrink-0">Modifier</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
