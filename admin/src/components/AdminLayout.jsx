import { useAdmin } from '../context/AdminContext';
import Sidebar from './Sidebar';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
  const { admin } = useAdmin();

  if (!admin) {
    window.location.href = '/';
    return null;
  }

  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;