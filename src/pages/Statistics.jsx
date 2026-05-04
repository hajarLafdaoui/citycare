import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend
} from 'recharts';
import { TrendingUp, AlertTriangle, MapPin } from 'lucide-react';

/* Custom tooltip style */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'var(--text-main)', color:'#fff', padding:'0.6rem 1rem', borderRadius:8, fontSize:'0.85rem' }}>
      <p style={{ fontWeight:700, marginBottom:2 }}>{label}</p>
      <p>{payload[0].value} {payload[0].name}</p>
    </div>
  );
};

const STATUS_COLORS = { pending:'#f59e0b', 'in progress':'#f97316', resolved:'#22c55e' };
const BAR_COLORS   = ['#99AD7A','#546B41','#DCCCAC','#7a9060','#3d5030'];

const CRITICAL_ZONES = [
  { street:'Downtown Square',  count:15, trend:'up' },
  { street:'North Avenue',     count:8,  trend:'stable' },
  { street:'Westside Park',    count:6,  trend:'down' },
];

const Statistics = ({ reports }) => {
  /* Category bar chart data */
  const categoryData = Object.values(
    reports.reduce((acc, r) => {
      acc[r.category] = acc[r.category] || { name: r.category, reports: 0 };
      acc[r.category].reports += 1;
      return acc;
    }, {})
  );

  /* Status pie chart data */
  const statusData = Object.values(
    reports.reduce((acc, r) => {
      acc[r.status] = acc[r.status] || { name: r.status, value: 0 };
      acc[r.status].value += 1;
      return acc;
    }, {})
  );

  /* Last 7 days line chart — mock */
  const lineData = [
    { day:'Mon', reports:2 },
    { day:'Tue', reports:5 },
    { day:'Wed', reports:3 },
    { day:'Thu', reports:8 },
    { day:'Fri', reports:4 },
    { day:'Sat', reports:7 },
    { day:'Sun', reports: reports.length },
  ];

  const total    = reports.length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const rate     = total ? Math.round((resolved / total) * 100) : 0;

  return (
    <div>
      {/* Hero strip */}
      <section style={{ background:'var(--text-main)', padding:'3.5rem 0 3rem' }}>
        <div className="container text-center">
          <TrendingUp size={40} color="#99AD7A" style={{ margin:'0 auto 1rem' }} />
          <h1 style={{ color:'#fff', marginBottom:'0.5rem' }}>City Statistics</h1>
          <p style={{ color:'rgba(255,248,236,0.75)', maxWidth:480, margin:'0 auto' }}>
            Live overview of reported issues, resolution rates, and city hotspots.
          </p>
        </div>
      </section>

      <div className="section container">
        {/* Summary KPI row */}
        <div className="grid grid-4 mb-8" style={{ gap:'1rem' }}>
          {[
            { label:'Total Reports',    value: total + 120,  sub:'all time' },
            { label:'Resolved',         value: resolved + 47, sub:`${rate}% rate` },
            { label:'Avg. Resolution',  value:'4.2d',        sub:'days to fix' },
            { label:'Active Citizens',  value:'3.2k',        sub:'contributors' },
          ].map(k => (
            <div key={k.label} className="stat-card">
              <span className="stat-card-number">{k.value}</span>
              <span className="stat-card-label">{k.label}</span>
              <span style={{ fontSize:'0.75rem', color:'rgba(153,173,122,0.7)', marginTop:'0.2rem', display:'block' }}>{k.sub}</span>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-2 mb-6">
          {/* Bar chart */}
          <div className="card">
            <h3 className="mb-4">Reports by Category</h3>
            <div style={{ height:280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top:5, right:5, left:-20, bottom:0 }}>
                  <XAxis dataKey="name" tick={{ fontSize:12, fill:'var(--text-main)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="reports" radius={[6,6,0,0]}>
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart */}
          <div className="card">
            <h3 className="mb-4">Status Distribution</h3>
            <div style={{ height:280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%" cy="48%"
                    innerRadius={68} outerRadius={105}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}
                    labelLine={{ stroke:'var(--text-muted)' }}
                  >
                    {statusData.map((entry, i) => (
                      <Cell key={i} fill={STATUS_COLORS[entry.name] || '#ccc'} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-2">
          {/* Line chart */}
          <div className="card">
            <h3 className="mb-4">Reports — Last 7 Days</h3>
            <div style={{ height:260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top:5, right:10, left:-20, bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(84,107,65,0.1)" />
                  <XAxis dataKey="day" tick={{ fontSize:12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone" dataKey="reports"
                    stroke="var(--accent)" strokeWidth={3}
                    dot={{ fill:'var(--text-main)', r:5 }}
                    activeDot={{ r:7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Critical zones */}
          <div className="card" style={{ background:'var(--text-main)', color:'#fff' }}>
            <h3 className="flex items-center gap-2 mb-2" style={{ color:'#fff' }}>
              <AlertTriangle size={20} color="#f59e0b" /> Critical Zones
            </h3>
            <p style={{ color:'rgba(255,248,236,0.65)', fontSize:'0.88rem', marginBottom:'1.5rem' }}>
              Streets with highest concentration of active issues.
            </p>

            {CRITICAL_ZONES.map((z, i) => (
              <div key={z.street} style={{ marginBottom:'1.25rem' }}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span style={{ fontWeight:800, color:'var(--accent)', fontFamily:"'Plus Jakarta Sans',sans-serif", minWidth:'1.5rem' }}>#{i+1}</span>
                    <div className="flex items-center gap-1" style={{ fontSize:'0.9rem', color:'rgba(255,248,236,0.9)' }}>
                      <MapPin size={14} color="var(--accent)" /> {z.street}
                    </div>
                  </div>
                  <span style={{ fontWeight:700, color:'var(--accent)' }}>{z.count}</span>
                </div>
                <div style={{ height:6, background:'rgba(255,255,255,0.1)', borderRadius:99 }}>
                  <div style={{ height:'100%', width:`${(z.count / 15) * 100}%`, background:'var(--accent)', borderRadius:99 }} />
                </div>
              </div>
            ))}

            <p style={{ fontSize:'0.78rem', color:'rgba(255,248,236,0.4)', marginTop:'1.5rem' }}>
              Maintenance crews are prioritized based on these hotspots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
