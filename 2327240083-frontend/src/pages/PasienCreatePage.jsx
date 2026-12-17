import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PasienForm from '@/components/PasienForm';
import { createPasien } from '@/api/pasienApi';
import { getApiErrorMessage } from '@/api/axiosInstance';

export default function PasienCreatePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      setServerError('');
      await createPasien(payload);
      navigate('/pasien', { replace: true });
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Gagal menyimpan data pasien'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <Link to="/pasien" className="back-link">
            <ArrowLeft size={16} />
            <span>Kembali ke Daftar Pasien</span>
          </Link>
          <h1>Tambah Pasien Baru</h1>
          <p className="muted">
            Formulir pendaftaran pasien dengan validasi sisi klien dan state bersarang.
          </p>
        </div>
      </div>

      <div className="card">
        <PasienForm
          onSubmit={handleSubmit}
          submitLabel="Simpan Pasien"
          submitting={submitting}
          serverError={serverError}
        />
      </div>
    </div>
  );
}
