import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Filter } from 'lucide-react';

/* Fix Leaflet default icon */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

/* Morocco — centred on Casablanca */
const CITY_CENTER = [33.5731, -7.5898];
const OFFSETS = [
  [0.014, -0.020], [-0.010, 0.025], [0.022, 0.008],
  [-0.017, -0.013], [0.007, 0.021], [-0.024, 0.004],
  [0.018, -0.015], [-0.006, 0.017],
];

const CATEGORIES = ['Tous', 'Déchets', 'Voirie', 'Éclairage', 'Eau', 'Autre'];
const CAT_EMOJI = { Déchets:'🗑️', Voirie:'🛣️', Éclairage:'💡', Eau:'💧', Autre:'📍' };

const statusClass = s => {
  if (s === 'résolu')      return 'status-resolved';
  if (s === 'en cours')    return 'status-inprogress';
  return 'status-pending';
};

const MapPage = ({ reports }) => {
  const [filter, setFilter] = useState('Tous');

  const mappedReports = useMemo(() =>
    reports.map((r, i) => ({
      ...r,
      lat: CITY_CENTER[0] + OFFSETS[i % OFFSETS.length][0],
      lng: CITY_CENTER[1] + OFFSETS[i % OFFSETS.length][1],
    })),
  [reports]);

  const visible = filter === 'Tous'
    ? mappedReports
    : mappedReports.filter(r => r.category === filter);

  return (
    <div className="container section">
      <div className="page-header">
        <h1 className="section-title">Carte de la Ville</h1>
        <p className="text-muted">Parcourez et filtrez les signalements à travers la ville.</p>
      </div>

      <div className="map-layout">
        {/* Sidebar */}
        <aside>
          <div className="card map-sidebar-card">
            <h3 className="sidebar-heading">
              <Filter size={15} color="var(--accent)" /> Filtres
            </h3>

            <label className="filter-label">Catégorie</label>
            <div className="filter-list">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`filter-btn${filter === cat ? ' active' : ''}`}
                >
                  <span>{CAT_EMOJI[cat] || '🗺️'}</span> {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Map */}
        <div>
          <MapContainer center={CITY_CENTER} zoom={13} scrollWheelZoom={false} style={{ height: 520 }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {visible.map(r => (
              <Marker key={r.id} position={[r.lat, r.lng]}>
                <Popup>
                  <div style={{ minWidth: 170 }}>
                    <p style={{ fontWeight: 700, marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                      {CAT_EMOJI[r.category]} {r.category}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: '#555', marginBottom: '0.35rem' }}>
                      {r.location}
                    </p>
                    <span className={`status-badge ${statusClass(r.status)}`} style={{ fontSize: '0.72rem' }}>
                      {r.status}
                    </span>
                    <p style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: '#333' }}>{r.description}</p>
                    <p style={{ fontSize: '0.72rem', color: '#999', marginTop: '0.3rem' }}>#{r.id}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
