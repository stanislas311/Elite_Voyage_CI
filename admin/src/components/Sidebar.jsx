import { useAdmin } from '../context/AdminContext';
import { useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, MapPin, FileText, Users, LogOut } from 'lucide-react';
import './Sidebar.css';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/destinations', label: 'Destinations', icon: MapPin },
  { href: '/demandes', label: 'Demandes', icon: FileText },
  { href: '/membres', label: 'Membres', icon: Users },
];

const Sidebar = () => {
  const { admin, logout } = useAdmin();
  const location = useLocation();
  const path = location.pathname;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-elite">Elite</span>
        <span className="logo-voyage">Voyage</span>
        <span className="logo-ci">CI</span>
      </div>

      <nav className="sidebar-nav">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            to={href}
            className={`sidebar-link ${path === href ? 'active' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-admin">
          <div className="sidebar-avatar">
            {admin?.email?.[0]?.toUpperCase()}
          </div>
          <div className="sidebar-admin-info">
            <span className="sidebar-admin-label">Admin</span>
            <span className="sidebar-admin-email">{admin?.email}</span>
          </div>
        </div>

        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;