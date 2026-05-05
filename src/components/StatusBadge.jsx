import React from 'react'

const STATUS_CONFIG = {
  'pending':    { label: 'En attente', className: 'bg-orange-100 text-orange-700' },
  'in-progress':{ label: 'En cours',   className: 'bg-blue-100 text-blue-700' },
  'resolved':   { label: 'Résolu',     className: 'bg-green-100 text-green-700' },
}

const CAT_CONFIG = {
  'Déchets':   { className: 'bg-yellow-100 text-yellow-700' },
  'Routes':    { className: 'bg-gray-100 text-gray-700' },
  'Éclairage': { className: 'bg-purple-100 text-purple-700' },
  'Eau':       { className: 'bg-cyan-100 text-cyan-700' },
  'Autre':     { className: 'bg-pink-100 text-pink-700' },
}

export function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || { label: status, className: 'bg-gray-100 text-gray-600' }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.className}`}>
      {cfg.label}
    </span>
  )
}

export function CategoryBadge({ category }) {
  const cfg = CAT_CONFIG[category] || { className: 'bg-gray-100 text-gray-600' }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.className}`}>
      {category}
    </span>
  )
}

export function ArticleCategoryBadge({ category }) {
  const map = {
    'Alert': 'bg-red-100 text-red-700',
    'Info': 'bg-blue-100 text-blue-700',
    'Event': 'bg-purple-100 text-purple-700',
    'Maintenance': 'bg-orange-100 text-orange-700',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${map[category] || 'bg-gray-100 text-gray-600'}`}>
      {category}
    </span>
  )
}
