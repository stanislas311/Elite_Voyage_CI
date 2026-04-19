import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { loginMembre } from '../services/api';
import './Login.css';

const Login = () => {
  const { t, login } = useApp();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.classList.add('hide-navbar');
    return () => document.body.classList.remove('hide-navbar');
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await loginMembre(form);
      login(res.data.membre, res.data.token);
      window.location.href = '/';
    } catch (err) {
      const code = err.response?.data?.code;
       setError(code === 'INVALID_CREDENTIALS' ? t.auth.invalid_credentials : t.auth.server_error);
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
          <h2>{t.auth.login_left_title}</h2>
          <p>{t.auth.login_left_sub}</p>
          <div className="auth-decoration">
            <img src="https://www.goafricaonline.com/media/cache/resolve/w1200/uploads/media/cms/0005/81/67a1096c48d74-agence-de-voyage-specialisee-en-tourisme-d-affaires-en-cote-d-ivoire.jpg" alt="voyage" />
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <h1>{t.auth.login_title}</h1>
          <p className="auth-sub">{t.auth.login_sub}</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group full">
              <label>{t.form.email}</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jean@email.com" />
            </div>
            <div className="form-group full">
              <label>{t.auth.password}</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" />
            </div>
            <a href="/forgot-password" className="auth-forgot">{t.auth.forgot}</a>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? '...' : t.auth.login_title}
            </button>
          </form>

          <p className="auth-switch">
            {t.auth.no_account}{' '}
            <a href="/register">{t.nav.register}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;