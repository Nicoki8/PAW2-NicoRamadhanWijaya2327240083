import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Eye, Pencil, Trash2, AlertCircle, Filter } from 'lucide-react';
import { getAllPasien, deletePasien } from '@/api/pasienApi';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';
import { GOLONGAN_DARAH_OPTIONS } from '@/utils/validators';

export default function PasienListPage() {
  const { isAdmin } = useAuth();
  const [pasiens, setPasiens] = useState([]);
  const [golonganDarah, setGolonganDarah] = useState('');
  const [sort, setSort] = useState('nama');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const fetchPasiens = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllPasien({ golonganDarah, sort });
      setPasiens(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Gagal mengambil daftar pasien'));
    } finally {
      setLoading(false);
    }
  }, [golonganDarah, sort]);

  useEffect(() => {
    fetchPasiens();
  }, [fetchPasiens]);

  const handleDelete = async (pasien) => {
    if (!isAdmin) return;
    const confirmed = window.confirm(
      `Yakin ingin menghapus pasien "${pasien.nama}" (${pasien.noRekamMedis})?`
    );
    if (!confirmed) return;

    try {
      setError('');
      setFeedback('');
      await deletePasien(pasien._id);
      setFeedback(`Pasien "${pasien.nama}" berhasil dihapus.`);
      await fetchPasiens();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Gagal menghapus pasien'));
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Data Pasien</h1>
          <p className="muted">Kelola rekam medis, alamat bersarang, dan rujukan poli pasien.</p>
        </div>
        <Link to="/pasien/tambah" className="btn btn-primary">
          <PlusCircle size={16} />
          <span>Tambah Pasien</span>
        </Link>
      </div>

      {feedback && <div className="alert alert-success">{feedback}</div>}

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <section className="card">
        <div className="filter-bar">
          <div className="filter-title">
            <Filter size={16} />
            <span>Filter &amp; Urutkan</span>
          </div>

          <div className="filter-controls">
            <div className="form-group-inline">
              <label htmlFor="filter-gol">Golongan Darah:</label>
              <select
                id="filter-gol"
                value={golonganDarah}
                onChange={(e) => setGolonganDarah(e.target.value)}
              >
                <option value="">Semua</option>
                {GOLONGAN_DARAH_OPTIONS.map((gol) => (
                  <option key={gol} value={gol}>
                    {gol}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group-inline">
              <label htmlFor="sort-field">Urutkan:</label>
              <select id="sort-field" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="nama">Nama (A-Z)</option>
                <option value="noRekamMedis">No Rekam Medis</option>
                <option value="umur">Umur</option>
                <option value="createdAt">Tanggal Daftar</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="muted">Memuat data pasien...</p>
        ) : pasiens.length === 0 ? (
          <p className="muted">Tidak ada data pasien yang sesuai filter.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No. RM</th>
                  <th>Nama Pasien</th>
                  <th>Umur</th>
                  <th>Gol. Darah</th>
                  <th>Alamat (Jalan &amp; Kota)</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pasiens.map((pasien) => (
                  <tr key={pasien._id}>
                    <td className="mono">{pasien.noRekamMedis}</td>
                    <td>
                      <strong>{pasien.nama}</strong>
                    </td>
                    <td>{pasien.umur} th</td>
                    <td>
                      <span className="blood-badge">{pasien.golonganDarah}</span>
                    </td>
                    <td>
                      {pasien.alamat?.jalan}, {pasien.alamat?.kota}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link to={`/pasien/${pasien._id}`} className="btn btn-outline-sm">
                          <Eye size={14} />
                          <span>Detail</span>
                        </Link>
                        <Link to={`/pasien/${pasien._id}/edit`} className="btn btn-outline-sm">
                          <Pencil size={14} />
                          <span>Edit</span>
                        </Link>
                        {isAdmin ? (
                          <button
                            type="button"
                            onClick={() => handleDelete(pasien)}
                            className="btn btn-danger-sm"
                          >
                            <Trash2 size={14} />
                            <span>Hapus</span>
                          </button>
                        ) : (
                          <span className="admin-only-note" title="Hapus khusus role Admin">
                            Hapus: Admin
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
