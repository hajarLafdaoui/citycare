import React, { useState, useRef } from 'react';
import { X, Camera, MapPin, CheckCircle } from 'lucide-react';

const CATEGORIES = ['Déchets', 'Voirie', 'Éclairage', 'Eau', 'Autre'];

const initialForm = {
  description: '',
  location: '',
  email: '',
  phone: '',
  category: 'Déchets',
  photo: null,
  photoPreview: null,
};

const makeId = () =>
  'CITY' + Math.random().toString(36).slice(2,6).toUpperCase();

const ReportModal = ({ isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const fileRef = useRef();

  if (!isOpen) return null;

  const change = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handlePhoto = e => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setForm(f => ({ ...f, photo: file, photoPreview: url }));
  };

  const handleLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      pos => setForm(f => ({ ...f, location: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}` })),
      () => setForm(f => ({ ...f, location: 'Position non disponible' }))
    );
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const id = makeId();
      setRefId(id);
      onSubmit?.({
        id,
        category: form.category,
        location: form.location,
        description: form.description,
        status: 'en attente',
        date: new Date().toISOString().split('T')[0],
      });
      const saved = JSON.parse(localStorage.getItem('citycare_reports') || '[]');
      saved.unshift({ id, category: form.category, location: form.location, description: form.description, status: 'en attente', date: new Date().toISOString().split('T')[0] });
      localStorage.setItem('citycare_reports', JSON.stringify(saved));
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm(initialForm);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && handleClose()}>
      <div className="modal-content" style={{ padding: '3rem' }}>
        <button className="close-btn" onClick={handleClose} aria-label="Fermer" style={{ top: '1.5rem', right: '1.5rem' }}>
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center animate-slide-up">
            <div style={{ width:80, height:80, background:'rgba(34,197,94,0.1)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 2rem' }}>
              <CheckCircle size={40} color="#22c55e" />
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Succès !</h2>
            <p className="text-muted mb-8" style={{ fontSize: '1.1rem' }}>Votre signalement a été envoyé avec succès aux autorités.</p>
            
            <div style={{ background:'var(--bg-primary)', borderRadius:16, padding:'2rem', marginBottom:'2rem', border: '1px solid rgba(0,0,0,0.05)' }}>
              <p className="text-sm text-muted mb-2 uppercase letter-spacing-1">Numéro de Référence</p>
              <p style={{ fontSize:'2.25rem', fontWeight:800, color:'var(--text-main)', letterSpacing:3 }}>#{refId}</p>
            </div>
            
            <button className="btn btn-lg w-full" onClick={handleClose}>Retour à la plateforme</button>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: '2rem', marginBottom:'0.5rem' }}>Signaler un Problème</h2>
            <p className="text-muted mb-10" style={{ fontSize: '1.05rem' }}>Remplissez les détails ci-dessous pour nous aider à améliorer notre ville.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label style={{ fontWeight: 700 }}>Ajouter une Photo</label>
                <div className="upload-zone" onClick={() => fileRef.current.click()} style={{ minHeight: '160px', border: '2px dashed var(--bg-secondary)', borderRadius: '12px' }}>
                  {form.photoPreview
                    ? <img src={form.photoPreview} alt="Aperçu" className="upload-preview" style={{ maxHeight: '200px', borderRadius: '8px' }} />
                    : <div style={{ textAlign: 'center' }}>
                        <Camera size={32} color="var(--text-muted)" style={{ margin:'0 auto 1rem' }} />
                        <p className="text-sm font-bold">Téléchargez une photo pour illustrer le problème</p>
                        <p className="text-sm text-muted">Supports JPG, PNG jusqu'à 5 Mo</p>
                      </div>
                  }
                </div>
                <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handlePhoto} />
              </div>

              <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                <div className="form-group">
                  <label htmlFor="modal-category" style={{ fontWeight: 700 }}>Catégorie</label>
                  <select id="modal-category" className="form-control" name="category" value={form.category} onChange={change} required style={{ height: '52px' }}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="modal-email" style={{ fontWeight: 700 }}>Votre Email</label>
                  <input id="modal-email" type="email" className="form-control" placeholder="Pour les mises à jour" name="email" value={form.email} onChange={change} required style={{ height: '52px' }} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="modal-location" style={{ fontWeight: 700 }}>Lieu</label>
                <div className="flex gap-2">
                  <input
                    id="modal-location"
                    type="text" className="form-control"
                    placeholder="Entrez l'adresse de la rue"
                    name="location" value={form.location}
                    onChange={change} required
                    style={{ height: '52px' }}
                  />
                  <button type="button" className="btn btn-secondary" title="Utiliser le GPS" style={{ flexShrink:0, width: '52px', padding: 0 }} onClick={handleLocation}>
                    <MapPin size={20} />
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="modal-desc" style={{ fontWeight: 700 }}>Description</label>
                <textarea
                  id="modal-desc" className="form-control"
                  rows={4} placeholder="Décrivez le problème en détail..."
                  name="description" value={form.description}
                  onChange={change} required
                  style={{ padding: '1rem' }}
                />
              </div>

              <button type="submit" className="btn btn-lg w-full" style={{ marginTop:'1.5rem' }} disabled={submitting}>
                {submitting ? 'Envoi en cours...' : 'Envoyer le Signalement'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ReportModal;
