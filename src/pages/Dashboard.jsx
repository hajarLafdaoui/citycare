import React, { useState } from 'react';
import { Shield, Filter } from 'lucide-react';

const CATEGORIES = ['All', 'Trash', 'Roads', 'Lighting', 'Water', 'Other'];
const STATUSES   = ['All', 'pending', 'in progress', 'resolved'];

const statusClass = s => {
  if (s === 'resolved') return 'status-resolved';
  if (s === 'in progress') return 'status-inprogress';
  return 'status-pending';
};

const Dashboard = ({ reports, setReports }) => {
  const [filterCat, setFilterCat]     = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [toast, setToast]             = useState('');

  const filtered = reports.filter(r =>
    (filterCat === 'All' || r.category === filterCat) &&
    (filterStatus === 'All' || r.status === filterStatus)
  );

  const updateStatus = (id, newStatus) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    setToast(`✓ Report #${id} marked as "${newStatus}"`);
    setTimeout(() => setToast(''), 3000);
  };

  /* Summary counters */
  const total     = reports.length;
  const pending   = reports.filter(r => r.status === 'pending').length;
  const progress  = reports.filter(r => r.status === 'in progress').length;
  const resolved  = reports.filter(r => r.status === 'resolved').length;

  return (
    <div className="section" style={{ background:'var(--bg-secondary)', minHeight:'80vh' }}>
      <div className="container">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div style={{ width:48, height:48, background:'var(--text-main)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Shield size={24} color="#99AD7A" />
          </div>
          <div>
            <h1 style={{ marginBottom:0 }}>Authority Dashboard</h1>
            <p className="text-muted text-sm">Manage and update reported city issues</p>
          </div>
        </div>

        {/* Stat pills */}
        <div className="grid grid-4 mb-8" style={{ gap:'1rem' }}>
          {[
            { label:'Total', val:total, color:'var(--text-main)' },
            { label:'Pending', val:pending, color:'#92400e', bg:'#fef3c7' },
            { label:'In Progress', val:progress, color:'#c2410c', bg:'#ffedd5' },
            { label:'Resolved', val:resolved, color:'#166534', bg:'#dcfce7' },
          ].map(s => (
            <div key={s.label} className="card-white" style={{ textAlign:'center', padding:'1.25rem', background: s.bg || '#fff' }}>
              <span style={{ fontSize:'2rem', fontWeight:800, color:s.color, fontFamily:"'Plus Jakarta Sans',sans-serif", display:'block' }}>{s.val}</span>
              <span style={{ fontSize:'0.82rem', color:s.color, fontWeight:600 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card mb-5">
          <div className="flex items-center gap-3 mb-4">
            <Filter size={18} color="var(--accent)" />
            <h3 style={{ margin:0 }}>Filters</h3>
          </div>
          <div className="flex gap-4 flex-wrap">
            <div className="form-group mb-0" style={{ flex:1, minWidth:180 }}>
              <label>Category</label>
              <select className="form-control" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group mb-0" style={{ flex:1, minWidth:180 }}>
              <label>Status</label>
              <select className="form-control" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Category</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td><strong style={{ fontFamily:"'Plus Jakarta Sans',sans-serif" }}>#{r.id}</strong></td>
                  <td>{r.category}</td>
                  <td style={{ maxWidth:160 }}>{r.location}</td>
                  <td className="text-sm text-muted">{r.date}</td>
                  <td>
                    <span className={`status-badge ${statusClass(r.status)}`}>{r.status}</span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      {r.status === 'pending' && (
                        <button
                          className="btn btn-secondary"
                          style={{ padding:'0.3rem 0.7rem', fontSize:'0.8rem' }}
                          onClick={() => updateStatus(r.id, 'in progress')}
                        >
                          In Progress
                        </button>
                      )}
                      {r.status !== 'resolved' && (
                        <button
                          className="btn"
                          style={{ padding:'0.3rem 0.7rem', fontSize:'0.8rem' }}
                          onClick={() => updateStatus(r.id, 'resolved')}
                        >
                          Resolve
                        </button>
                      )}
                      {r.status === 'resolved' && (
                        <span className="text-sm text-muted" style={{ fontStyle:'italic' }}>Done</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center" style={{ padding:'3rem', color:'var(--text-muted)' }}>
                    No reports match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default Dashboard;
