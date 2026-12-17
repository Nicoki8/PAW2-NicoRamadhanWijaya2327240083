import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import PasienForm from '@/components/PasienForm';
import { getPasienById, updatePasien } from '@/api/pasienApi';
import { getApiErrorMessage } from '@/api/axiosInstance';

export default function PasienEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const data = await getPasienById(id);
        if (active) setInitialData(data);
      } catch (err) {
        if (active) setLoadError(getApiErrorMessage(err, 'Gagal memuat data pasien'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      setServerError('');
      await updatePasien(id, payload);
      navigate(`/pasien/${id}`, { replace: true });
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Gagal memperbarui data pasien'));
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
          <h1>Edit Data Pasien</h1>
          <p className="muted">Perbarui informasi pasien termasuk alamat (jalan &amp; kota).</p>
        </div>
      </div>

      {loadError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{loadError}</span>
        </div>
      )}

      <div className="card">
        {loading ? (
          <p className="muted">Memuat formulir edit...</p>
        ) : (
          initialData && (
            <PasienForm
              initialData={initialData}
              onSubmit={handleSubmit}
              submitLabel="Perbarui Data Pasien"
              submitting={submitting}
              serverError={serverError}
            />
          )
        )}
      </div>
    </div>
  );
}
