import { NavLink, useNavigate } from 'react-router-dom';
import { Activity, LogOut, ShieldCheck, User as UserIcon, Building2, Users, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const npm = import.meta.env.VITE_NPM || '2327240083';
  const appName = import.meta.env.VITE_APP_NAME || 'Sistem Informasi Klinik';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-left">
          <NavLink to="/" className="brand">
            <span className="brand-icon">
              <Activity size={20} />
            </span>
            <span className="brand-text">{appName}</span>
          </NavLink>

          <nav className="nav-links" aria-label="Navigasi utama">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/pasien" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Users size={16} />
              <span>Pasien</span>
            </NavLink>
            <NavLink to="/poli" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Building2 size={16} />
              <span>Poli</span>
            </NavLink>
          </nav>
        </div>

        <div className="navbar-right">
          <span className="npm-badge" title="Nomor Pokok Mahasiswa">
            NPM: {npm}
          </span>

          {user && (
            <div className="user-pill">
              <span className={`role-badge ${isAdmin ? 'role-admin' : 'role-user'}`}>
                {isAdmin ? <ShieldCheck size={13} /> : <UserIcon size={13} />}
                <span>{(user.role || 'user').toUpperCase()}</span>
              </span>
              <span className="user-name">{user.nama || user.email}</span>
            </div>
          )}

          <button type="button" onClick={handleLogout} className="btn btn-outline-sm">
            <LogOut size={15} />
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
