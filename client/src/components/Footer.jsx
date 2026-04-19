import { useApp } from '../context/AppContext';
import './Footer.css';

const Footer = () => {
  const { t } = useApp();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-elite">Elite</span>
          <span className="logo-voyage">Voyage</span>
          <span className="logo-ci">CI</span>
          <p>{t.footer.tagline}</p>
        </div>

        <div className="footer-links">
          <a href="#destinations">{t.nav.destinations}</a>
          <a href="#how">{t.nav.services}</a>
          <a href="#offers">{t.nav.about}</a>
        </div>

        <div className="footer-contact">
          <a href="https://wa.me/2250718320443" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <span>Grand-Bassam, Côte d'Ivoire</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Elite Voyage CI. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;