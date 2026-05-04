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
            <p>Empowering citizens to build cleaner, safer communities through civic reporting.</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Platform</h4>
            <ul>
              {[['Home','/'],['Map','/map'],['Reports','/track'],['Articles','/articles']].map(([label, path]) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div className="footer-links">
            <h4>Information</h4>
            <ul>
              {[['About','/about'],['Privacy Policy','#'],['Terms of Service','#']].map(([label, path]) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© {new Date().getFullYear()} CityCare — Demo Version</p>
          <button 
            onClick={clearData}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', opacity: 0.6 }}
            title="Clears reports added via the 'Report' button"
          >
            <RefreshCcw size={12} /> Clear Test Reports
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
