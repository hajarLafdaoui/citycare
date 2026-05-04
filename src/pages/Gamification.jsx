import React from 'react';
import { Award, Star, Zap, TrendingUp, Trophy } from 'lucide-react';
import { leaderboardData } from '../data/mockData';

const BADGES = [
  { icon:'🗑️', name:'Trash Hero',   desc:'Report 5 waste-related issues.',       color:'#f97316', earned: true },
  { icon:'💡', name:'Night Watch',   desc:'Report 3 broken street lights.',        color:'#f59e0b', earned: false },
  { icon:'🏆', name:'City Savior',   desc:'Have 10 of your reports resolved.',     color:'#22c55e', earned: false },
  { icon:'🚀', name:'First Report',  desc:'Submit your very first report.',         color:'#99AD7A', earned: true },
  { icon:'💧', name:'Water Guardian',desc:'Report 3 water-related issues.',         color:'#3b82f6', earned: false },
  { icon:'⭐', name:'Top Citizen',   desc:'Reach 200 points on the leaderboard.',  color:'#a855f7', earned: false },
];

const MEDAL = ['🥇','🥈','🥉'];

const Gamification = () => {
  const sorted = [...leaderboardData].sort((a,b) => b.points - a.points);
  const youIdx = sorted.findIndex(u => u.name === 'You');
  const you = sorted[youIdx];

  return (
    <div>
      {/* Hero banner */}
      <section style={{ background:'var(--text-main)', padding:'4rem 0 3rem', textAlign:'center' }}>
        <div className="container">
          <Trophy size={48} color="#99AD7A" style={{ margin:'0 auto 1rem' }} />
          <h1 style={{ color:'#fff', marginBottom:'0.5rem' }}>Citizen Participation</h1>
          <p style={{ color:'rgba(255,248,236,0.8)', maxWidth:520, margin:'0 auto 2rem' }}>
            Every report earns points. Climb the leaderboard and unlock badges while improving your city!
          </p>
          <div style={{ display:'flex', gap:'2rem', justifyContent:'center', flexWrap:'wrap' }}>
            {[['10 pts','Per report submitted'],['5 pts','Bonus when resolved'],['Badges','Unlock achievements']].map(([val, label]) => (
              <div key={label} style={{ textAlign:'center' }}>
                <span style={{ display:'block', fontSize:'1.6rem', fontWeight:800, color:'var(--accent)', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{val}</span>
                <span style={{ fontSize:'0.82rem', color:'rgba(255,248,236,0.7)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section container">
        <div className="grid grid-2 mb-8">
          {/* YOUR STATS */}
          <div className="card" style={{ background:'var(--text-main)', color:'#fff' }}>
            <h2 style={{ color:'#fff', marginBottom:'1.5rem' }}>Your Stats</h2>

            <div style={{ display:'flex', alignItems:'flex-end', gap:'0.5rem', marginBottom:'0.5rem' }}>
              <span style={{ fontSize:'3.5rem', fontWeight:800, fontFamily:"'Plus Jakarta Sans',sans-serif", color:'var(--accent)', lineHeight:1 }}>
                {you?.points ?? 120}
              </span>
              <span style={{ color:'rgba(255,248,236,0.7)', marginBottom:'0.5rem' }}>points</span>
            </div>
            <p style={{ color:'rgba(255,248,236,0.7)', marginBottom:'1.5rem' }}>Rank #{youIdx + 1} of {sorted.length}</p>

            {/* Progress bar to next rank */}
            <div style={{ marginBottom:'1.5rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.82rem', color:'rgba(255,248,236,0.65)', marginBottom:'0.4rem' }}>
                <span>Progress to rank #{youIdx}</span>
                <span>{you?.points ?? 120} / {sorted[youIdx - 1]?.points ?? 200} pts</span>
              </div>
              <div style={{ height:8, background:'rgba(255,255,255,0.15)', borderRadius:99 }}>
                <div style={{ height:'100%', width: `${Math.min(100, ((you?.points ?? 120) / (sorted[youIdx-1]?.points ?? 200)) * 100)}%`, background:'var(--accent)', borderRadius:99, transition:'width 0.8s ease' }} />
              </div>
            </div>

            <h4 style={{ color:'rgba(255,248,236,0.65)', fontSize:'0.8rem', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'0.75rem' }}>Your Badges</h4>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
              {BADGES.filter(b => b.earned).map(b => (
                <span key={b.name} className="badge-chip earned">{b.icon} {b.name}</span>
              ))}
            </div>
          </div>

          {/* LEADERBOARD */}
          <div className="card">
            <h2 className="flex items-center gap-2 mb-4">
              <Star size={22} color="#f59e0b" /> Leaderboard
            </h2>
            <div>
              {sorted.map((user, i) => (
                <div key={user.id} className={`leaderboard-row ${user.name === 'You' ? 'you' : ''}`}>
                  <div className="flex items-center gap-3">
                    {i < 3
                      ? <span className="rank-medal">{MEDAL[i]}</span>
                      : <span className="rank-number">#{i+1}</span>
                    }
                    <span style={{ fontWeight: user.name === 'You' ? 700 : 500 }}>{user.name}</span>
                    {user.badges.length > 0 && (
                      <span title={user.badges.join(', ')} style={{ fontSize:'0.8rem' }}>
                        {user.badges.map(b => BADGES.find(bd=>bd.name===b)?.icon || '🏅').join('')}
                      </span>
                    )}
                  </div>
                  <span style={{ fontWeight:700, color:'var(--text-main)', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                    {user.points} <span style={{ fontWeight:400, fontSize:'0.82rem', color:'var(--text-muted)' }}>pts</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ALL BADGES */}
        <h2 className="section-title mb-2">Achievement Badges</h2>
        <p className="text-muted mb-6">Earn badges by reporting and resolving city issues.</p>
        <div className="grid grid-3">
          {BADGES.map(b => (
            <div key={b.name} className="card" style={{ textAlign:'center', opacity: b.earned ? 1 : 0.55, position:'relative' }}>
              {b.earned && (
                <span style={{ position:'absolute', top:'0.75rem', right:'0.75rem', background:'rgba(34,197,94,0.15)', color:'#166534', padding:'0.2rem 0.6rem', borderRadius:99, fontSize:'0.72rem', fontWeight:700 }}>
                  ✓ Earned
                </span>
              )}
              <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem' }}>{b.icon}</div>
              <h3 style={{ marginBottom:'0.25rem', fontSize:'1rem' }}>{b.name}</h3>
              <p className="text-sm text-muted">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gamification;
