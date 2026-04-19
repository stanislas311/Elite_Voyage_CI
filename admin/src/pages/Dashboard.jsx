import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getDemandes, getMembres, getDestinations } from '../services/api';
import { MapPin, FileText, Users, Clock, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    destinations: 0,
    demandes: 0,
    membres: 0,
    en_attente: 0,
    confirme: 0,
  });
  const [recentDemandes, setRecentDemandes] = useState([]);

  const statutColors = {
    en_attente: '#F26522',
    traite: '#3b82f6',
    confirme: '#00704A',
    annule: '#dc2626',
  };

  const formatDate = (date) => date ? new Date(date).toLocaleDateString('fr-FR') : '-';

  useEffect(() => {
    Promise.all([getDestinations(), getDemandes(), getMembres()])
      .then(([dest, dem, mem]) => {
        setStats({
          destinations: dest.data.length,
          demandes: dem.data.length,
          membres: mem.data.length,
          en_attente: dem.data.filter(d => d.statut === 'en_attente').length,
          confirme: dem.data.filter(d => d.statut === 'confirme').length,
        });
        setRecentDemandes(dem.data.slice(0, 5));
      })
      .catch(console.error);
  }, []);

  const cards = [
    { label: 'Destinations', value: stats.destinations, icon: MapPin, color: '#00704A' },
    { label: 'Demandes totales', value: stats.demandes, icon: FileText, color: '#3b82f6' },
    { label: 'En attente', value: stats.en_attente, icon: Clock, color: '#F26522' },
    { label: 'Confirmees', value: stats.confirme, icon: TrendingUp, color: '#8b5cf6' },
    { label: 'Membres', value: stats.membres, icon: Users, color: '#ec4899' },
  ];

  return (
    <AdminLayout>
      <div className="dashboard">
        <div className="page-header">
          <div>
            <h1>Dashboard</h1>
            <p>Bienvenue sur votre panel de gestion Elite Voyage CI.</p>
          </div>
        </div>

        <div className="stats-grid">
          {cards.map(({ label, value, icon: Icon, color }) => (
            <div className="stat-card" key={label}>
              <div className="stat-card-icon" style={{ background: `${color}20`, color }}>
                <Icon size={22} />
              </div>
              <div className="stat-card-info">
                <span className="stat-card-value">{value}</span>
                <span className="stat-card-label">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <div className="dashboard-section-header">
            <h2>Demandes recentes</h2>
            <a href="/demandes" className="dashboard-see-all">Voir tout</a>
          </div>
          <div className="recent-demandes">
            {recentDemandes.map(d => (
              <div key={d.id} className="recent-demande-item">
                <div className="recent-avatar">{d.nom?.[0]?.toUpperCase()}</div>
                <div className="recent-info">
                  <span className="recent-nom">{d.nom}</span>
                  <span className="recent-dest">{d.destination_nom} · {formatDate(d.date_depart)}</span>
                </div>
                <div className="recent-right">
                  <span
                    className="recent-statut"
                    style={{ background: `${statutColors[d.statut]}20`, color: statutColors[d.statut] }}
                  >
                    {d.statut.replace('_', ' ')}
                  </span>
                  <span className="recent-offre">{d.type_offre}</span>
                </div>
              </div>
            ))}
            {recentDemandes.length === 0 && (
              <div className="empty-recent">Aucune demande pour le moment.</div>
            )}
          </div>
        </div>

        <div className="dashboard-shortcuts">
          <a href="/destinations" className="dashboard-shortcut">
            <MapPin size={20} />
            Gerer les destinations
          </a>
          <a href="/demandes" className="dashboard-shortcut">
            <FileText size={20} />
            Voir les demandes
          </a>
          <a href="/membres" className="dashboard-shortcut">
            <Users size={20} />
            Voir les membres
          </a>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;