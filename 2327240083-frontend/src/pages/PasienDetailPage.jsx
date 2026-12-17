import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, AlertCircle } from 'lucide-react';
import { getPasienById, deletePasien } from '@/api/pasienApi';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function PasienDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [pasien, setPasien] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const data = await getPasienById(id);
        if (active) setPasien(data);
      } catch (err) {
        if (active) setError(getApiErrorMessage(err, 'Gagal memuat detail pasien'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!isAdmin || !pasien) return;
    if (!window.confirm(`Hapus permanen pasien "${pasien.nama}"?`)) return;

    try {
      await deletePasien(pasien._id);
      navigate('/pasien', { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Gagal menghapus pasien'));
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
          <h1>Detail Data Pasien</h1>
        </div>

        {pasien && (
          <div className="action-buttons">
            <Link to={`/pasien/${pasien._id}/edit`} className="btn btn-primary">
              <Pencil size={15} />
              <span>Edit Pasien</span>
            </Link>
            {isAdmin && (
              <button type="button" onClick={handleDelete} className="btn btn-danger">
                <Trash2 size={15} />
                <span>Hapus (Admin)</span>
              </button>
            )}
          </div>
        )}
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="card">
          <p className="muted">Memuat detail pasien...</p>
        </div>
      ) : (
        pasien && (
          <div className="card">
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">No Rekam Medis</span>
                <span className="detail-value mono">{pasien.noRekamMedis}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Nama Lengkap</span>
                <span className="detail-value">{pasien.nama}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Umur</span>
                <span className="detail-value">{pasien.umur} tahun</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Golongan Darah</span>
                <span className="detail-value">
                  <span className="blood-badge">{pasien.golonganDarah}</span>
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Alamat Jalan (alamat.jalan)</span>
                <span className="detail-value">{pasien.alamat?.jalan || '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Kota (alamat.kota)</span>
                <span className="detail-value">{pasien.alamat?.kota || '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Poli Tujuan (Populate)</span>
                <span className="detail-value">
                  {pasien.poliId
                    ? `${pasien.poliId.kode} - ${pasien.poliId.nama}`
                    : '-'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Tanggal Terdaftar</span>
                <span className="detail-value">
                  {pasien.createdAt
                    ? new Date(pasien.createdAt).toLocaleString('id-ID')
                    : '-'}
                </span>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
