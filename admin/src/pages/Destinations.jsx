import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getDestinations, createDestination, updateDestination, deleteDestination, uploadImage } from '../services/api';
import { Plus, Pencil, Trash2, X, Upload } from 'lucide-react';
import './Destinations.css';

const empty = { nom: '', image_url: '', description: '', description_en: '', prix_autonome: '', prix_accompagnement: '', actif: true, images: [] };

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => getDestinations().then(r => setDestinations(r.data)).catch(console.error);
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (d) => {
    setEditing(d);
    setForm({
      nom: d.nom,
      image_url: d.image_url || '',
      description: d.description || '',
      description_en: d.description_en || '',
      prix_autonome: d.offres?.find(o => o.type === 'autonome')?.prix || '',
      prix_accompagnement: d.offres?.find(o => o.type === 'accompagnement')?.prix || '',
      actif: d.actif,
      images: d.images || [],
    });
    setModal(true);
  };

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (form.images.length >= 3) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await uploadImage(formData);
      const newImages = [...form.images, res.data.url];
      setForm(prev => ({ ...prev, images: newImages, image_url: newImages[0] }));
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    const newImages = form.images.filter((_, i) => i !== index);
    setForm(prev => ({ ...prev, images: newImages, image_url: newImages[0] || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) {
        await updateDestination(editing.id, form);
      } else {
        await createDestination(form);
      }
      setModal(false);
      load();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette destination ?')) return;
    await deleteDestination(id);
    load();
  };

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="page-header">
          <div>
            <h1>Destinations</h1>
            <p>Gerez vos destinations et leurs prix.</p>
          </div>
          <button className="admin-btn-primary" onClick={openCreate}>
            <Plus size={16} />
            Ajouter
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Destination</th>
                <th>Images</th>
                <th>Autonome</th>
                <th>Accompagnement</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map(d => (
                <tr key={d.id}>
                  <td>
                    <div className="dest-name">
                      {d.image_url && <img src={d.image_url} alt={d.nom} className="dest-thumb" />}
                      <span>{d.nom}</span>
                    </div>
                  </td>
                  <td><span className="images-count">{(d.images || []).length} / 3</span></td>
                  <td>{d.offres?.find(o => o.type === 'autonome')?.prix?.toLocaleString()} FCFA</td>
                  <td>{d.offres?.find(o => o.type === 'accompagnement')?.prix?.toLocaleString()} FCFA</td>
                  <td>
                    <span className={`badge ${d.actif ? 'badge-green' : 'badge-gray'}`}>
                      {d.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="action-btn" onClick={() => openEdit(d)}><Pencil size={14} /></button>
                      <button className="action-btn action-delete" onClick={() => handleDelete(d.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="admin-modal-overlay" onClick={() => setModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>{editing ? 'Modifier' : 'Nouvelle destination'}</h2>
              <button className="modal-close" onClick={() => setModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-form-group">
                <label>Nom</label>
                <input name="nom" value={form.nom} onChange={handleChange} required placeholder="Ex: Bouake" />
              </div>

              <div className="admin-form-group">
                <label>Images ({form.images.length}/3)</label>
                <div className="images-grid">
                  {form.images.map((url, index) => (
                    <div key={index} className="image-preview-item">
                      <img src={url} alt={`image ${index + 1}`} />
                      {index === 0 && <span className="image-main-badge">Principale</span>}
                      <button type="button" className="image-remove" onClick={() => removeImage(index)}>
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  {form.images.length < 3 && (
                    <label className="upload-add-btn" htmlFor="image-input">
                      <Upload size={20} />
                      <span>{uploading ? 'Envoi...' : 'Ajouter'}</span>
                    </label>
                  )}
                </div>
                <input
                  id="image-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  disabled={uploading || form.images.length >= 3}
                />
                <span className="upload-hint">JPG, PNG, WEBP — max 5MB — La 1ere image est la principale</span>
              </div>

              <div className="admin-form-group">
                <label>Description (FR)</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Description de la destination..." />
              </div>

              <div className="admin-form-group">
                <label>Description (EN)</label>
                <textarea name="description_en" value={form.description_en} onChange={handleChange} rows={3} placeholder="Description of the destination in English..." />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Prix Autonome (FCFA)</label>
                  <input type="number" name="prix_autonome" value={form.prix_autonome} onChange={handleChange} required placeholder="45000" />
                </div>
                <div className="admin-form-group">
                  <label>Prix Accompagnement (FCFA)</label>
                  <input type="number" name="prix_accompagnement" value={form.prix_accompagnement} onChange={handleChange} required placeholder="85000" />
                </div>
              </div>

              {editing && (
                <div className="admin-form-check">
                  <input type="checkbox" name="actif" id="actif" checked={form.actif} onChange={handleChange} />
                  <label htmlFor="actif">Destination active</label>
                </div>
              )}

              <button type="submit" className="admin-btn-primary" disabled={loading || uploading}>
                {loading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Destinations;