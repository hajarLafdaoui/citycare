import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const navItems = [
  { name: 'Carte',      path: '/map' },
  { name: 'Suivi',      path: '/track' },
  { name: 'À Propos',   path: '/about' },
  { name: 'Conseils',   path: '/articles' },
];

const Navbar = ({ onOpenReport }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleNav = () => setOpen(false);

  return (
    <header>
      <div className="nav-inner">
        {/* Left: Logo */}
        <div className="nav-left">
          <Link to="/" className="logo" onClick={handleNav}>
            <MapPin size={18} strokeWidth={2.5} color="#99AD7A" />
            City<span className="logo-care">Care</span>
          </Link>
        </div>

        {/* Center: Links */}
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map(item => (
            <Link
              key={item.name}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={handleNav}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        
        {/* Right: Actions */}
        <div className="nav-right">
          <button
            className="btn nav-report-btn"
            onClick={() => { onOpenReport(); handleNav(); }}
            id="nav-report-btn"
          >
            Signaler
          </button>

          {/* Mobile hamburger */}
          <button
            className={`nav-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle navigation"
            id="mobile-menu-btn"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
