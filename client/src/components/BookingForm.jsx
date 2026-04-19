import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { createDemande } from '../services/api';
import { X, Plus, Minus } from 'lucide-react';
import './BookingForm.css';

const PassagerForm = ({ index, passager, onChange, type }) => {
  return (
    <div className="passager-form">
      <div className="passager-form-header">
        <span className="passager-form-badge">{type}</span>
        <span className="passager-form-num">Passager {index + 1}</span>
      </div>
      <div className="passager-form-fields">
        <div className="form-group full">
          <label>Nom complet</label>
          <input
            type="text"
            value={passager.nom}
            onChange={e => onChange(index, 'nom', e.target.value)}
            required
            placeholder="Jean Kouassi"
          />
        </div>
        <div className="form-group full">
          <label>Date de naissance</label>
          <input
            type="date"
            value={passager.dob}
            onChange={e => onChange(index, 'dob', e.target.value)}
            required
          />
        </div>
      </div>
    </div>
  );
};

const BookingForm = ({ destination, onClose }) => {
  const { t } = useApp();
  const [typeOffre, setTypeOffre] = useState('autonome');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [contact, setContact] = useState({ nom: '', email: '', telephone: '' });
  const [dates, setDates] = useState({ depart: '', retour: '' });
  const [counts, setCounts] = useState({ adultes: 1, ados: 0, enfants: 0 });
  const [passagers, setPassagers] = useState([{ nom: '', dob: '', type: 'Adulte' }]);

  const handleContactChange = (e) => setContact({ ...contact, [e.target.name]: e.target.value });
  const handleDateChange = (e) => setDates({ ...dates, [e.target.name]: e.target.value });

  const updateCounts = (type, delta) => {
    const newCounts = { ...counts, [type]: Math.max(0, counts[type] + delta) };
    if (type === 'adultes' && newCounts.adultes === 0 && newCounts.ados === 0) return;
    setCounts(newCounts);

    const newPassagers = [];
    for (let i = 0; i < newCounts.adultes; i++) newPassagers.push({ nom: '', dob: '', type: 'Adulte' });
    for (let i = 0; i < newCounts.ados; i++) newPassagers.push({ nom: '', dob: '', type: 'Adolescent' });
    for (let i = 0; i < newCounts.enfants; i++) newPassagers.push({ nom: '', dob: '', type: 'Enfant' });
    setPassagers(newPassagers);
  };

  const handlePassagerChange = (index, field, value) => {
    const updated = [...passagers];
    updated[index] = { ...updated[index], [field]: value };
    setPassagers(updated);
  };

  const totalPersonnes = counts.adultes + counts.ados + counts.enfants;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const passagersInfo = passagers.map((p, i) =>
        `${p.type} ${i + 1}: ${p.nom} (né le ${p.dob})`
      ).join('\n');

      const res = await createDemande({
        destination_id: destination.id,
        type_offre: typeOffre,
        nom: contact.nom,
        email: contact.email,
        telephone: contact.telephone,
        date_depart: dates.depart,
        date_retour: dates.retour,
        nb_personnes: totalPersonnes,
        type_passagers: passagersInfo,
      });
      setSuccess(true);
      setTimeout(() => {
        window.open(res.data.whatsappUrl, '_blank');
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-modal" onClick={e => e.stopPropagation()}>
        <button className="form-close" onClick={onClose}><X size={20} /></button>

        <div className="form-header">
          <h2>{t.form.title}</h2>
          <p className="form-destination">{destination.nom}</p>
        </div>

        {success ? (
          <div className="form-success">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="48" height="48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p>{t.form.success}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="offer-toggle">
              <button type="button" className={`toggle-btn ${typeOffre === 'autonome' ? 'active-green' : ''}`} onClick={() => setTypeOffre('autonome')}>
                {t.destinations.autonome}
              </button>
              <button type="button" className={`toggle-btn ${typeOffre === 'accompagnement' ? 'active-orange' : ''}`} onClick={() => setTypeOffre('accompagnement')}>
                {t.destinations.accompagnement}
              </button>
            </div>

            <div className="form-section-title">Contact responsable</div>
            <div className="form-grid">
              <div className="form-group full">
                <label>{t.form.nom}</label>
                <input type="text" name="nom" value={contact.nom} onChange={handleContactChange} required placeholder="Jean Kouassi" />
              </div>
              <div className="form-group">
                <label>{t.form.email}</label>
                <input type="email" name="email" value={contact.email} onChange={handleContactChange} required placeholder="jean@email.com" />
              </div>
              <div className="form-group">
                <label>{t.form.telephone}</label>
                <input type="tel" name="telephone" value={contact.telephone} onChange={handleContactChange} required placeholder="+225 07 00 00 00 00" />
              </div>
              <div className="form-group">
                <label>{t.form.depart}</label>
                <input type="date" name="depart" value={dates.depart} onChange={handleDateChange} required />
              </div>
              <div className="form-group">
                <label>{t.form.retour}</label>
                <input type="date" name="retour" value={dates.retour} onChange={handleDateChange} />
              </div>
            </div>

            <div className="form-section-title">Passagers</div>
            <div className="counts-grid">
              {[
                { key: 'adultes', label: 'Adultes', desc: '18 ans et plus' },
                { key: 'ados', label: 'Adolescents', desc: '12 - 17 ans' },
                { key: 'enfants', label: 'Enfants', desc: 'Moins de 12 ans' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="count-item">
                  <div className="passager-info">
                    <span className="passager-label">{label}</span>
                    <span className="passager-desc">{desc}</span>
                  </div>
                  <div className="passager-counter">
                    <button type="button" className="counter-btn" onClick={() => updateCounts(key, -1)}>
                      <Minus size={14} />
                    </button>
                    <span>{counts[key]}</span>
                    <button type="button" className="counter-btn" onClick={() => updateCounts(key, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="passagers-list">
              {passagers.map((p, i) => (
                <PassagerForm key={i} index={i} passager={p} onChange={handlePassagerChange} type={p.type} />
              ))}
            </div>
            {(counts.ados > 0 || counts.enfants > 0) && (
  <div className="booking-notice">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="16" height="16" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    <div>
      <p className="notice-title">Documents requis pour les mineurs</p>
      <ul className="notice-list">
        <li>Autorisation parentale légalisée à la mairie (parent absent obligatoire)</li>
        <li>Carte d'identité scolaire ou carnet de maternité avec photo</li>
        {counts.enfants > 0 && <li>Les enfants de moins de 12 ans doivent être accompagnés d'un adulte</li>}
        {counts.ados > 0 && <li>Les adolescents de moins de 18 ans doivent avoir une autorisation parentale</li>}
      </ul>
    </div>
  </div>
)}

            <div className="passagers-total">
              Total : {totalPersonnes} passager{totalPersonnes > 1 ? 's' : ''}
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={loading || totalPersonnes === 0}>
              {loading ? '...' : t.form.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingForm;