import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const statusClass = s => {
  if (s === 'résolu') return 'status-resolved';
  if (s === 'en cours') return 'status-inprogress';
  return 'status-pending';
};

const catIcon = { Déchets:'🗑️', Voirie:'🛣️', Éclairage:'💡', Eau:'💧', Autre:'📍' };

const STEPS = [
  { key:'submitted',   label:'Soumis',      desc:'Votre signalement a été reçu et enregistré.' },
  { key:'inprogress',  label:'En Cours',     desc:'Les autorités vérifient et travaillent sur le problème.' },
  { key:'resolved',    label:'Résolu',      desc:'Le problème a été corrigé. Merci !' },
];

const getStepActive = (step, status) => {
  if (step === 'submitted') return true;
  if (step === 'inprogress') return status === 'en cours' || status === 'résolu';
  if (step === 'resolved') return status === 'résolu';
  return false;
};

const TrackReport = ({ reports }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = e => {
    e.preventDefault();
    const q = query.trim().toUpperCase().replace(/^#/, '');
    if (!q) return;

    const lsReports = JSON.parse(localStorage.getItem('citycare_reports') || '[]');
    const allReports = [...reports, ...lsReports];
    const found = allReports.find(r => r.id.toUpperCase() === q);

    if (found) { setResult(found); setError(''); }
    else { setResult(null); setError('Aucun signalement trouvé. Essayez CITY001.'); }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <div className="text-center mb-10">
          <h1 className="section-title">Suivre mon Signalement</h1>
          <p className="text-muted">Entrez votre numéro de référence pour vérifier l'état actuel de votre demande.</p>
        </div>

        <div className="card mb-12">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              className="form-control"
              placeholder="Numéro de référence (ex: CITY001)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{ flex: 1, height: '52px' }}
            />
            <button type="submit" className="btn btn-lg">
              <Search size={18} /> Suivre
            </button>
          </form>
          {error && (
            <p style={{ color: '#d97706', fontSize: '0.9rem', marginTop: '1rem', fontWeight: 500 }}>{error}</p>
          )}
        </div>

        {result && (
          <div className="card animate-slide-up mb-12" style={{ border: '2px solid var(--accent)' }}>
            <div className="flex justify-between items-center mb-6 pb-6" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
              <div>
                <span className="text-muted text-sm uppercase letter-spacing-1">État Actuel</span>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Référence #{result.id}</h2>
              </div>
              <span className={`status-badge ${statusClass(result.status)}`} style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                {result.status}
              </span>
            </div>

            <div className="grid grid-2 mb-10">
              <div>
                <span className="text-muted text-sm">Catégorie</span>
                <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{catIcon[result.category]} {result.category}</p>
              </div>
              <div>
                <span className="text-muted text-sm">Lieu</span>
                <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{result.location}</p>
              </div>
            </div>

            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Chronologie de Résolution</h3>
            <div className="grid grid-3">
              {STEPS.map(step => {
                const active = getStepActive(step.key, result.status);
                return (
                  <div key={step.key} className={`timeline-item ${active ? 'active' : 'inactive'}`} style={{ padding: '1.5rem', background: active ? 'var(--bg-primary)' : 'transparent', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: active ? 'var(--text-main)' : 'var(--text-muted)' }}>{step.label}</h4>
                    <p className="text-sm text-muted">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.05)', margin: '4rem 0' }} />

        <div className="mb-8">
          <h2 style={{ fontSize: '1.75rem' }}>Tous les Signalements</h2>
          <p className="text-muted">Liste complète des incidents signalés par les citoyens.</p>
        </div>

        <div className="grid grid-2">
          {reports.map(r => (
            <div key={r.id} className="card report-card">
              <div className="flex justify-between items-center mb-4">
                <span className="category-pill">{catIcon[r.category]} {r.category}</span>
                <span className={`status-badge ${statusClass(r.status)}`}>{r.status}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{r.description}</h3>
              <p className="text-sm text-muted flex items-center gap-2 mb-4">
                <MapPin size={14} /> {r.location}
              </p>
              <div className="flex justify-between items-center mt-auto pt-4" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <span className="text-sm text-muted">{r.date}</span>
                <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>#{r.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrackReport;
