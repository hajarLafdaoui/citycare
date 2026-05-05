# 🌿 CityCare — Tableau de Bord Autorités Municipales

Plateforme de gestion des signalements citoyens pour les autorités municipales du Maroc.

## 🚀 Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev

# 3. Build pour production
npm run build
```

Ouvre http://localhost:5173 dans ton navigateur.

## 📁 Structure du projet

```
src/
├── components/
│   ├── Sidebar.jsx          — Navigation latérale
│   ├── Header.jsx           — Barre supérieure
│   ├── StatusBadge.jsx      — Badges statut/catégorie
│   └── IssueDetailDrawer.jsx — Panel détail issue
├── pages/
│   ├── Dashboard.jsx        — Vue d'ensemble + KPIs
│   ├── MapView.jsx          — Carte Maroc (Leaflet)
│   ├── IssuesList.jsx       — Table issues + filtres
│   ├── Articles.jsx         — Annonces & articles
│   ├── Analytics.jsx        — Graphiques Recharts
│   ├── Notifications.jsx    — Alertes & paramètres
│   └── Profile.jsx          — Profil + Agents + Feedback
├── data/
│   └── mockData.js          — 30+ issues, agents, articles
└── index.css                — Tailwind + styles custom
```

## 🎨 Palette de couleurs

| Nom       | Hex       | Usage                        |
|-----------|-----------|------------------------------|
| Deep Green | #546B41  | Sidebar, éléments principaux |
| Sage Green | #99AD7A  | États interactifs, badges    |
| Sand/Beige | #DCCCAC  | Cartes, séparateurs          |
| Cream      | #FFF8EC  | Fond principal               |

## 🛠 Stack technique

- **React 18** + **Vite**
- **Tailwind CSS** — styles utilitaires
- **React Router DOM v6** — navigation
- **Recharts** — graphiques analytiques
- **React-Leaflet + Leaflet** — carte interactive Maroc
- **Lucide React** — icônes

## 📦 Technologies incluses

- Polices Google: Outfit (body) + Playfair Display (titres)
- 30+ issues mock distribuées dans 15 villes marocaines
- Carte centrée sur le Maroc avec pins colorés par statut
- Table filtrable avec actions groupées
- Graphiques barres + courbes de tendance
