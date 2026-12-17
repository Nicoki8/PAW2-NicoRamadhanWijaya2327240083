import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import PoliListPage from '@/pages/PoliListPage';
import PasienListPage from '@/pages/PasienListPage';
import PasienDetailPage from '@/pages/PasienDetailPage';
import PasienCreatePage from '@/pages/PasienCreatePage';
import PasienEditPage from '@/pages/PasienEditPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Route Publik: Login & Register */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Route Terproteksi (Wajib Login JWT) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/poli" element={<PoliListPage />} />
              <Route path="/pasien" element={<PasienListPage />} />
              <Route path="/pasien/tambah" element={<PasienCreatePage />} />
              <Route path="/pasien/:id" element={<PasienDetailPage />} />
              <Route path="/pasien/:id/edit" element={<PasienEditPage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
