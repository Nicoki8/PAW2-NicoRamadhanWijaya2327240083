import { Outlet } from 'react-router-dom';
import { Activity } from 'lucide-react';
import Footer from '@/components/Footer';

export default function AuthLayout() {
  const npm = import.meta.env.VITE_NPM || '2327240083';
  const appName = import.meta.env.VITE_APP_NAME || 'Sistem Informasi Klinik PAW II';

  return (
    <div className="auth-shell">
      <header className="auth-topbar">
        <div className="container auth-topbar-inner">
          <div className="brand">
            <span className="brand-icon">
              <Activity size={20} />
            </span>
            <span className="brand-text">{appName}</span>
          </div>
          <span className="npm-badge">NPM: {npm}</span>
        </div>
      </header>

      <main className="auth-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
