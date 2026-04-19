import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getDemandes, updateStatutDemande } from '../services/api';
import './Demandes.css';

const statuts = ['en_attente', 'traite', 'confirme', 'annule'];

const statutColors = {
  en_attente: '#F26522',
  traite: '#3b82f6',
  confirme: '#00704A',
  annule: '#dc2626',
};

const Demandes = () => {
  const [demandes, setDemandes] = useState([]);
  const [filter, setFilter] = useState('tous');

  const load = () => getDemandes().then(r => setDemandes(r.data)).catch(console.error);
  useEffect(() => { load(); }, []);

  const handleStatut = async (id, statut) => {
    await updateStatutDemande(id, statut);
    load();
  };

  const filtered = filter === 'tous' ? demandes : demandes.filter(d => d.statut === filter);
  const formatDate = (date) => date ? new Date(date).toLocaleDateString('fr-FR') : '-';

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="page-header">
          <div>
            <h1>Demandes</h1>
            <p>Gerez les demandes de reservation de vos clients.</p>
          </div>
          <div className="demandes-count">
            <span>{filtered.length} demande{filtered.length > 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="demandes-filters">
          {['tous', ...statuts].map(s => (
            <button
              key={s}
              className={`filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s === 'tous' ? 'Toutes' : s.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="demandes-list">
          {filtered.map(d => (
            <div key={d.id} className="demande-card">
              <div className="demande-card-header">
                <div className="demande-client">
                  <div className="demande-avatar">{d.nom?.[0]?.toUpperCase()}</div>
                  <div>
                    <div className="demande-nom">{d.nom}</div>
                    <div className="demande-contact">{d.telephone} · {d.email}</div>
                  </div>
                </div>
                <span
                  className="demande-statut-badge"
                  style={{ background: `${statutColors[d.statut]}20`, color: statutColors[d.statut] }}
                >
                  {d.statut.replace('_', ' ')}
                </span>
              </div>

              <div className="demande-card-body">
                <div className="demande-info-grid">
                  <div className="demande-info-item">
                    <span className="demande-info-label">Destination</span>
                    <span className="demande-info-value">{d.destination_nom}</span>
                  </div>
                  <div className="demande-info-item">
                    <span className="demande-info-label">Offre</span>
                    <span className={`badge ${d.type_offre === 'autonome' ? 'badge-green' : 'badge-orange'}`}>
                      {d.type_offre}
                    </span>
                  </div>
                  <div className="demande-info-item">
                    <span className="demande-info-label">Depart</span>
                    <span className="demande-info-value">{formatDate(d.date_depart)}</span>
                  </div>
                  <div className="demande-info-item">
                    <span className="demande-info-label">Retour</span>
                    <span className="demande-info-value">{formatDate(d.date_retour)}</span>
                  </div>
                  <div className="demande-info-item">
                    <span className="demande-info-label">Passagers</span>
                    <span className="demande-info-value">{d.nb_personnes} · {d.type_passagers || '-'}</span>
                  </div>
                  <div className="demande-info-item">
                    <span className="demande-info-label">Date demande</span>
                    <span className="demande-info-value">{formatDate(d.created_at)}</span>
                  </div>
                </div>
              </div>

              <div className="demande-card-footer">
                <span className="demande-action-label">Changer le statut :</span>
                <div className="demande-statut-btns">
                  {statuts.map(s => (
                    <button
                      key={s}
                      className={`statut-pill ${d.statut === s ? 'statut-pill-active' : ''}`}
                      style={d.statut === s ? { background: `${statutColors[s]}20`, color: statutColors[s], borderColor: statutColors[s] } : {}}
                      onClick={() => handleStatut(d.id, s)}
                    >
                      {s.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-demandes">
              <p>Aucune demande trouvee.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Demandes;