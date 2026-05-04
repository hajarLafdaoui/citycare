import React from 'react';
import { Target, Users, BarChart2, CheckCircle, Camera, MapPin } from 'lucide-react';

const TEAM = [
  { initials:'JD', name:'Jane Doe',    role:'Responsable de Projet & Fondatrice' },
  { initials:'MR', name:'Mark Rivera', role:'Analyste de Données Urbaines' },
  { initials:'AL', name:'Amy Lin',     role:'Responsable UX & Communauté' },
  { initials:'TS', name:'Tom Sauer',   role:'Expert en Infrastructure Urbaine' },
];

const About = () => (
  <div>
    {/* ── Hero ── */}
    <section className="section" style={{ background: 'var(--bg-secondary)', padding: '6rem 0' }}>
      <div className="container text-center" style={{ maxWidth: 700 }}>
        <h1 className="section-title" style={{ fontSize: '3rem' }}>À Propos de CityCare</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: 1.7 }}>
          Donner aux citoyens les moyens de construire des communautés plus propres, plus sûres et plus dynamiques
          grâce à une communication directe avec les autorités de la ville.
        </p>
      </div>
    </section>

    {/* ── Core Values ── */}
    <section className="section container">
      <div className="section-header-center">
        <h2 className="section-title">Nos Valeurs Fondamentales</h2>
        <p className="text-muted">Ce qui motive tout ce que nous faisons chez CityCare.</p>
      </div>
      <div className="grid grid-3">
        {[
          { Icon:Target,   title:'Notre Mission',   desc:'Combler le fossé entre les citoyens et le gouvernement local en rendant le signalement civique simple, transparent et efficace.' },
          { Icon:Users,    title:'La Communauté d\'Abord', desc:'Ceux qui vivent dans une ville la connaissent le mieux. CityCare donne à chaque résident une voix pour améliorer son quartier.' },
          { Icon:BarChart2,title:'Axé sur les Données', desc:'En cartographiant et en catégorisant les signalements, nous aidons les autorités à prioriser la maintenance.' },
        ].map(({ Icon, title, desc }) => (
          <div key={title} className="card" style={{ padding: '2.5rem' }}>
            <div style={{ background: 'var(--bg-primary)', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Icon size={28} color="var(--accent)" />
            </div>
            <h3 style={{ marginBottom:'0.75rem', fontSize: '1.25rem' }}>{title}</h3>
            <p className="text-muted" style={{ lineHeight:1.7, fontSize: '0.95rem' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── How It Works ── */}
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-title">Comment CityCare Fonctionne</h2>
          <p className="text-muted">Trois étapes simples du problème à la résolution.</p>
        </div>
        <div className="grid grid-3">
          {[
            { n:'1', Icon:Camera,      title:'Prendre une Photo', desc:'Repérez un problème ? Prenez une photo rapide pour documenter l\'incident.' },
            { n:'2', Icon:MapPin,      title:'Soumettre un Signalement', desc:'Ouvrez le formulaire, ajoutez le lieu et la catégorie. Fait en moins de 60 secondes.' },
            { n:'3', Icon:CheckCircle, title:'Suivre la Résolution', desc:"Suivez l'avancement en temps réel pendant que les autorités corrigent le problème." },
          ].map(s => (
            <div key={s.n} className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', opacity: 0.2, marginBottom: '0.5rem' }}>{s.n}</div>
              <h3 style={{ marginBottom:'0.75rem', fontSize: '1.15rem' }}>{s.title}</h3>
              <p className="text-muted text-sm" style={{ lineHeight:1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Impact ── */}
    <section className="section" style={{ background: 'var(--text-main)', color: '#fff' }}>
      <div className="container">
        <div className="grid grid-4" style={{ textAlign: 'center' }}>
          {[
            { value:'125+', label:'Signalements Envoyés' },
            { value:'3.2k', label:'Citoyens Actifs' },
            { value:'94%',  label:'Taux de Résolution' },
            { value:'12',   label:'Villes Couvertes' },
          ].map(s => (
            <div key={s.label}>
              <span style={{ display:'block', fontSize:'3rem', fontWeight:800, color:'var(--accent)', marginBottom: '0.5rem' }}>{s.value}</span>
              <span style={{ fontSize:'0.9rem', color:'rgba(255,248,236,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Team ── */}
    <section className="section container">
      <div className="section-header-center">
        <h2 className="section-title">Rencontrez l'Équipe</h2>
        <p className="text-muted">Des technologues civiques passionnés par les données ouvertes et les villes intelligentes.</p>
      </div>
      <div className="grid grid-2" style={{ maxWidth: 800, margin: '0 auto' }}>
        {TEAM.map(m => (
          <div key={m.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}>
            <div style={{ width: '64px', height: '64px', background: 'var(--accent)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.2rem', flexShrink: 0 }}>
              {m.initials}
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{m.name}</h4>
              <p className="text-muted text-sm">{m.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default About;
