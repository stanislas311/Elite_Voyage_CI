import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
  const { t, lang } = useApp();
  const [currentImg, setCurrentImg] = useState(0);

  const autonome = destination.offres?.find(o => o.type === 'autonome');
  const accompagnement = destination.offres?.find(o => o.type === 'accompagnement');

  const images = destination.images?.length > 0
    ? destination.images
    : [destination.image_url || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400'];

  const displayDesc = lang === 'en' && destination.description_en
    ? destination.description_en
    : destination.description;

  const prev = (e) => {
    e.stopPropagation();
    setCurrentImg(i => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setCurrentImg(i => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="destination-card">
      <div className="card-image">
        <img src={images[currentImg]} alt={destination.nom} />
        <div className="card-overlay">
          <span className="card-tag">{destination.nom}</span>
        </div>

        {images.length > 1 && (
          <>
            <button className="carousel-btn carousel-prev" onClick={prev}>
              <ChevronLeft size={16} />
            </button>
            <button className="carousel-btn carousel-next" onClick={next}>
              <ChevronRight size={16} />
            </button>
            <div className="carousel-dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot ${i === currentImg ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card-body">
        <h3 className="card-title">{destination.nom}</h3>
        <p className="card-desc">{displayDesc}</p>

        <div className="card-offers">
          {autonome && (
            <div className="offer-pill offer-autonome">
              <span className="offer-label">{t.destinations.autonome}</span>
              <span className="offer-price">
                {t.destinations.from} {autonome.prix.toLocaleString()} {t.destinations.fcfa}
              </span>
            </div>
          )}
          {accompagnement && (
            <div className="offer-pill offer-accompagnement">
              <span className="offer-label">{t.destinations.accompagnement}</span>
              <span className="offer-price">
                {t.destinations.from} {accompagnement.prix.toLocaleString()} {t.destinations.fcfa}
              </span>
            </div>
          )}
        </div>

        <button
          className="btn-primary card-btn"
          onClick={() => window.location.href = `/booking/${destination.id}`}
        >
          {t.destinations.book}
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;