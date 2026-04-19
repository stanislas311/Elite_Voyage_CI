import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getDestinations } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import BookingForm from '../components/BookingForm';
import { MapPin, Shield, Clock, ChevronDown } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { t } = useApp();
  const [destinations, setDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDestinations()
      .then(res => setDestinations(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600"
            alt="avion"
            className="hero-img"
          />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              {t.hero.title}<br />
              <em>{t.hero.title2}</em>
            </h1>
            <span className="section-tag" style={{marginBottom: '16px'}}>{t.hero.tag}</span>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
            <div className="hero-actions">
              <a href="#destinations" className="btn-primary">{t.hero.cta}</a>
              <a href="#how" className="btn-secondary">{t.hero.cta2}</a>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Voyageurs</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">20+</span>
              <span className="stat-label">Destinations</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">24h</span>
              <span className="stat-label">Réponse</span>
            </div>
          </div>
        </div>
        <a href="#destinations" className="hero-scroll">
          <ChevronDown size={24} />
        </a>
      </section>

      {/* DESTINATIONS */}
      <section className="section" id="destinations">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">{t.destinations.tag}</span>
            <h2 className="section-title">{t.destinations.title}</h2>
            <p className="section-subtitle">{t.destinations.subtitle}</p>
          </div>

          {loading ? (
            <div className="destinations-loading">
              {[1,2,3].map(i => <div key={i} className="card-skeleton" />)}
            </div>
          ) : destinations.length === 0 ? (
            <div className="empty-state">
              <MapPin size={48} />
              <p>Destinations bientot disponibles</p>
            </div>
          ) : (
            <div className="destinations-grid">
              {destinations.map(dest => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onBook={setSelectedDestination}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-alt" id="how">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">{t.how.tag}</span>
            <h2 className="section-title">{t.how.title}</h2>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-icon"><MapPin size={28} /></div>
              <h3>{t.how.step1_title}</h3>
              <p>{t.how.step1_desc}</p>
            </div>
            <div className="step-connector" />
            <div className="step">
              <div className="step-number">02</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="28" height="28">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3>{t.how.step2_title}</h3>
              <p>{t.how.step2_desc}</p>
            </div>
            <div className="step-connector" />
            <div className="step">
              <div className="step-number">03</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="28" height="28">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3>{t.how.step3_title}</h3>
              <p>{t.how.step3_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="section" id="offers">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">{t.offers.tag}</span>
            <h2 className="section-title">{t.offers.title}</h2>
          </div>
          <div className="offers-grid">
            <div className="offer-card offer-card-green">
              <div className="offer-card-header">
                <Shield size={32} />
                <h3>{t.offers.autonome_title}</h3>
              </div>
              <p>{t.offers.autonome_desc}</p>
              <ul className="offer-features">
                <li><span className="check" />  {t.offers.feature1}</li>
                <li><span className="check" />  {t.offers.feature2}</li>
                <li><span className="check" />  {t.offers.feature3}</li>
                <li><span className="check" />  {t.offers.feature4}</li>
              </ul>
              <a href="#destinations" className="btn-primary">{t.offers.choose}</a>
            </div>

            <div className="offer-card offer-card-orange">
              <div className="offer-card-badge">Premium</div>
              <div className="offer-card-header">
                <Clock size={32} />
                <h3>{t.offers.accompagnement_title}</h3>
              </div>
              <p>{t.offers.accompagnement_desc}</p>
              <ul className="offer-features">
                <li><span className="check" />  {t.offers.feature1}</li>
                <li><span className="check" />  {t.offers.feature2}</li>
                <li><span className="check" />  {t.offers.feature3}</li>
                <li><span className="check" />  {t.offers.feature4}</li>
                <li><span className="check" />  {t.offers.feature5}</li>
                <li><span className="check" />  {t.offers.feature6}</li>
              </ul>
              <a href="#destinations" className="btn-orange">{t.offers.choose}</a>
            </div>
          </div>
        </div>
      </section>

      {selectedDestination && (
        <BookingForm
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
        />
      )}
    </main>
  );
};

export default Home;