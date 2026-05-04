import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import ReportModal from './components/ReportModal';

import Home          from './pages/Home';
import MapPage       from './pages/MapPage';
import TrackReport   from './pages/TrackReport';
import About         from './pages/About';
import Articles      from './pages/Articles';

import { initialReports } from './data/mockData';
import './index.css';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [reports, setReports]     = useState(initialReports);

  const openModal  = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const addReport = newReport => setReports(prev => [newReport, ...prev]);

  return (
    <Router>
      <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
        <Navbar onOpenReport={openModal} />

        <main style={{ flex:1 }}>
          <Routes>
            <Route path="/"              element={<Home         reports={reports} onOpenReport={openModal} />} />
            <Route path="/map"           element={<MapPage      reports={reports} />} />
            <Route path="/track"         element={<TrackReport  reports={reports} />} />
            <Route path="/about"         element={<About />} />
            <Route path="/articles"      element={<Articles />} />
          </Routes>
        </main>

        <Footer />

        <ReportModal
          isOpen={modalOpen}
          onClose={closeModal}
          onSubmit={addReport}
        />

        <button
          className="fab"
          onClick={openModal}
          aria-label="Report a problem"
          id="fab-btn"
          title="Report a problem"
        >
          +
        </button>
      </div>
    </Router>
  );
}

export default App;
