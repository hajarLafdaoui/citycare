import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts'
import { Download } from 'lucide-react'
import { ISSUES, CATEGORIES, CITY_LIST } from '../data/mockData'

// Build category data
const categoryData = CATEGORIES.map(cat => ({
  name: cat,
  total: ISSUES.filter(i => i.category === cat).length,
  pending: ISSUES.filter(i => i.category === cat && i.status === 'pending').length,
  resolved: ISSUES.filter(i => i.category === cat && i.status === 'resolved').length,
}))

// Issues over last 30 days
function buildTimelineData() {
  const data = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    const ds = d.toISOString().split('T')[0]
    const count = ISSUES.filter(iss => iss.date === ds).length
    data.push({ date: d.toLocaleDateString('fr-FR', { month:'short', day:'numeric' }), issues: count })
  }
  return data
}
const timelineData = buildTimelineData()

// City resolution avg (mock)
const cityResData = ['Casablanca','Rabat','Marrakech','Fès','Tanger','Agadir','Meknès'].map(city => ({
  city,
  avgDays: +(1.5 + Math.random() * 4).toFixed(1),
  open: ISSUES.filter(i => i.city === city && i.status === 'pending').length,
}))

// Critical cities
const criticalCities = [...cityResData].sort((a, b) => b.open - a.open).slice(0, 3)

export default function Analytics() {
  return (
    <div className="p-6 space-y-6">
      {/* Export */}
      <div className="flex justify-end">
        <button className="btn-primary">
          <Download size={16} /> Exporter CSV
        </button>
      </div>

      {/* Critical cities */}
      <div className="card p-5">
        <h2 className="font-playfair text-lg font-semibold text-[#546B41] mb-4">🔥 Villes Critiques — Top 3 Issues Ouvertes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {criticalCities.map((city, i) => (
            <div key={city.city} className={`rounded-card p-4 border-2 ${i === 0 ? 'border-red-300 bg-red-50' : i === 1 ? 'border-orange-200 bg-orange-50' : 'border-yellow-200 bg-yellow-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-2xl font-bold ${i === 0 ? 'text-red-600' : i === 1 ? 'text-orange-600' : 'text-yellow-600'}`}>#{i+1}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${i === 0 ? 'bg-red-100 text-red-700' : i === 1 ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {city.open} issues ouvertes
                </span>
              </div>
              <div className="font-playfair font-semibold text-gray-700 text-lg">{city.city}</div>
              <div className="text-xs text-gray-400 mt-1">Résolution moy. {city.avgDays}j</div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Bar chart - categories */}
        <div className="card p-5">
          <h3 className="font-playfair text-base font-semibold text-[#546B41] mb-4">Issues par catégorie</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categoryData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCCCAC" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#546B41' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ fontFamily: 'Outfit', borderRadius: '10px', border: '1px solid #DCCCAC', background: '#FFF8EC' }} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'Outfit' }} />
              <Bar dataKey="total" fill="#546B41" name="Total" radius={[4,4,0,0]} />
              <Bar dataKey="pending" fill="#f97316" name="En attente" radius={[4,4,0,0]} />
              <Bar dataKey="resolved" fill="#22c55e" name="Résolu" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line chart - timeline */}
        <div className="card p-5">
          <h3 className="font-playfair text-base font-semibold text-[#546B41] mb-4">Signalements — 30 derniers jours</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCCCAC" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} interval={4} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontFamily: 'Outfit', borderRadius: '10px', border: '1px solid #DCCCAC', background: '#FFF8EC' }} />
              <Line type="monotone" dataKey="issues" stroke="#546B41" strokeWidth={2.5} dot={{ r: 3, fill: '#546B41' }} name="Issues" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resolution time per city */}
      <div className="card p-5">
        <h3 className="font-playfair text-base font-semibold text-[#546B41] mb-4">Temps moyen de résolution par ville (jours)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={cityResData} layout="vertical" barSize={18}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCCCAC" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} domain={[0, 6]} />
            <YAxis type="category" dataKey="city" tick={{ fontSize: 12, fill: '#546B41' }} width={90} />
            <Tooltip contentStyle={{ fontFamily: 'Outfit', borderRadius: '10px', border: '1px solid #DCCCAC', background: '#FFF8EC' }} formatter={v => [`${v} jours`]} />
            <Bar dataKey="avgDays" fill="#99AD7A" name="Jours moyen" radius={[0,4,4,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total signalements', val: ISSUES.length, color: 'text-[#546B41]' },
          { label: 'Taux résolution', val: Math.round(ISSUES.filter(i=>i.status==='resolved').length / ISSUES.length * 100) + '%', color: 'text-green-600' },
          { label: 'Villes couvertes', val: new Set(ISSUES.map(i=>i.city)).size, color: 'text-blue-600' },
          { label: 'Moy. résolution', val: '2.4j', color: 'text-orange-600' },
        ].map(kpi => (
          <div key={kpi.label} className="kpi-card text-center">
            <div className={`font-playfair text-3xl font-bold ${kpi.color} mb-1`}>{kpi.val}</div>
            <div className="text-xs text-gray-500">{kpi.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
