import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { registerMembre } from '../services/api';
import './Register.css';

const Register = () => {
  const { t, login } = useApp();
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.classList.add('hide-navbar');
    return () => document.body.classList.remove('hide-navbar');
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError(t.auth.password_mismatch || 'Les mots de passe ne correspondent pas');
      return;
    }
    setLoading(true);
    try {
      const res = await registerMembre({ nom: form.nom, email: form.email, telephone: form.telephone, password: form.password });
      login(res.data.membre, res.data.token);
      window.location.href = '/';
    } catch (err) {
      const code = err.response?.data?.code;
      setError(code === 'EMAIL_EXISTS' ? t.auth.email_exists : t.auth.server_error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <a href="/" className="navbar-logo">
            <span className="logo-elite">Elite</span>
            <span className="logo-voyage">Voyage</span>
            <span className="logo-ci">CI</span>
          </a>
          <h2>{t.auth.register_left_title}</h2>
          <p>{t.auth.register_left_sub}</p>
          <div className="auth-decoration">
            <img src="https://www.sportsexperts.ca/media/3d98f698-dff0-496b-b875-212e86c5675c/0XO_0A/Categories/Plein%20_air/SS26/00-260326-12-header-lifestyle-activites-plein-air-assets/header-plein-air-voyage.jpg?mw=2200&sh=90d89" alt="voyage" />
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <h1>{t.auth.register_title}</h1>
          <p className="auth-sub">{t.auth.register_sub}</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group full">
              <label>{t.form.nom}</label>
              <input type="text" name="nom" value={form.nom} onChange={handleChange} required placeholder="Jean Kouassi" />
            </div>
            <div className="form-group full">
              <label>{t.form.email}</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jean@email.com" />
            </div>
            <div className="form-group full">
              <label>{t.form.telephone}</label>
              <input type="tel" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+225 07 00 00 00 00" />
            </div>
            <div className="form-group full">
              <label>{t.auth.password}</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" />
            </div>
            <div className="form-group full">
              <label>{t.auth.confirm_password}</label>
              <input type="password" name="confirm" value={form.confirm} onChange={handleChange} required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? '...' : t.auth.register_title}
            </button>
          </form>

          <p className="auth-switch">
            {t.auth.has_account}{' '}
            <a href="/login">{t.nav.login}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;