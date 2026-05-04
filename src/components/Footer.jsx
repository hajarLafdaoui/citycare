import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, RefreshCcw } from 'lucide-react';

const Footer = () => {
  const clearData = () => {
    localStorage.removeItem('citycare_reports');
    window.location.reload();
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <MapPin size={17} color="#99AD7A" />
              <span>City<span className="logo-care">Care</span></span>
            </div>
            <p>Donner aux citoyens les moyens de construire des communautés plus propres et plus sûres grâce au signalement civique.</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Plateforme</h4>
            <ul>
              {[['Accueil','/'],['Carte','/map'],['Suivi','/track'],['Conseils','/articles']].map(([label, path]) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div className="footer-links">
            <h4>Informations</h4>
            <ul>
              {[['À Propos','/about'],['Confidentialité','#'],['Conditions d\'Utilisation','#']].map(([label, path]) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© {new Date().getFullYear()} CityCare — Version Démo</p>
          <button 
            onClick={clearData}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', opacity: 0.6 }}
            title="Efface les signalements ajoutés via le bouton 'Signaler'"
          >
            <RefreshCcw size={12} /> Effacer les données de test
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
