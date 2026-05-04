import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, BookOpen, Trash2, Lightbulb, Droplets } from 'lucide-react';

const catIcon = { Déchets:'🗑️', Voirie:'🛣️', Éclairage:'💡', Eau:'💧', Autre:'📍' };

const statusClass = s => {
  if (s === 'résolu')      return 'status-resolved';
  if (s === 'en cours')    return 'status-inprogress';
  return 'status-pending';
};

const ReportCard = ({ report }) => (
  <div className="card report-card animate-slide-up">
    <div className="flex justify-between items-start mb-4">
      <span className="status-badge" style={{ background: 'rgba(0,0,0,0.04)', color: 'var(--text-main)', fontSize: '0.75rem' }}>
        {catIcon[report.category] || '📍'} {report.category}
      </span>
      <span className={`status-badge ${statusClass(report.status)}`}>{report.status}</span>
    </div>
    <h3 style={{ fontSize:'1.1rem', marginBottom:'0.5rem', fontWeight: 700 }}>
      {report.description.substring(0, 55)}{report.description.length > 55 ? '…' : ''}
    </h3>
    <p className="flex items-center gap-2 text-sm text-muted mb-6">
      <MapPin size={14} /> {report.location}
    </p>
    <div className="flex justify-between items-center" style={{ borderTop:'1px solid rgba(0,0,0,0.05)', paddingTop:'1rem' }}>
      <span className="text-sm text-muted">{report.date}</span>
      <span style={{ fontWeight:700, fontSize:'0.85rem', color:'var(--text-main)' }}>#{report.id}</span>
    </div>
  </div>
);

const Home = ({ reports, onOpenReport }) => {
  const recent = reports.slice(0, 3);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Ensemble, améliorons <span className="logo-care">CityCare</span>.</h1>
            <p>Permettre aux citoyens du Maroc de signaler, suivre et améliorer les conditions de vie urbaine avec facilité et transparence.</p>
            <div className="hero-buttons">
              <button className="btn btn-lg" id="hero-report-btn" onClick={onOpenReport}>
                Signaler un Problème
              </button>
              <Link to="/map" className="btn btn-ghost btn-lg">
                Explorer la Carte <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="hero-stat-number">126</span>
                <span className="hero-stat-label">Signalements</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">49</span>
                <span className="hero-stat-label">Résolus</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">3.2k</span>
                <span className="hero-stat-label">Citoyens</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">94%</span>
                <span className="hero-stat-label">Confiance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Signalements Récents ── */}
      <section className="section container" style={{ paddingTop: '2.5rem' }}>
        <div className="section-header-center">
          <h2 className="section-title">Signalements de la Communauté</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
            Derniers incidents signalés par les résidents à travers la ville.
          </p>
          <Link to="/track" className="btn btn-secondary" style={{ padding: '0.4rem 1.25rem', fontSize: '0.85rem' }}>
            Voir tous les Signalements
          </Link>
        </div>
        <div className="grid grid-3">
          {recent.map(r => <ReportCard key={r.id} report={r} />)}
        </div>
      </section>

      {/* ── Comment ça marche ── */}
      <section className="section" style={{ background:'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h2 className="section-title">Comment CityCare fonctionne</h2>
          <p className="text-muted mb-12" style={{ maxWidth: '500px', margin: '0 auto 4rem', fontSize: '1.1rem' }}>Trois étapes simples du problème à la résolution.</p>
          <div className="grid grid-3">
            {[
              { icon:'📸', title:'Prendre une Photo', desc:'Un nid-de-poule, une lampe cassée ou un bac qui déborde ? Prenez une photo pour documenter le problème.' },
              { icon:'📍', title:'Envoyer un Signalement', desc:'Ouvrez le formulaire, ajoutez le lieu, la catégorie et la description. Fait en moins de 60 secondes.' },
              { icon:'✅', title:'Suivre la Résolution', desc:'Regardez l\'avancement en temps réel pendant que les autorités vérifient et corrigent le problème.' },
            ].map((s, idx) => (
              <div key={idx} className="card" style={{ textAlign: 'left', padding: '2.5rem' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{s.icon}</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{s.title}</h3>
                <p className="text-muted" style={{ lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Articles en Vedette ── */}
      <section className="section container">
        <div className="section-header-center">
          <h2 className="section-title">Apprendre et Améliorer</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem' }}>Conseils d'experts pour garder nos quartiers beaux et sûrs.</p>
        </div>
        <div className="grid grid-3">
          {[
            { icon: Trash2, title: 'Rues Propres', desc: 'Pourquoi les déchets nuisent à tous et comment vous pouvez aider.' },
            { icon: Lightbulb, title: 'Sécurité et Éclairage', desc: 'Comment des rues bien éclairées préviennent le crime et les accidents.' },
            { icon: Droplets, title: 'Économie d\'Eau', desc: 'Repérer et signaler les fuites pour préserver nos ressources.' }
          ].map((art, i) => (
            <div key={i} className="card" style={{ padding: '2rem' }}>
              <art.icon size={28} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{art.title}</h3>
              <p className="text-sm text-muted" style={{ marginBottom: '1.5rem' }}>{art.desc}</p>
              <Link to="/articles" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                Lire Plus <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section" style={{ background: 'var(--text-main)', color: '#fff' }}>
        <div className="container text-center">
          <h2 style={{ color:'#fff', marginBottom:'1.5rem', fontSize:'2.25rem' }}>Prêt à faire la différence ?</h2>
          <p style={{ color:'rgba(255,248,236,0.7)', marginBottom:'2.5rem', maxWidth:540, margin:'0 auto 2.5rem', fontSize: '1.1rem' }}>
            Votre contribution aide les autorités locales à prioriser les problèmes urgents. Signalez votre premier incident dès aujourd'hui.
          </p>
          <button className="btn btn-lg btn-secondary" style={{ borderColor: '#fff', color: '#fff' }} onClick={onOpenReport}>
            Signaler un Problème Maintenant
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
