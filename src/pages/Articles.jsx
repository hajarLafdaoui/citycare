import React from 'react';
import { BookOpen, ArrowRight, Trash2, Lightbulb, Droplets } from 'lucide-react';

const ARTICLES = [
  {
    id: 1,
    title: 'Keep Our Streets Clean',
    desc: 'Why littering hurts the community and how to dispose of waste properly in our city.',
    icon: Trash2,
    date: 'May 10, 2026',
    category: 'Environment',
    content: 'Keeping our streets clean is more than just about aesthetics; it is about health, safety, and community pride. Litter can clog drains, attract pests, and pollute our local waterways. Small actions like carrying your trash until you find a bin make a huge difference.'
  },
  {
    id: 2,
    title: 'Safety First: Lighting Matters',
    desc: 'Reporting broken streetlights for a safer neighborhood and better visibility at night.',
    icon: Lightbulb,
    date: 'May 08, 2026',
    category: 'Safety',
    content: 'Well-lit streets are proven to reduce crime and improve road safety for both pedestrians and drivers. If you spot a flickering or broken lamp, reporting it through CityCare helps authorities fix it faster, keeping our nights safer for everyone.'
  },
  {
    id: 3,
    title: 'Water is Life: Spotting Leaks',
    desc: 'Identifying and reporting water leaks to save our precious resources and prevent damage.',
    icon: Droplets,
    date: 'May 05, 2026',
    category: 'Resources',
    content: 'In our region, every drop counts. Underground leaks can cause significant damage to roads and buildings if left unaddressed. By reporting damp spots or unusual water flows, you help conserve our most vital resource.'
  }
];

const Articles = () => (
  <div className="section">
    <div className="container">
      <div className="section-header-center">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          <BookOpen size={16} /> Knowledge Hub
        </div>
        <h1 className="section-title">Community Articles</h1>
        <p className="text-muted" style={{ maxWidth: 600, margin: '0 auto' }}>
          Educational resources and guides on how we can all contribute to a better, cleaner, and safer city together.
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
                Read More <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Articles;
