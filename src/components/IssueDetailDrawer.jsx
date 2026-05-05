import React, { useState, useEffect } from 'react'
import { X, MapPin, User, Clock, CheckCircle, AlertCircle, Loader2, Bell } from 'lucide-react'
import { StatusBadge, CategoryBadge } from './StatusBadge'
import { ISSUES } from '../data/mockData'

const STATUS_LABELS = {
  'pending': 'En attente',
  'in-progress': 'En cours',
  'resolved': 'Résolu',
}

const HISTORY = [
  { label: 'Issue signalée par citoyen', time: '09:14', icon: AlertCircle, color: 'text-orange-500' },
  { label: 'Issue reçue et enregistrée', time: '09:20', icon: CheckCircle, color: 'text-blue-500' },
  { label: 'Assignée à l\'agent terrain', time: '10:05', icon: User, color: 'text-purple-500' },
  { label: 'Intervention planifiée', time: '14:00', icon: Clock, color: 'text-[#546B41]' },
]

export default function IssueDetailDrawer({ issue, onClose, onStatusChange }) {
  const [status, setStatus] = useState(issue?.status || 'pending')
  const [notified, setNotified] = useState(false)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    setStatus(issue?.status || 'pending')
    setNotified(false)
  }, [issue])

  if (!issue) return null

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus)
    if (onStatusChange) onStatusChange(issue.id, newStatus)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-xl bg-[#FFF8EC] z-50 shadow-2xl overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCCCAC] bg-[#546B41]">
          <div>
            <div className="font-playfair text-white font-semibold text-lg">{issue.id}</div>
            <div className="text-[#99AD7A] text-sm">{issue.city}</div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 p-6 space-y-6">
          {/* Photo */}
          <div className="rounded-card overflow-hidden aspect-video bg-[#DCCCAC]">
            <img
              src={issue.photo}
              alt={issue.title}
              className="w-full h-full object-cover"
              onError={e => { e.target.style.display='none' }}
            />
          </div>

          {/* Title & Badges */}
          <div>
            <h2 className="font-playfair text-xl font-semibold text-[#546B41] mb-2">{issue.title}</h2>
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={status} />
              <CategoryBadge category={issue.category} />
            </div>
          </div>

          {/* Description */}
          <div className="card p-4">
            <div className="text-xs font-semibold text-[#99AD7A] uppercase mb-2">Description</div>
            <p className="text-sm text-gray-700 leading-relaxed">{issue.description}</p>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card p-3">
              <div className="text-xs text-gray-400 mb-1">Ville</div>
              <div className="font-semibold text-[#546B41] text-sm flex items-center gap-1">
                <MapPin size={13} /> {issue.city}
              </div>
            </div>
            <div className="card p-3">
              <div className="text-xs text-gray-400 mb-1">Date signalement</div>
              <div className="font-semibold text-[#546B41] text-sm flex items-center gap-1">
                <Clock size={13} /> {issue.date}
              </div>
            </div>
            <div className="card p-3 col-span-2">
              <div className="text-xs text-gray-400 mb-1">Agent assigné</div>
              <div className="font-semibold text-[#546B41] text-sm flex items-center gap-1">
                <User size={13} /> {issue.assignedAgent}
              </div>
            </div>
          </div>

          {/* Mini map placeholder */}
          <div className="card p-4">
            <div className="text-xs font-semibold text-[#99AD7A] uppercase mb-3">Localisation GPS</div>
            <div className="rounded-xl overflow-hidden bg-[#DCCCAC]/40 h-36 flex items-center justify-center">
              <div className="text-center text-sm text-[#546B41]">
                <MapPin size={24} className="mx-auto mb-1 text-[#546B41]" />
                <div className="font-medium">{issue.city}</div>
                <div className="text-xs text-gray-400">{issue.coords[0].toFixed(4)}°N, {Math.abs(issue.coords[1]).toFixed(4)}°W</div>
              </div>
            </div>
          </div>

          {/* Activity timeline */}
          <div className="card p-4">
            <div className="text-xs font-semibold text-[#99AD7A] uppercase mb-3">Historique d'activité</div>
            <div className="space-y-3">
              {HISTORY.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-0.5 ${h.color}`}>
                    <h.icon size={15} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-[#546B41]">{h.label}</div>
                    <div className="text-xs text-gray-400">{issue.date} à {h.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="card p-4 space-y-3">
            <div className="text-xs font-semibold text-[#99AD7A] uppercase mb-1">Actions</div>
            <div>
              <label className="text-sm font-medium text-[#546B41] block mb-1">Changer le statut</label>
              <select
                value={status}
                onChange={e => handleStatusChange(e.target.value)}
                className="filter-select w-full"
              >
                <option value="pending">En attente</option>
                <option value="in-progress">En cours</option>
                <option value="resolved">Résolu</option>
              </select>
            </div>
            <button
              onClick={() => setNotified(true)}
              className={`btn-primary w-full justify-center ${notified ? 'bg-[#99AD7A]' : ''}`}
            >
              <Bell size={16} />
              {notified ? 'Citoyen notifié ✓' : 'Notifier le citoyen'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
