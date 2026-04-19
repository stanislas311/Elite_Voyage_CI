import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Eye, EyeOff } from 'lucide-react';
import api from '../services/api';
import './Profile.css';

const PasswordInput = ({ name, value, onChange, placeholder, label }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="form-group full">
      <label>{label}</label>
      <div className="password-wrap">
        <input
          type={show ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          required
          placeholder={placeholder}
        />
        <button type="button" className="password-eye" onClick={() => setShow(!show)}>
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
};

const Profile = () => {
  const { t, user, login, logout } = useApp();
  const [form, setForm] = useState({ nom: '', email: '', telephone: '' });
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { window.location.href = '/login'; return; }
    setForm({ nom: user.nom || '', email: user.email || '', telephone: user.telephone || '' });
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePwChange = (e) => setPasswords({ ...passwords, [e.target.name]: e.target.value });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      const res = await api.put('/membres/profile', form);
      login(res.data.membre, localStorage.getItem('token'));
      setSuccess('Profil mis à jour avec succès.');
    } catch (err) {
      setError('Erreur lors de la mise à jour.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (passwords.newPass !== passwords.confirm) {
      setError(t.auth.password_mismatch);
      return;
    }
    setPwLoading(true);
    try {
      await api.put('/membres/password', {
        currentPassword: passwords.current,
        newPassword: passwords.newPass,
      });
      setSuccess('Mot de passe modifié avec succès.');
      setPasswords({ current: '', newPass: '', confirm: '' });
    } catch (err) {
      const code = err.response?.data?.code;
      setError(code === 'INVALID_CREDENTIALS' ? 'Mot de passe actuel incorrect.' : 'Erreur serveur.');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">{user?.nom?.[0]?.toUpperCase()}</div>
          <div>
            <h1>{user?.nom}</h1>
            <p>{user?.email}</p>
          </div>
        </div>

        {success && <div className="profile-success">{success}</div>}
        {error && <div className="auth-error">{error}</div>}

        <div className="profile-sections">
          <div className="profile-card">
            <h2>Informations personnelles</h2>
            <form onSubmit={handleUpdateProfile} className="auth-form">
              <div className="form-group full">
                <label>{t.form.nom}</label>
                <input type="text" name="nom" value={form.nom} onChange={handleChange} required />
              </div>
              <div className="form-group full">
                <label>{t.form.email}</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group full">
                <label>{t.form.telephone}</label>
                <input type="tel" name="telephone" value={form.telephone} onChange={handleChange} />
              </div>
              <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                {loading ? '...' : 'Enregistrer'}
              </button>
            </form>
          </div>

          <div className="profile-card">
            <h2>Changer le mot de passe</h2>
            <form onSubmit={handleChangePassword} className="auth-form">
              <PasswordInput name="current" value={passwords.current} onChange={handlePwChange} placeholder="••••••••" label="Mot de passe actuel" />
              <PasswordInput name="newPass" value={passwords.newPass} onChange={handlePwChange} placeholder="••••••••" label={t.auth.password} />
              <PasswordInput name="confirm" value={passwords.confirm} onChange={handlePwChange} placeholder="••••••••" label={t.auth.confirm_password} />
              <button type="submit" className="btn-primary auth-submit" disabled={pwLoading}>
                {pwLoading ? '...' : 'Changer le mot de passe'}
              </button>
            </form>
          </div>
        </div>

        <button className="profile-logout" onClick={logout}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="16" height="16" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Déconnexion
        </button>
      </div>
    </div>
  );
};

export default Profile;