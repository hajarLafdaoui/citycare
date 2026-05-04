import React from 'react';
import { Target, Users, BarChart2, CheckCircle, Camera, MapPin } from 'lucide-react';

const TEAM = [
  { initials:'JD', name:'Jane Doe',    role:'Project Lead & Founder' },
  { initials:'MR', name:'Mark Rivera', role:'Urban Data Analyst' },
  { initials:'AL', name:'Amy Lin',     role:'UX & Community Manager' },
  { initials:'TS', name:'Tom Sauer',   role:'City Infrastructure Expert' },
];

const About = () => (
  <div>
    {/* ── Hero ── */}
    <section className="section" style={{ background: 'var(--bg-secondary)', padding: '6rem 0' }}>
      <div className="container text-center" style={{ maxWidth: 700 }}>
        <h1 className="section-title" style={{ fontSize: '3rem' }}>About CityCare</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: 1.7 }}>
          Empowering citizens to build cleaner, safer, and more vibrant communities
          through direct communication with city authorities.
        </p>
      </div>
    </section>

    {/* ── Core Values ── */}
    <section className="section container">
      <div className="section-header-center">
        <h2 className="section-title">Our Core Values</h2>
        <p className="text-muted">What drives everything we do at CityCare.</p>
      </div>
      <div className="grid grid-3">
        {[
          { Icon:Target,   title:'Our Mission',     desc:'To bridge the gap between citizens and local government by making civic reporting simple, transparent, and effective.' },
          { Icon:Users,    title:'Community First', desc:'Those who live in a city know it best. CityCare gives every resident a voice to improve their own neighbourhood.' },
          { Icon:BarChart2,title:'Data-Driven',     desc:'By mapping and categorising reports, we help authorities prioritise maintenance and allocate resources efficiently.' },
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
          <h2 className="section-title">How CityCare Works</h2>
          <p className="text-muted">Three simple steps from problem to resolution.</p>
        </div>
        <div className="grid grid-3">
          {[
            { n:'1', Icon:Camera,      title:'Take a Photo',    desc:'Spot a pothole, broken lamp, or overflowing bin? Snap a quick photo to document the issue.' },
            { n:'2', Icon:MapPin,      title:'Submit a Report', desc:'Open the report form, add location, category, and description. Done in under 60 seconds.' },
            { n:'3', Icon:CheckCircle, title:'Track Resolution', desc:"Watch your report's progress in real time as the authorities verify and fix the issue." },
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
            { value:'125+', label:'Reports Submitted' },
            { value:'3.2k', label:'Active Citizens' },
            { value:'94%',  label:'Resolution Rate' },
            { value:'12',   label:'Cities Covered' },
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
        <h2 className="section-title">Meet the Team</h2>
        <p className="text-muted">Civic technologists passionate about open data and smarter cities.</p>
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
