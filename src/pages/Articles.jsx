import React from 'react';
import { BookOpen, ArrowRight, Trash2, Lightbulb, Droplets } from 'lucide-react';

const ARTICLES = [
  {
    id: 1,
    title: 'Gardons nos rues propres',
    desc: 'Pourquoi les déchets nuisent à la communauté et comment s\'en débarrasser correctement dans notre ville.',
    icon: Trash2,
    date: '10 Mai 2026',
    category: 'Environnement',
    content: 'Garder nos rues propres est plus qu\'une simple question d\'esthétique ; c\'est une question de santé, de sécurité et de fierté communautaire.'
  },
  {
    id: 2,
    title: 'La sécurité d\'abord : L\'éclairage',
    desc: 'Signaler les lampadaires en panne pour un quartier plus sûr et une meilleure visibilité nocturne.',
    icon: Lightbulb,
    date: '08 Mai 2026',
    category: 'Sécurité',
    content: 'Des rues bien éclairées réduisent prouvé le crime et améliorent la sécurité routière pour tous.'
  },
  {
    id: 3,
    title: 'L\'eau est précieuse : Repérer les fuites',
    desc: 'Identifier et signaler les fuites d\'eau pour préserver nos ressources et prévenir les dommages.',
    icon: Droplets,
    date: '05 Mai 2026',
    category: 'Ressources',
    content: 'Dans notre région, chaque goutte compte. Signaler les fuites aide à préserver notre ressource la plus vitale.'
  }
];

const Articles = () => (
  <div className="section">
    <div className="container">
      <div className="section-header-center">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          <BookOpen size={16} /> Centre de Connaissances
        </div>
        <h1 className="section-title">Articles Communautaires</h1>
        <p className="text-muted" style={{ maxWidth: 600, margin: '0 auto' }}>
          Ressources éducatives et guides sur la façon dont nous pouvons tous contribuer à une ville meilleure, plus propre et plus sûre ensemble.
        </p>
      </div>

      <div className="grid grid-3">
        {ARTICLES.map(article => (
          <div key={article.id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: '2.5rem' }}>
            <div style={{ background: 'var(--bg-primary)', width: '48px', height: '48px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <article.icon size={24} color="var(--accent)" />
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{article.category}</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{article.title}</h3>
            <p className="text-muted text-sm" style={{ marginBottom: '2rem', lineHeight: 1.6 }}>{article.desc}</p>
            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="text-sm text-muted">{article.date}</span>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-main)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                Lire Plus <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Articles;
