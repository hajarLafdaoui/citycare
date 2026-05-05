import React, { useState } from 'react'
import { Plus, Eye, Edit2, Trash2, X } from 'lucide-react'
import { ARTICLES, CITY_LIST } from '../data/mockData'
import { ArticleCategoryBadge } from '../components/StatusBadge'

export default function Articles() {
  const [articles, setArticles] = useState(ARTICLES)
  const [showForm, setShowForm] = useState(false)
  const [previewArticle, setPreviewArticle] = useState(null)
  const [form, setForm] = useState({
    title: '', body: '', category: 'Info', city: 'All Morocco', date: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = () => {
    if (!form.title) return
    const newArticle = {
      id: articles.length + 1,
      title: form.title,
      body: form.body,
      category: form.category,
      city: form.city,
      date: form.date,
      status: 'draft',
      author: 'Admin CityCare',
    }
    setArticles(prev => [newArticle, ...prev])
    setShowForm(false)
    setForm({ title: '', body: '', category: 'Info', city: 'All Morocco', date: new Date().toISOString().split('T')[0] })
  }

  const togglePublish = (id) => {
    setArticles(prev => prev.map(a => a.id === id ? { ...a, status: a.status === 'published' ? 'draft' : 'published' } : a))
  }

  return (
    <div className="p-6 space-y-5">
      {/* Header actions */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{articles.length} annonce(s) au total</p>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus size={16} /> Nouvelle annonce
        </button>
      </div>

      {/* Articles list */}
      <div className="space-y-3">
        {articles.map(article => (
          <div key={article.id} className="card p-5 hover:shadow-md transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className={`mt-1 px-2 py-0.5 rounded-md text-xs font-bold ${article.category === 'Alert' ? 'bg-red-100 text-red-600' : 'bg-[#99AD7A]/20 text-[#546B41]'}`}>
                {article.category}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-playfair text-lg font-semibold text-[#546B41] mb-1">{article.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{article.body}</p>
                <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-400">
                  <span>📍 {article.city}</span>
                  <span>📅 {article.date}</span>
                  <span>✍ {article.author}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${article.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {article.status === 'published' ? 'Publié' : 'Brouillon'}
                </span>
                <div className="flex gap-1">
                  <button onClick={() => setPreviewArticle(article)} className="p-1.5 rounded-lg hover:bg-[#DCCCAC]/40 text-gray-500 hover:text-[#546B41] transition-colors">
                    <Eye size={15} />
                  </button>
                  <button onClick={() => togglePublish(article.id)} className="p-1.5 rounded-lg hover:bg-[#DCCCAC]/40 text-gray-500 hover:text-[#546B41] transition-colors">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => setArticles(prev => prev.filter(a => a.id !== article.id))} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={15} />
                  </button>
                </div>
                <button
                  onClick={() => togglePublish(article.id)}
                  className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${article.status === 'published' ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-[#546B41] text-white hover:bg-[#3d5030]'}`}
                >
                  {article.status === 'published' ? 'Dépublier' : 'Publier'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New article form modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-[#FFF8EC] rounded-2xl shadow-2xl w-full max-w-xl border border-[#DCCCAC]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCCCAC] bg-[#546B41] rounded-t-2xl">
                <span className="font-playfair font-bold text-white text-lg">Nouvelle Annonce</span>
                <button onClick={() => setShowForm(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg"><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#546B41] mb-1">Titre *</label>
                  <input className="filter-select w-full" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} placeholder="Titre de l'annonce" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-[#546B41] mb-1">Catégorie</label>
                    <select className="filter-select w-full" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                      {['Info', 'Alert', 'Event', 'Maintenance'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#546B41] mb-1">Ville cible</label>
                    <select className="filter-select w-full" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))}>
                      <option value="All Morocco">Tout le Maroc</option>
                      {CITY_LIST.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#546B41] mb-1">Contenu</label>
                  <textarea className="filter-select w-full h-28 resize-none" value={form.body} onChange={e => setForm(f => ({...f, body: e.target.value}))} placeholder="Corps de l'annonce..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#546B41] mb-1">Date de publication</label>
                  <input type="date" className="filter-select w-full" value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button>
                  <button onClick={handleSubmit} className="btn-primary">Enregistrer en brouillon</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Preview modal */}
      {previewArticle && (
        <>
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" onClick={() => setPreviewArticle(null)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-[#FFF8EC] rounded-2xl shadow-2xl w-full max-w-lg border border-[#DCCCAC] p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <ArticleCategoryBadge category={previewArticle.category} />
                  <h2 className="font-playfair text-xl font-bold text-[#546B41] mt-2">{previewArticle.title}</h2>
                  <p className="text-xs text-gray-400 mt-1">{previewArticle.date} · {previewArticle.city}</p>
                </div>
                <button onClick={() => setPreviewArticle(null)} className="text-gray-400 hover:text-[#546B41]"><X size={20} /></button>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{previewArticle.body}</p>
              <div className="mt-4 pt-3 border-t border-[#DCCCAC] text-xs text-gray-400">Aperçu citoyen — Publié par {previewArticle.author}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
