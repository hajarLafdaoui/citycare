import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, BookOpen, Trash2, Lightbulb, Droplets } from 'lucide-react';

const catIcon = { Trash:'🗑️', Roads:'🛣️', Lighting:'💡', Water:'💧', Other:'📍' };

const statusClass = s => {
  if (s === 'resolved')    return 'status-resolved';
  if (s === 'in progress') return 'status-inprogress';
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
            <h1>Building a Better <span className="logo-care">CityCare</span> Together.</h1>
            <p>Empowering citizens in Morocco to report, track, and improve urban living conditions with ease and transparency.</p>
            <div className="hero-buttons">
              <button className="btn btn-lg" id="hero-report-btn" onClick={onOpenReport}>
                Report an Issue
              </button>
              <Link to="/map" className="btn btn-ghost btn-lg">
                Explore the Map <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="hero-stat-number">126</span>
                <span className="hero-stat-label">Reports</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">49</span>
                <span className="hero-stat-label">Resolved</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">3.2k</span>
                <span className="hero-stat-label">Citizens</span>
              </div>
              <div className="stat-item">
                <span className="hero-stat-number">94%</span>
                <span className="hero-stat-label">Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Recent Reports ── */}
      <section className="section container" style={{ paddingTop: '2.5rem' }}>
        <div className="section-header-center">
          <h2 className="section-title">Community Reports</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
            Latest issues reported by residents across the city.
          </p>
          <Link to="/track" className="btn btn-secondary" style={{ padding: '0.4rem 1.25rem', fontSize: '0.85rem' }}>
            View All Reports
          </Link>
        </div>
        <div className="grid grid-3">
          {recent.map(r => <ReportCard key={r.id} report={r} />)}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section" style={{ background:'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h2 className="section-title">How CityCare Works</h2>
          <p className="text-muted mb-12" style={{ maxWidth: '500px', margin: '0 auto 4rem', fontSize: '1.1rem' }}>Three simple steps from problem to resolution.</p>
          <div className="grid grid-3">
            {[
              { icon:'📸', title:'Take a Photo', desc:'Spot a pothole, broken lamp, or overflowing bin? Snap a quick photo to document the issue.' },
              { icon:'📍', title:'Submit a Report',   desc:'Open the report form, add location, category, and description. Done in under 60 seconds.' },
              { icon:'✅', title:'Track Resolution', desc:'Watch your report\'s progress in real time as the authorities verify and fix the issue.' },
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

      {/* ── Featured Articles ── */}
      <section className="section container">
        <div className="section-header-center">
          <h2 className="section-title">Learn & Improve</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem' }}>Expert advice on keeping our neighborhoods beautiful and safe.</p>
        </div>
        <div className="grid grid-3">
          {[
            { icon: Trash2, title: 'Keep Streets Clean', desc: 'Why littering hurts everyone and how you can help.' },
            { icon: Lightbulb, title: 'Safety & Lighting', desc: 'How well-lit streets prevent crime and accidents.' },
            { icon: Droplets, title: 'Water Conservation', desc: 'Spotting and reporting leaks to save resources.' }
          ].map((art, i) => (
            <div key={i} className="card" style={{ padding: '2rem' }}>
              <art.icon size={28} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{art.title}</h3>
              <p className="text-sm text-muted" style={{ marginBottom: '1.5rem' }}>{art.desc}</p>
              <Link to="/articles" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                Read More <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section" style={{ background: 'var(--text-main)', color: '#fff' }}>
        <div className="container text-center">
          <h2 style={{ color:'#fff', marginBottom:'1.5rem', fontSize:'2.25rem' }}>Ready to make a difference?</h2>
          <p style={{ color:'rgba(255,248,236,0.7)', marginBottom:'2.5rem', maxWidth:540, margin:'0 auto 2.5rem', fontSize: '1.1rem' }}>
            Your contribution helps local authorities prioritize the most urgent issues. Start your first report today.
          </p>
          <button className="btn btn-lg btn-secondary" style={{ borderColor: '#fff', color: '#fff' }} onClick={onOpenReport}>
            Report a Problem Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
