import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getMembres } from '../services/api';
import './Membres.css';

const Membres = () => {
  const [membres, setMembres] = useState([]);

  useEffect(() => {
    getMembres().then(r => setMembres(r.data)).catch(console.error);
  }, []);

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="page-header">
          <div>
            <h1>Membres</h1>
            <p>{membres.length} membre{membres.length > 1 ? 's' : ''} inscrit{membres.length > 1 ? 's' : ''}.</p>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Telephone</th>
                <th>Inscription</th>
              </tr>
            </thead>
            <tbody>
              {membres.map(m => (
                <tr key={m.id}>
                  <td>
                    <div className="membre-name">
                      <div className="membre-avatar">{m.nom?.[0]?.toUpperCase()}</div>
                      <span>{m.nom}</span>
                    </div>
                  </td>
                  <td>{m.email}</td>
                  <td>{m.telephone || '-'}</td>
                  <td>{new Date(m.created_at).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Membres;