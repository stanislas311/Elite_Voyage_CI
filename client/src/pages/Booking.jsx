import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getDestination, createDemande } from '../services/api';
import { ChevronLeft, Plus, Minus, AlertCircle, Check } from 'lucide-react';
import DatePicker from 'react-datepicker';
import { fr } from 'date-fns/locale';
import 'react-datepicker/dist/react-datepicker.css';
import './Booking.css';

const today = new Date();

const PassagerForm = ({ index, passager, onChange, type }) => (
  <div className="passager-block">
    <div className="passager-block-header">
      <span className="passager-block-type">{type}</span>
      <span className="passager-block-num">Passager {index + 1}</span>
    </div>
    <div className="passager-block-fields">
      <div className="booking-field">
        <label>Nom complet</label>
        <input
          type="text"
          value={passager.nom}
          onChange={e => onChange(index, 'nom', e.target.value)}
          required
          placeholder="Jean Kouassi"
        />
      </div>
      <div className="booking-field">
        <label>Date de naissance</label>
        <DatePicker
          selected={passager.dob ? new Date(passager.dob) : null}
          onChange={date => onChange(index, 'dob', date?.toISOString().split('T')[0])}
          maxDate={today}
          locale={fr}
          dateFormat="dd MMMM yyyy"
          placeholderText="Choisir une date"
          className="datepicker-input"
          showYearDropdown
          scrollableYearDropdown
          yearDropdownItemNumber={80}
          required
        />
      </div>
      {type === 'Adulte' && (
        <div className="booking-field full">
          <label>Email</label>
          <input
            type="email"
            value={passager.email}
            onChange={e => onChange(index, 'email', e.target.value)}
            required
            placeholder="jean@email.com"
          />
        </div>
      )}
    </div>
  </div>
);

const Booking = () => {
  const { t } = useApp();
  const id = window.location.pathname.split('/').pop();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [typeOffre, setTypeOffre] = useState('autonome');
  const [contact, setContact] = useState({ nom: '', telephone: '' });
  const [dateDepart, setDateDepart] = useState(null);
  const [dateRetour, setDateRetour] = useState(null);
  const [counts, setCounts] = useState({ adultes: 1, ados: 0, enfants: 0, bebes: 0 });
  const [passagers, setPassagers] = useState([{ nom: '', dob: '', email: '', type: 'Adulte' }]);

  useEffect(() => {
    document.body.classList.add('hide-navbar');
    return () => document.body.classList.remove('hide-navbar');
  }, []);

  useEffect(() => {
    getDestination(id)
      .then(res => setDestination(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const updateCounts = (type, delta) => {
    const newCounts = { ...counts, [type]: Math.max(0, counts[type] + delta) };
    if (newCounts.adultes === 0 && newCounts.ados === 0) return;
    setCounts(newCounts);
    const newPassagers = [];
    for (let i = 0; i < newCounts.adultes; i++) newPassagers.push({ nom: '', dob: '', email: '', type: 'Adulte' });
    for (let i = 0; i < newCounts.ados; i++) newPassagers.push({ nom: '', dob: '', type: 'Adolescent' });
    for (let i = 0; i < newCounts.enfants; i++) newPassagers.push({ nom: '', dob: '', type: 'Enfant' });
    for (let i = 0; i < newCounts.bebes; i++) newPassagers.push({ nom: '', dob: '', type: 'Bebe' });
    setPassagers(newPassagers);
  };

  const handlePassagerChange = (index, field, value) => {
    const updated = [...passagers];
    updated[index] = { ...updated[index], [field]: value };
    setPassagers(updated);
  };

  const totalPersonnes = counts.adultes + counts.ados + counts.enfants + counts.bebes;
  const hasMineurs = counts.ados > 0 || counts.enfants > 0 || counts.bebes > 0;
  const autonome = destination?.offres?.find(o => o.type === 'autonome');
  const accompagnement = destination?.offres?.find(o => o.type === 'accompagnement');
  const selectedOffre = typeOffre === 'autonome' ? autonome : accompagnement;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const passagersInfo = passagers.map((p, i) =>
        `${p.type} ${i + 1}: ${p.nom} | naissance: ${p.dob}${p.email ? ` | email: ${p.email}` : ''}`
      ).join('\n');
      const res = await createDemande({
        destination_id: destination.id,
        type_offre: typeOffre,
        nom: contact.nom,
        email: passagers.find(p => p.type === 'Adulte')?.email || '',
        telephone: contact.telephone,
        date_depart: dateDepart?.toISOString().split('T')[0],
        date_retour: dateRetour?.toISOString().split('T')[0] || null,
        nb_personnes: totalPersonnes,
        type_passagers: passagersInfo,
      });
      setSuccess(true);
      setTimeout(() => { window.open(res.data.whatsappUrl, '_blank'); }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="booking-loading">
      <div className="booking-spinner" />
    </div>
  );

  if (success) return (
    <div className="booking-success-page">
      <div className="booking-success-card">
        <div className="booking-success-icon"><Check size={40} /></div>
        <h1>Demande envoyée !</h1>
        <p>Vous recevrez une réponse sur WhatsApp sous 24h. Merci de votre confiance.</p>
        <a href="/" className="btn-primary">Retour à l'accueil</a>
      </div>
    </div>
  );

  return (
    <div className="booking-page">
      <div className="booking-header">
        <div className="container">
          <a href="/" className="booking-back">
            <ChevronLeft size={18} />
            Retour
          </a>
          <div className="booking-header-info">
            <h1>{destination?.nom}</h1>
            <div className="booking-steps">
              <div className={`booking-step ${step >= 1 ? 'active' : ''}`}><span>1</span> Offre</div>
              <div className="booking-step-line" />
              <div className={`booking-step ${step >= 2 ? 'active' : ''}`}><span>2</span> Passagers</div>
              <div className="booking-step-line" />
              <div className={`booking-step ${step >= 3 ? 'active' : ''}`}><span>3</span> Contact</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container booking-body">
        <form onSubmit={handleSubmit} className="booking-form-page">

          {step === 1 && (
            <div className="booking-section">
              <h2>Choisissez votre offre</h2>
              <p className="booking-section-sub">Sélectionnez le niveau de service qui vous convient.</p>
              <div className="offer-cards">
                <div className={`offer-card-select ${typeOffre === 'autonome' ? 'selected-green' : ''}`} onClick={() => setTypeOffre('autonome')}>
                  <div className="offer-card-select-header">
                    <div className="offer-radio" />
                    <h3>{t.offers.autonome_title}</h3>
                  </div>
                  <p>{t.offers.autonome_desc}</p>
                  {autonome && (
                    <div className="offer-card-price">
                      <span className="offer-price-label">Frais de service</span>
                      <span className="offer-price-amount">{autonome.prix.toLocaleString()} FCFA</span>
                    </div>
                  )}
                </div>
                <div className={`offer-card-select ${typeOffre === 'accompagnement' ? 'selected-orange' : ''}`} onClick={() => setTypeOffre('accompagnement')}>
                  <div className="offer-card-select-header">
                    <div className="offer-radio" />
                    <h3>{t.offers.accompagnement_title}</h3>
                  </div>
                  <p>{t.offers.accompagnement_desc}</p>
                  {accompagnement && (
                    <div className="offer-card-price">
                      <span className="offer-price-label">Frais de service</span>
                      <span className="offer-price-amount">{accompagnement.prix.toLocaleString()} FCFA</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="booking-dates">
                <h3>Dates du voyage</h3>
                <div className="dates-grid">
                  <div className="booking-field">
                    <label>{t.form.depart}</label>
                    <DatePicker
                      selected={dateDepart}
                      onChange={(date) => {
                        setDateDepart(date);
                        if (dateRetour && dateRetour <= date) setDateRetour(null);
                      }}
                      minDate={today}
                      locale={fr}
                      dateFormat="dd MMMM yyyy"
                      placeholderText="Choisir une date"
                      className="datepicker-input"
                      required
                    />
                  </div>
                  <div className="booking-field">
                    <label>{t.form.retour} (optionnel)</label>
                    <DatePicker
                      selected={dateRetour}
                      onChange={(date) => setDateRetour(date)}
                      minDate={dateDepart ? new Date(dateDepart.getTime() + 86400000) : today}
                      locale={fr}
                      dateFormat="dd MMMM yyyy"
                      placeholderText="Choisir une date"
                      className="datepicker-input"
                      disabled={!dateDepart}
                    />
                  </div>
                </div>
                {dateDepart && (
                  <p className="dates-hint">
                    Départ le {dateDepart.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    {dateRetour && ` — Retour le ${dateRetour.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`}
                  </p>
                )}
              </div>

              <button type="button" className="btn-primary booking-next" onClick={() => setStep(2)} disabled={!dateDepart}>
                Continuer
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="booking-section">
              <h2>Informations des passagers</h2>
              <p className="booking-section-sub">Renseignez les informations de chaque passager.</p>
              <div className="counts-section">
                {[
                  { key: 'adultes', label: 'Adultes', desc: '18 ans et plus' },
                  { key: 'ados', label: 'Adolescents', desc: '13 - 17 ans' },
                  { key: 'enfants', label: 'Enfants', desc: '3 - 12 ans' },
                  { key: 'bebes', label: 'Bébés', desc: '0 - 2 ans (sur les genoux)' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="count-row">
                    <div>
                      <div className="count-label">{label}</div>
                      <div className="count-desc">{desc}</div>
                    </div>
                    <div className="counter">
                      <button type="button" className="counter-btn" onClick={() => updateCounts(key, -1)}><Minus size={14} /></button>
                      <span>{counts[key]}</span>
                      <button type="button" className="counter-btn" onClick={() => updateCounts(key, 1)}><Plus size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>

              {hasMineurs && (
                <div className="booking-notice">
                  <AlertCircle size={16} />
                  <div>
                    <p className="notice-title">Documents requis pour les mineurs</p>
                    <ul className="notice-list">
                      {counts.bebes > 0 && <li>Bébés (0-2 ans) : carnet de maternité avec photo + autorisation parentale légalisée</li>}
                      {counts.enfants > 0 && <li>Enfants (3-12 ans) : carte d'identité scolaire ou passeport + autorisation parentale légalisée + accompagnement adulte obligatoire</li>}
                      {counts.ados > 0 && <li>Adolescents (13-17 ans) : carte d'identité scolaire ou passeport + autorisation parentale légalisée</li>}
                      <li>L'autorisation parentale doit être légalisée à la mairie par le parent absent</li>
                    </ul>
                  </div>
                </div>
              )}

              <div className="passagers-forms">
                {passagers.map((p, i) => (
                  <PassagerForm key={i} index={i} passager={p} onChange={handlePassagerChange} type={p.type} />
                ))}
              </div>

              <div className="booking-nav">
                <button type="button" className="btn-secondary" onClick={() => setStep(1)}>Retour</button>
                <button type="button" className="btn-primary" onClick={() => setStep(3)}>Continuer</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="booking-section">
              <h2>Contact responsable</h2>
              <p className="booking-section-sub">La personne qui gère la réservation et recevra les confirmations.</p>
              <div className="contact-fields">
                <div className="booking-field">
                  <label>Nom complet du responsable</label>
                  <input type="text" value={contact.nom} onChange={e => setContact({...contact, nom: e.target.value})} required placeholder="Jean Kouassi" />
                </div>
                <div className="booking-field">
                  <label>Téléphone WhatsApp</label>
                  <input type="tel" value={contact.telephone} onChange={e => setContact({...contact, telephone: e.target.value})} required placeholder="+225 07 00 00 00 00" />
                </div>
              </div>

              <div className="booking-summary">
                <h3>Récapitulatif</h3>
                <div className="summary-row"><span>Destination</span><span>{destination?.nom}</span></div>
                <div className="summary-row"><span>Offre</span><span>{typeOffre === 'autonome' ? t.offers.autonome_title : t.offers.accompagnement_title}</span></div>
                <div className="summary-row"><span>Départ</span><span>{dateDepart?.toLocaleDateString('fr-FR')}</span></div>
                <div className="summary-row"><span>Retour</span><span>{dateRetour ? dateRetour.toLocaleDateString('fr-FR') : '-'}</span></div>
                <div className="summary-row"><span>Passagers</span><span>{totalPersonnes}</span></div>
                <div className="summary-row summary-total">
                  <span>Frais de service</span>
                  <span>{selectedOffre?.prix?.toLocaleString()} FCFA</span>
                </div>
              </div>

              <div className="booking-nav">
                <button type="button" className="btn-secondary" onClick={() => setStep(2)}>Retour</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? '...' : t.form.submit}
                </button>
              </div>
            </div>
          )}
        </form>

        {destination?.image_url && (
          <div className="booking-aside">
            <img src={destination.images?.[0] || destination.image_url} alt={destination.nom} />
            <div className="booking-aside-info">
              <h3>{destination.nom}</h3>
              <p>{destination.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;