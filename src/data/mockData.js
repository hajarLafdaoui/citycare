// src/data/mockData.js

export const CITIES_COORDS = {
  'Casablanca':  [33.5731, -7.5898],
  'Rabat':       [34.0209, -6.8416],
  'Marrakech':   [31.6295, -7.9811],
  'Fès':         [34.0181, -5.0078],
  'Tanger':      [35.7595, -5.8340],
  'Agadir':      [30.4278, -9.5981],
  'Meknès':      [33.8935, -5.5547],
  'Oujda':       [34.6867, -1.9114],
  'Tétouan':     [35.5785, -5.3684],
  'Safi':        [32.2994, -9.2372],
  'El Jadida':   [33.2316, -8.5007],
  'Beni Mellal': [32.3373, -6.3498],
  'Nador':       [35.1681, -2.9335],
  'Laâyoune':    [27.1418, -13.1875],
  'Dakhla':      [23.7136, -15.9355],
}

export const CATEGORIES = ['Déchets', 'Routes', 'Éclairage', 'Eau', 'Autre']
export const STATUSES = ['pending', 'in-progress', 'resolved']
export const CITY_LIST = Object.keys(CITIES_COORDS)

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

export const ISSUES = [
  { id: 'CC-001', title: 'Décharge sauvage près du marché Derb Sultan', category: 'Déchets', city: 'Casablanca', coords: [33.5700, -7.5950], status: 'pending', date: daysAgo(1), description: 'Accumulation massive de déchets solides près du marché de Derb Sultan. Risque sanitaire élevé pour les riverains.', assignedAgent: 'Youssef Amrani', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  { id: 'CC-002', title: 'Nid de poule dangereux Bd Zerktouni', category: 'Routes', city: 'Casablanca', coords: [33.5850, -7.6100], status: 'in-progress', date: daysAgo(3), description: 'Grand nid de poule sur le boulevard Zerktouni, causant des accidents et dégâts sur véhicules.', assignedAgent: 'Fatima Zahra Benali', photo: 'https://images.unsplash.com/photo-1515162305285-0293e4f1b5ae?w=400' },
  { id: 'CC-003', title: 'Fuite d\'eau principale Ain Diab', category: 'Eau', city: 'Casablanca', coords: [33.5600, -7.6500], status: 'resolved', date: daysAgo(7), description: 'Rupture de canalisation principale causant une perte d\'eau importante et inondation partielle.', assignedAgent: 'Hassan Ouali', photo: 'https://images.unsplash.com/photo-1543413363-5bc8a29c2ef4?w=400' },
  { id: 'CC-004', title: 'Éclairage public défaillant Hay Mohammadi', category: 'Éclairage', city: 'Casablanca', coords: [33.5620, -7.5700], status: 'pending', date: daysAgo(2), description: '12 lampadaires hors service dans le quartier Hay Mohammadi, insécurité nocturne signalée.', assignedAgent: 'Nadia Tazi', photo: 'https://images.unsplash.com/photo-1505832832975-2dcfa54e12e8?w=400' },
  { id: 'RB-001', title: 'Trottoir dégradé Av. Mohammed V', category: 'Routes', city: 'Rabat', coords: [34.0150, -6.8300], status: 'in-progress', date: daysAgo(5), description: 'Dallage du trottoir complètement détérioré, danger pour les piétons et personnes à mobilité réduite.', assignedAgent: 'Omar Berrada', photo: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400' },
  { id: 'RB-002', title: 'Dépôt illégal de déchets industriels', category: 'Déchets', city: 'Rabat', coords: [34.0300, -6.8500], status: 'pending', date: daysAgo(1), description: 'Déchets industriels déposés illégalement en bordure de route, pollution visible.', assignedAgent: 'Sara Mrani', photo: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400' },  
  { id: 'MK-001', title: 'Panne réseau eau potable Guéliz', category: 'Eau', city: 'Marrakech', coords: [31.6370, -7.9990], status: 'resolved', date: daysAgo(10), description: 'Coupure d\'eau potable touchant 3 immeubles dans le quartier Guéliz.', assignedAgent: 'Mehdi Alaoui', photo: 'https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400' },
  { id: 'MK-002', title: 'Lampadaires cassés Place Djemaa el-Fna', category: 'Éclairage', city: 'Marrakech', coords: [31.6258, -7.9891], status: 'in-progress', date: daysAgo(4), description: 'Plusieurs lampadaires cassés autour de la place, créant zones sombres dangereuses.', assignedAgent: 'Amine Idrissi', photo: 'https://images.unsplash.com/photo-1505832832975-2dcfa54e12e8?w=400' },
  { id: 'FS-001', title: 'Égout bouché Médina de Fès', category: 'Eau', city: 'Fès', coords: [34.0600, -4.9800], status: 'pending', date: daysAgo(2), description: 'Égout principal bouché dans la médina causant débordement et mauvaises odeurs.', assignedAgent: 'Khalid Fassi', photo: 'https://images.unsplash.com/photo-1543413363-5bc8a29c2ef4?w=400' },
  { id: 'FS-002', title: 'Route endommagée après pluies Route de Meknès', category: 'Routes', city: 'Fès', coords: [34.0100, -5.0200], status: 'in-progress', date: daysAgo(6), description: 'Chaussée très dégradée après fortes pluies, plusieurs nids de poule dangereux.', assignedAgent: 'Leila Benhaddou', photo: 'https://images.unsplash.com/photo-1515162305285-0293e4f1b5ae?w=400' },
  { id: 'TG-001', title: 'Déchets sur la plage Malabata', category: 'Déchets', city: 'Tanger', coords: [35.7800, -5.7900], status: 'pending', date: daysAgo(1), description: 'Plage de Malabata souillée par déchets plastiques et organiques, impact touristique majeur.', assignedAgent: 'Soukaina Riffi', photo: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=400' },
  { id: 'TG-002', title: 'Fissures structurelles Pont Ibn Battouta', category: 'Autre', city: 'Tanger', coords: [35.7400, -5.8200], status: 'in-progress', date: daysAgo(8), description: 'Fissures inquiétantes détectées sur le pont Ibn Battouta, expertise technique demandée.', assignedAgent: 'Hamid Lahlou', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  { id: 'AG-001', title: 'Érosion trottoir Av. Hassan II', category: 'Routes', city: 'Agadir', coords: [30.4150, -9.5800], status: 'resolved', date: daysAgo(14), description: 'Trottoir complètement érodé, dangereux pour les piétons, surtout les personnes âgées.', assignedAgent: 'Rachid Chaoui', photo: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400' },
  { id: 'AG-002', title: 'Coupure eau Talborjt', category: 'Eau', city: 'Agadir', coords: [30.4350, -9.6050], status: 'pending', date: daysAgo(3), description: 'Quartier Talborjt sans eau depuis 36h, familles affectées.', assignedAgent: 'Zineb Bensouda', photo: 'https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400' },
  { id: 'MN-001', title: 'Lampadaires hors service Ville Nouvelle', category: 'Éclairage', city: 'Meknès', coords: [33.8800, -5.5700], status: 'pending', date: daysAgo(4), description: 'Zone entière dans l\'obscurité, 8 poteaux défaillants signalés.', assignedAgent: 'Tariq Bennis', photo: 'https://images.unsplash.com/photo-1505832832975-2dcfa54e12e8?w=400' },
  { id: 'MN-002', title: 'Déchets ménagers non collectés Hamria', category: 'Déchets', city: 'Meknès', coords: [33.9050, -5.5400], status: 'in-progress', date: daysAgo(2), description: 'Collecte d\'ordures non effectuée depuis 5 jours dans le quartier Hamria.', assignedAgent: 'Imane Chraibi', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  { id: 'OJ-001', title: 'Canalisation brisée Bd Mohamed V', category: 'Eau', city: 'Oujda', coords: [34.6900, -1.9200], status: 'resolved', date: daysAgo(12), description: 'Canalisation principale brisée, eau déborde sur la voie publique.', assignedAgent: 'Driss Regragui', photo: 'https://images.unsplash.com/photo-1543413363-5bc8a29c2ef4?w=400' },
  { id: 'OJ-002', title: 'Dégradation route industrielle', category: 'Routes', city: 'Oujda', coords: [34.6750, -1.9000], status: 'pending', date: daysAgo(6), description: 'Route d\'accès à la zone industrielle très dégradée, camions en difficulté.', assignedAgent: 'Najat Hajji', photo: 'https://images.unsplash.com/photo-1515162305285-0293e4f1b5ae?w=400' },
  { id: 'TT-001', title: 'Déchets sauvages Playa de Martil', category: 'Déchets', city: 'Tétouan', coords: [35.5900, -5.3500], status: 'in-progress', date: daysAgo(3), description: 'Dépôts sauvages aux abords de la plage, problème récurrent en saison touristique.', assignedAgent: 'Asmae Lahrach', photo: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=400' },
  { id: 'TT-002', title: 'Éclairage défaillant rue Al Jazira', category: 'Éclairage', city: 'Tétouan', coords: [35.5700, -5.3700], status: 'pending', date: daysAgo(1), description: 'Absence d\'éclairage sur 200m de rue, insécurité signalée par résidents.', assignedAgent: 'Karim Sbai', photo: 'https://images.unsplash.com/photo-1505832832975-2dcfa54e12e8?w=400' },
  { id: 'SF-001', title: 'Port: accumulation déchets plastiques', category: 'Déchets', city: 'Safi', coords: [32.3100, -9.2500], status: 'resolved', date: daysAgo(15), description: 'Déchets plastiques accumulés aux abords du port de pêche, impact environnemental.', assignedAgent: 'Brahim Tahiri', photo: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400' },
  { id: 'SF-002', title: 'Voirie dégradée quartier Sidi Bouzid', category: 'Routes', city: 'Safi', coords: [32.2900, -9.2200], status: 'in-progress', date: daysAgo(7), description: 'Revêtement routier complètement détérioré, impraticable par temps de pluie.', assignedAgent: 'Houda Mounir', photo: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400' },
  { id: 'EJ-001', title: 'Rupture conduite eau El Jadida Médina', category: 'Eau', city: 'El Jadida', coords: [33.2400, -8.5100], status: 'pending', date: daysAgo(2), description: 'Rupture d\'une conduite principale inondant partiellement la médina.', assignedAgent: 'Sanae Ouazzani', photo: 'https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400' },
  { id: 'EJ-002', title: 'Déchets industriels Plage Sidi Bouzid', category: 'Déchets', city: 'El Jadida', coords: [33.2200, -8.5200], status: 'in-progress', date: daysAgo(9), description: 'Déversement de déchets industriels sur la plage, eau de mer polluée.', assignedAgent: 'Abdellah Ziani', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  { id: 'BM-001', title: 'Nids-de-poule Route Nationale 8', category: 'Routes', city: 'Beni Mellal', coords: [32.3500, -6.3600], status: 'resolved', date: daysAgo(18), description: 'Multiples nids-de-poule sur la RN8 traversant la ville, accidents signalés.', assignedAgent: 'Mounia Filali', photo: 'https://images.unsplash.com/photo-1515162305285-0293e4f1b5ae?w=400' },
  { id: 'BM-002', title: 'Éclairage absent Hay Al Massira', category: 'Éclairage', city: 'Beni Mellal', coords: [32.3250, -6.3400], status: 'pending', date: daysAgo(4), description: 'Quartier résidentiel sans éclairage la nuit, familles signalent insécurité.', assignedAgent: 'Adil Ghoulam', photo: 'https://images.unsplash.com/photo-1505832832975-2dcfa54e12e8?w=400' },
  { id: 'ND-001', title: 'Décharge illégale zone périurbaine', category: 'Déchets', city: 'Nador', coords: [35.1800, -2.9400], status: 'in-progress', date: daysAgo(5), description: 'Grande décharge illégale formée en zone péri-urbaine, déchets industriels et ménagers.', assignedAgent: 'Widad Saidi', photo: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400' },
  { id: 'LY-001', title: 'Panne pompe eau Laâyoune Centre', category: 'Eau', city: 'Laâyoune', coords: [27.1500, -13.2000], status: 'pending', date: daysAgo(3), description: 'Panne de la pompe principale alimentant le centre-ville, rupture de stock d\'eau potable.', assignedAgent: 'Mouna Sabri', photo: 'https://images.unsplash.com/photo-1543413363-5bc8a29c2ef4?w=400' },
  { id: 'DK-001', title: 'Route côtière endommagée', category: 'Routes', city: 'Dakhla', coords: [23.7200, -15.9400], status: 'resolved', date: daysAgo(20), description: 'Route côtière dégradée par les marées et le sel, revêtement à refaire.', assignedAgent: 'Yassine Merabet', photo: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400' },
  { id: 'CC-005', title: 'Inondation sous-sol parking Maarif', category: 'Eau', city: 'Casablanca', coords: [33.5900, -7.6200], status: 'in-progress', date: daysAgo(1), description: 'Parking souterrain inondé suite à fortes pluies, 50 véhicules piégés.', assignedAgent: 'Hassan Ouali', photo: 'https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400' },
  { id: 'RB-003', title: 'Arbres déracinés Forêt de la Mamora', category: 'Autre', city: 'Rabat', coords: [34.0350, -6.8100], status: 'pending', date: daysAgo(0), description: 'Arbres déracinés bloquant l\'accès à la forêt après la tempête de vendredi.', assignedAgent: 'Sara Mrani', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
]

export const AGENTS = [
  { id: 'A01', name: 'Youssef Amrani', role: 'Inspecteur Principal', city: 'Casablanca', issues: 14, avatar: 'YA', status: 'active' },
  { id: 'A02', name: 'Fatima Zahra Benali', role: 'Technicienne Voirie', city: 'Casablanca', issues: 11, avatar: 'FB', status: 'active' },
  { id: 'A03', name: 'Hassan Ouali', role: 'Ingénieur Hydraulique', city: 'Casablanca', issues: 9, avatar: 'HO', status: 'active' },
  { id: 'A04', name: 'Omar Berrada', role: 'Inspecteur Voirie', city: 'Rabat', issues: 8, avatar: 'OB', status: 'active' },
  { id: 'A05', name: 'Sara Mrani', role: 'Coordinatrice Terrain', city: 'Rabat', issues: 7, avatar: 'SM', status: 'active' },
  { id: 'A06', name: 'Mehdi Alaoui', role: 'Technicien Eau', city: 'Marrakech', issues: 12, avatar: 'MA', status: 'on-leave' },
  { id: 'A07', name: 'Khalid Fassi', role: 'Inspecteur Principal', city: 'Fès', issues: 6, avatar: 'KF', status: 'active' },
  { id: 'A08', name: 'Soukaina Riffi', role: 'Chargée Environnement', city: 'Tanger', issues: 10, avatar: 'SR', status: 'active' },
  { id: 'A09', name: 'Rachid Chaoui', role: 'Agent Municipal', city: 'Agadir', issues: 5, avatar: 'RC', status: 'active' },
  { id: 'A10', name: 'Nadia Tazi', role: 'Ingénieure Éclairage', city: 'Casablanca', issues: 13, avatar: 'NT', status: 'active' },
]

export const ARTICLES = [
  { id: 1, title: 'Campagne de nettoyage national — Printemps 2025', date: daysAgo(2), category: 'Event', city: 'All Morocco', status: 'published', body: 'La Direction Générale des Collectivités Locales lance une grande campagne nationale de nettoyage...', author: 'Admin CityCare' },
  { id: 2, title: 'Alerte: Fortes pluies prévues — Rabat & Casablanca', date: daysAgo(1), category: 'Alert', city: 'Casablanca', status: 'published', body: 'Des précipitations importantes sont attendues pour les 48 prochaines heures sur les régions de Casablanca et Rabat...', author: 'Admin CityCare' },
  { id: 3, title: 'Maintenance du réseau eau — Marrakech', date: daysAgo(5), category: 'Maintenance', city: 'Marrakech', status: 'published', body: 'Des travaux de maintenance sont prévus sur le réseau d\'eau potable du quartier Guéliz...', author: 'Admin CityCare' },
  { id: 4, title: 'Nouveau système de signalement citoyen', date: daysAgo(10), category: 'Info', city: 'All Morocco', status: 'published', body: 'CityCare lance la version 2.0 de son application mobile pour faciliter le signalement citoyen...', author: 'Admin CityCare' },
  { id: 5, title: 'Programme réfection routes Agadir 2025', date: daysAgo(0), category: 'Maintenance', city: 'Agadir', status: 'draft', body: 'Un programme ambitieux de réfection des routes d\'Agadir débutera au mois prochain...', author: 'Admin CityCare' },
]

export const ALERT_RULES = [
  { id: 1, condition: 'Issue ouverte > 48h', city: 'Casablanca', email: true, sms: false, push: true, active: true },
  { id: 2, condition: 'Nouvelle issue Eau', city: 'All Morocco', email: true, sms: true, push: true, active: true },
  { id: 3, condition: 'Issue urgente signalée', city: 'All Morocco', email: true, sms: true, push: true, active: true },
  { id: 4, condition: 'Aucune résolution > 72h', city: 'Rabat', email: true, sms: false, push: false, active: false },
]

export const CITIZEN_FEEDBACK = [
  { issueId: 'CC-003', city: 'Casablanca', rating: 4, comment: 'Réparation rapide, merci!', date: daysAgo(5) },
  { issueId: 'AG-001', city: 'Agadir', rating: 5, comment: 'Excellent travail de l\'équipe.', date: daysAgo(12) },
  { issueId: 'MK-001', city: 'Marrakech', rating: 3, comment: 'Délai un peu long mais résolu.', date: daysAgo(8) },
  { issueId: 'OJ-001', city: 'Oujda', rating: 5, comment: 'Très satisfait du service.', date: daysAgo(10) },
  { issueId: 'SF-001', city: 'Safi', rating: 4, comment: 'Bon travail, quartier propre maintenant.', date: daysAgo(13) },
  { issueId: 'BM-001', city: 'Beni Mellal', rating: 2, comment: 'La route est toujours mauvaise après réparation.', date: daysAgo(15) },
  { issueId: 'DK-001', city: 'Dakhla', rating: 5, comment: 'Service impeccable malgré la distance.', date: daysAgo(18) },
]

export const MAINTENANCE_EVENTS = [
  { id: 1, title: 'Réfection Bd Zerktouni', city: 'Casablanca', date: daysAgo(-3), type: 'Routes', status: 'planned', linkedIssue: 'CC-002' },
  { id: 2, title: 'Maintenance réseau eau Guéliz', city: 'Marrakech', date: daysAgo(-5), type: 'Eau', status: 'planned', linkedIssue: 'MK-001' },
  { id: 3, title: 'Remplacement lampadaires Hay Mohammadi', city: 'Casablanca', date: daysAgo(-1), type: 'Éclairage', status: 'in-progress', linkedIssue: 'CC-004' },
  { id: 4, title: 'Collecte déchets spéciaux Tanger Port', city: 'Tanger', date: daysAgo(-7), type: 'Déchets', status: 'planned', linkedIssue: 'TG-001' },
]
