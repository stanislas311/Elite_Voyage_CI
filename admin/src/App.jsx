import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AdminProvider } from './context/AdminContext';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import Destinations from './pages/Destinations';
import Demandes from './pages/Demandes';
import Membres from './pages/Membres';
import './index.css';

const App = () => {
  return (
    <AdminProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/demandes" element={<Demandes />} />
          <Route path="/membres" element={<Membres />} />
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
};

export default App;