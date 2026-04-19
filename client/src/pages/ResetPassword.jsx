import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { resetPassword } from '../services/api';
import './ResetPassword.css';

const ResetPassword = () => {
  const { t } = useApp();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const token = new URLSearchParams(window.location.search).get('token');

  useEffect(() => {
    document.body.classList.add('hide-navbar');
    return () => document.body.classList.remove('hide-navbar');
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError(t.auth.password_mismatch);
      return;
    }
    setLoading(true);
    try {
      await resetPassword({ token, newPassword: form.password });
      setSuccess(true);
    } catch (err) {
      setError('Lien invalide ou expiré. Recommencez.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-right" style={{ width: '100%' }}>
          <div className="auth-form-wrap">
            <h1>Lien invalide</h1>
            <p className="auth-sub">Ce lien de réinitialisation est invalide.</p>
            <a href="/forgot-password" className="btn-primary auth-submit">Recommencer</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <a href="/" className="navbar-logo">
            <span className="logo-elite">Elite</span>
            <span className="logo-voyage">Voyage</span>
            <span className="logo-ci">CI</span>
          </a>
          <h2>Nouveau mot de passe.</h2>
          <p>Choisissez un mot de passe sécurisé pour votre compte.</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <h1>Nouveau mot de passe</h1>
          <p className="auth-sub">Choisissez un mot de passe sécurisé.</p>

          {error && <div className="auth-error">{error}</div>}

          {success ? (
            <div className="forgot-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00704A" width="48" height="48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p>Mot de passe réinitialisé avec succès !</p>
              <a href="/login" className="btn-primary auth-submit">Se connecter</a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group full">
                <label>{t.auth.password}</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                />
              </div>
              <div className="form-group full">
                <label>{t.auth.confirm_password}</label>
                <input
                  type="password"
                  name="confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                {loading ? '...' : 'Réinitialiser'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;