import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { validateRegisterForm, hasFormErrors } from '@/utils/validators';

export default function RegisterPage() {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();
  const npm = import.meta.env.VITE_NPM || '2327240083';

  const [values, setValues] = useState({
    nama: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      setErrors(validateRegisterForm(nextValues));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateRegisterForm(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    setTouched({
      nama: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;

    try {
      setSubmitting(true);
      await register({
        nama: values.nama.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
      });
      navigate('/login', {
        replace: true,
        state: {
          registeredMessage: 'Registrasi berhasil! Silakan masuk dengan akun Anda.',
        },
      });
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Registrasi gagal.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <div className="auth-npm-chip">NPM: {npm}</div>
        <h1>Registrasi Akun</h1>
        <p className="muted">Buat akun baru untuk mengakses sistem manajemen klinik.</p>
      </div>

      {serverError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="form-stack">
        <div className="form-group">
          <label htmlFor="nama">Nama Lengkap</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Contoh: Nico"
            value={values.nama}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.nama && errors.nama ? 'input-error' : ''}
          />
          {touched.nama && errors.nama && <span className="field-error">{errors.nama}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="nico@klinik.ac.id"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.email && errors.email ? 'input-error' : ''}
          />
          {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimal 6 karakter"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.password && errors.password ? 'input-error' : ''}
            />
            {touched.password && errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Konfirmasi Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Ulangi password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <span className="field-error">{errors.confirmPassword}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="role">Peran (Role)</label>
          <select id="role" name="role" value={values.role} onChange={handleChange}>
            <option value="user">User / Staf (Baca, Tambah, Edit)</option>
            <option value="admin">Admin (CRUD Lengkap + Hapus)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
          <UserPlus size={17} />
          <span>{submitting ? 'Mendaftarkan...' : 'Daftar Akun'}</span>
        </button>
      </form>

      <div className="auth-footer-link">
        Sudah memiliki akun? <Link to="/login">Masuk di sini</Link>
      </div>
    </div>
  );
}
