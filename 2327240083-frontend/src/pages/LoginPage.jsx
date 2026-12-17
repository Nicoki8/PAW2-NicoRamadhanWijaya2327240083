import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { validateLoginForm, hasFormErrors } from '@/utils/validators';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const npm = import.meta.env.VITE_NPM || '2327240083';

  const [values, setValues] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || '/';
  const successNotice = location.state?.registeredMessage || '';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateLoginForm(values);
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;

    try {
      setSubmitting(true);
      await login({
        email: values.email.trim(),
        password: values.password,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Login gagal. Periksa email dan password Anda.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <div className="auth-npm-chip">NPM: {npm}</div>
        <h1>Masuk ke Sistem Klinik</h1>
        <p className="muted">Gunakan akun Anda untuk mengakses data Poli dan Pasien.</p>
      </div>

      {successNotice && <div className="alert alert-success">{successNotice}</div>}

      {serverError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="form-stack">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="nico@klinik.ac.id"
            value={values.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
            autoComplete="email"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Masukkan password"
            value={values.password}
            onChange={handleChange}
            className={errors.password ? 'input-error' : ''}
            autoComplete="current-password"
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
          <LogIn size={17} />
          <span>{submitting ? 'Memproses...' : 'Masuk'}</span>
        </button>
      </form>

      <div className="auth-footer-link">
        Belum punya akun? <Link to="/register">Daftar sekarang</Link>
      </div>
    </div>
  );
}
