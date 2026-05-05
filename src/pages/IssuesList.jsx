import React, { useState, useMemo } from 'react'
import { Filter, Search, CheckSquare, RefreshCw } from 'lucide-react'
import { ISSUES, CATEGORIES, CITY_LIST } from '../data/mockData'
import { StatusBadge, CategoryBadge } from '../components/StatusBadge'
import IssueDetailDrawer from '../components/IssueDetailDrawer'

export default function IssuesList() {
  const [issues, setIssues] = useState(ISSUES)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [selected, setSelected] = useState([])

  // Filters
  const [filterCat, setFilterCat] = useState('')
  const [filterCity, setFilterCity] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterSearch, setFilterSearch] = useState('')

  const filtered = useMemo(() => {
    return issues.filter(i =>
      (!filterCat || i.category === filterCat) &&
      (!filterCity || i.city === filterCity) &&
      (!filterStatus || i.status === filterStatus) &&
      (!filterSearch || i.title.toLowerCase().includes(filterSearch.toLowerCase()) || i.city.toLowerCase().includes(filterSearch.toLowerCase()))
    )
  }, [issues, filterCat, filterCity, filterStatus, filterSearch])

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map(i => i.id))

  const bulkChangeStatus = (newStatus) => {
    setIssues(prev => prev.map(i => selected.includes(i.id) ? { ...i, status: newStatus } : i))
    setSelected([])
  }

  const handleStatusChange = (id, newStatus) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i))
    if (selectedIssue?.id === id) setSelectedIssue(prev => ({ ...prev, status: newStatus }))
  }

  return (
    <div className="p-6 space-y-5">
      {/* Filters bar */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[180px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99AD7A]" />
            <input
              className="pl-9 filter-select w-full"
              placeholder="Rechercher..."
              value={filterSearch}
              onChange={e => setFilterSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
            <option value="">Toutes catégories</option>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="filter-select" value={filterCity} onChange={e => setFilterCity(e.target.value)}>
            <option value="">Toutes villes</option>
            {CITY_LIST.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Tous statuts</option>
            <option value="pending">En attente</option>
            <option value="in-progress">En cours</option>
            <option value="resolved">Résolu</option>
          </select>
          <button
            onClick={() => { setFilterCat(''); setFilterCity(''); setFilterStatus(''); setFilterSearch('') }}
            className="btn-secondary text-sm py-1.5"
          >
            <RefreshCw size={14} /> Réinitialiser
          </button>
        </div>

        {/* Bulk actions */}
        {selected.length > 0 && (
          <div className="mt-3 flex items-center gap-3 pt-3 border-t border-[#DCCCAC]">
            <span className="text-sm font-medium text-[#546B41]">{selected.length} sélectionné(s)</span>
            <button onClick={() => bulkChangeStatus('in-progress')} className="px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 text-xs font-semibold hover:bg-blue-200 transition-colors">→ En cours</button>
            <button onClick={() => bulkChangeStatus('resolved')} className="px-3 py-1.5 rounded-lg bg-green-100 text-green-700 text-xs font-semibold hover:bg-green-200 transition-colors">→ Résolu</button>
            <button onClick={() => bulkChangeStatus('pending')} className="px-3 py-1.5 rounded-lg bg-orange-100 text-orange-700 text-xs font-semibold hover:bg-orange-200 transition-colors">→ En attente</button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#DCCCAC]">
          <span className="text-sm font-semibold text-[#546B41]">{filtered.length} issue(s)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#546B41] text-white text-left">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll} className="accent-[#99AD7A]" />
                </th>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Photo</th>
                <th className="px-4 py-3">Titre</th>
                <th className="px-4 py-3">Catégorie</th>
                <th className="px-4 py-3">Ville</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((issue, i) => (
                <tr
                  key={issue.id}
                  className={`border-b border-[#DCCCAC]/40 hover:bg-[#99AD7A]/10 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-[#FFF8EC]' : 'bg-[#DCCCAC]/15'}`}
                  onClick={() => setSelectedIssue(issue)}
                >
                  <td className="px-4 py-2.5" onClick={e => { e.stopPropagation(); toggleSelect(issue.id) }}>
                    <input type="checkbox" checked={selected.includes(issue.id)}
                      onChange={() => toggleSelect(issue.id)} className="accent-[#99AD7A]" />
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{issue.id}</td>
                  <td className="px-4 py-2.5">
                    <img src={issue.photo} alt="" className="w-10 h-10 rounded-lg object-cover bg-[#DCCCAC]"
                      onError={e => { e.target.style.opacity=0 }} />
                  </td>
                  <td className="px-4 py-2.5 font-medium text-[#546B41] max-w-[200px]">
                    <div className="truncate">{issue.title}</div>
                  </td>
                  <td className="px-4 py-2.5"><CategoryBadge category={issue.category} /></td>
                  <td className="px-4 py-2.5 text-gray-600">{issue.city}</td>
                  <td className="px-4 py-2.5"><StatusBadge status={issue.status} /></td>
                  <td className="px-4 py-2.5 text-gray-500 text-xs">{issue.date}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={e => { e.stopPropagation(); setSelectedIssue(issue) }}
                      className="text-xs text-[#546B41] font-semibold hover:underline"
                    >Voir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-gray-400">
              <Filter size={32} className="mx-auto mb-3 opacity-30" />
              <div>Aucune issue correspondante</div>
            </div>
          )}
        </div>
      </div>

      {/* Issue detail drawer */}
      {selectedIssue && (
        <IssueDetailDrawer
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  )
}
