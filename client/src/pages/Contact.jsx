import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const { t } = useApp();
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Bonjour Elite Voyage CI,\n\nNom: ${form.nom}\nEmail: ${form.email}\nTelephone: ${form.telephone}\n\nMessage:\n${form.message}`
    );
    window.open(`https://wa.me/2250718320443?text=${message}`, '_blank');
    setSent(true);
    setForm({ nom: '', email: '', telephone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <span className="section-tag">{t.nav.contact}</span>
          <h1 className="section-title">Contactez-nous</h1>
          <p className="section-subtitle">Une question ? Un projet de voyage ? Nous sommes là pour vous aider.</p>
        </div>
      </div>

      <div className="container contact-content">
        <div className="contact-info">
          <div className="contact-info-card">
            <div className="contact-info-icon"><MapPin size={22} /></div>
            <div>
              <h3>Adresse</h3>
              <p>Grand-Bassam, Côte d'Ivoire</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon"><Phone size={22} /></div>
            <div>
              <h3>WhatsApp</h3>
              <p>+225 07 18 32 04 43</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon"><Mail size={22} /></div>
            <div>
              <h3>Email</h3>
              <a href="mailto:elitevoyageci514@gmail.com">elitevoyageci514@gmail.com</a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon"><Clock size={22} /></div>
            <div>
              <h3>Disponibilité</h3>
              <p>Lun - Sam : 8h - 20h</p>
              <p>Réponse sous 24h</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          <h2>Envoyez-nous un message</h2>
          <p>Remplissez le formulaire — nous vous répondrons via WhatsApp.</p>

          {sent && (
            <div className="contact-success">
              Message envoyé ! Nous vous répondrons bientôt sur WhatsApp.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group full">
              <label>{t.form.nom}</label>
              <input type="text" name="nom" value={form.nom} onChange={handleChange} required placeholder="Jean Kouassi" />
            </div>
            <div className="form-row">
              <div className="form-group full">
                <label>{t.form.email}</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jean@email.com" />
              </div>
              <div className="form-group full">
                <label>{t.form.telephone}</label>
                <input type="tel" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+225 07 00 00 00 00" />
              </div>
            </div>
            <div className="form-group full">
              <label>Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Votre message..." />
            </div>
            <button type="submit" className="btn-primary contact-submit">
              Envoyer via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;