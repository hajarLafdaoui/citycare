import React, { useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { ISSUES, CITIES_COORDS, CITY_LIST } from '../data/mockData'
import { StatusBadge, CategoryBadge } from '../components/StatusBadge'
import { RotateCcw } from 'lucide-react'

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const STATUS_COLORS = {
  'pending':     '#f97316',
  'in-progress': '#3b82f6',
  'resolved':    '#22c55e',
}

function createColoredIcon(color) {
  return L.divIcon({
    html: `<div style="
      width:14px; height:14px; border-radius:50%;
      background:${color}; border:2.5px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    className: '',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  })
}

function MapController({ center, zoom }) {
  const map = useMap()
  if (center) map.setView(center, zoom)
  return null
}

function ResetButton({ mapRef }) {
  return (
    <button
      onClick={() => mapRef.current?.setView([31.7917, -7.0926], 6)}
      className="absolute bottom-6 right-6 z-[1000] btn-primary shadow-lg"
    >
      <RotateCcw size={15} /> Zoom Maroc
    </button>
  )
}

export default function MapView() {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCity, setFilterCity] = useState('')
  const mapRef = useRef(null)

  const filtered = ISSUES.filter(i =>
    (filterStatus === 'all' || i.status === filterStatus) &&
    (!filterCity || i.city === filterCity)
  )

  const MOROCCO_BOUNDS = [[27.6, -13.2], [35.9, -1.0]]

  return (
    <div className="p-6 space-y-4">
      {/* Filter bar */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="flex gap-2">
          {['all', 'pending', 'in-progress', 'resolved'].map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                filterStatus === s
                  ? 'bg-[#546B41] text-white border-[#546B41]'
                  : 'bg-white text-[#546B41] border-[#DCCCAC] hover:border-[#546B41]'
              }`}
            >
              {s === 'all' ? 'Tous' : s === 'pending' ? 'En attente' : s === 'in-progress' ? 'En cours' : 'Résolu'}
            </button>
          ))}
        </div>
        <select
          className="filter-select"
          value={filterCity}
          onChange={e => {
            setFilterCity(e.target.value)
            if (e.target.value && CITIES_COORDS[e.target.value]) {
              mapRef.current?.setView(CITIES_COORDS[e.target.value], 13)
            }
          }}
        >
          <option value="">Toutes les villes</option>
          {CITY_LIST.map(c => <option key={c}>{c}</option>)}
        </select>
        <span className="text-sm text-gray-500 ml-auto">{filtered.length} issue(s) affichée(s)</span>
      </div>

      {/* Map */}
      <div className="card overflow-hidden relative" style={{ height: 'calc(100vh - 220px)', minHeight: '500px' }}>
        <MapContainer
          center={[31.7917, -7.0926]}
          zoom={6}
          maxBounds={MOROCCO_BOUNDS}
          maxBoundsViscosity={0.9}
          style={{ width: '100%', height: '100%' }}
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filtered.map(issue => (
            <Marker
              key={issue.id}
              position={issue.coords}
              icon={createColoredIcon(STATUS_COLORS[issue.status])}
            >
              <Popup>
                <div style={{ fontFamily: 'Outfit, sans-serif', minWidth: '200px' }}>
                  <div style={{ fontWeight: 700, color: '#546B41', marginBottom: '6px', fontSize: '14px' }}>
                    {issue.title}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={{ background: STATUS_COLORS[issue.status] + '20', color: STATUS_COLORS[issue.status], padding: '2px 8px', borderRadius: '9999px', fontSize: '11px', fontWeight: 600 }}>
                      {issue.status === 'pending' ? 'En attente' : issue.status === 'in-progress' ? 'En cours' : 'Résolu'}
                    </span>
                    <span style={{ background: '#DCCCAC40', color: '#546B41', padding: '2px 8px', borderRadius: '9999px', fontSize: '11px' }}>
                      {issue.category}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '10px' }}>
                    📍 {issue.city} · {issue.date}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 z-[1000] card p-3 shadow-lg">
          <div className="text-xs font-semibold text-[#546B41] mb-2">Légende</div>
          {[
            { color: '#f97316', label: 'En attente' },
            { color: '#3b82f6', label: 'En cours' },
            { color: '#22c55e', label: 'Résolu' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: l.color }} />
              <span className="text-xs text-gray-600">{l.label}</span>
            </div>
          ))}
        </div>

        {/* Reset button */}
        <button
          onClick={() => mapRef.current?.setView([31.7917, -7.0926], 6)}
          className="absolute bottom-6 right-6 z-[1000] flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium shadow-lg"
          style={{ background: '#546B41', color: 'white' }}
        >
          <RotateCcw size={15} /> Zoom Maroc
        </button>
      </div>
    </div>
  )
}
