import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { forgotPassword } from '../services/api';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const { t } = useApp();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.classList.add('hide-navbar');
    return () => document.body.classList.remove('hide-navbar');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      const code = err.response?.data?.code;
      if (code === 'EMAIL_NOT_FOUND') {
        setError('Aucun compte trouvé avec cet email.');
      } else {
        setError('Erreur serveur. Réessayez.');
      }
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
          <h2>Réinitialisez votre mot de passe.</h2>
          <p>Entrez votre email et nous vous enverrons un lien de réinitialisation.</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <h1>Mot de passe oublié</h1>
          <p className="auth-sub">Entrez votre adresse email.</p>

          {error && <div className="auth-error">{error}</div>}

          {success ? (
            <div className="forgot-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00704A" width="48" height="48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p>Un email de réinitialisation a été envoyé à <strong>{email}</strong>. Vérifiez votre boite mail.</p>
              <a href="/login" className="btn-primary auth-submit" style={{ textAlign: 'center' }}>
                Retour à la connexion
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group full">
                <label>{t.form.email}</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="jean@email.com"
                />
              </div>
              <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                {loading ? '...' : 'Envoyer'}
              </button>
            </form>
          )}

          <p className="auth-switch">
            <a href="/login">{t.nav.login}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;