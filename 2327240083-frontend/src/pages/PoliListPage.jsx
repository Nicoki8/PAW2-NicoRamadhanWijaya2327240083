import { useEffect, useState } from 'react';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import { getAllPoli, createPoli, deletePoli } from '@/api/poliApi';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';
import { validatePoliForm, hasFormErrors } from '@/utils/validators';

export default function PoliListPage() {
  const { isAdmin } = useAuth();
  const [polis, setPolis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [formValues, setFormValues] = useState({ kode: '', nama: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchPolis = async () => {
    try {
      setLoading(true);
      setLoadError('');
      const data = await getAllPoli();
      setPolis(Array.isArray(data) ? data : []);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Gagal mengambil data poli'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolis();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === 'kode' ? value.toUpperCase() : value;
    setFormValues((prev) => ({ ...prev, [name]: nextValue }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validatePoliForm(formValues);
    setFormErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;

    try {
      setSubmitting(true);
      await createPoli({
        kode: formValues.kode.trim().toUpperCase(),
        nama: formValues.nama.trim(),
      });
      setFormValues({ kode: '', nama: '' });
      await fetchPolis();
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, 'Gagal menambahkan poli'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (poli) => {
    if (!window.confirm(`Hapus poli ${poli.kode} - ${poli.nama}?`)) return;
    try {
      await deletePoli(poli._id);
      await fetchPolis();
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Gagal menghapus poli'));
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Manajemen Data Poli</h1>
          <p className="muted">Daftar poliklinik yang tersedia dari API backend.</p>
        </div>
      </div>

      <section className="card">
        <h2>Tambah Poli Baru</h2>
        {submitError && (
          <div className="alert alert-error">
            <AlertCircle size={18} />
            <span>{submitError}</span>
          </div>
        )}
        <form onSubmit={handleCreate} noValidate className="inline-form">
          <div className="form-group">
            <label htmlFor="kode">Kode Poli *</label>
            <input
              id="kode"
              name="kode"
              type="text"
              placeholder="Contoh: POLI-UMUM"
              value={formValues.kode}
              onChange={handleChange}
              className={formErrors.kode ? 'input-error' : ''}
            />
            {formErrors.kode && <span className="field-error">{formErrors.kode}</span>}
          </div>

          <div className="form-group flex-1">
            <label htmlFor="nama">Nama Poli *</label>
            <input
              id="nama"
              name="nama"
              type="text"
              placeholder="Contoh: Poli Umum"
              value={formValues.nama}
              onChange={handleChange}
              className={formErrors.nama ? 'input-error' : ''}
            />
            {formErrors.nama && <span className="field-error">{formErrors.nama}</span>}
          </div>

          <div className="inline-form-action">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Plus size={16} />
              <span>{submitting ? 'Menambah...' : 'Tambah Poli'}</span>
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Daftar Poli</h2>
        {loadError && (
          <div className="alert alert-error">
            <AlertCircle size={18} />
            <span>{loadError}</span>
          </div>
        )}

        {loading ? (
          <p className="muted">Memuat data poli...</p>
        ) : polis.length === 0 ? (
          <p className="muted">Belum ada data poli.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Kode</th>
                  <th>Nama Poli</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {polis.map((poli, idx) => (
                  <tr key={poli._id}>
                    <td>{idx + 1}</td>
                    <td className="mono">{poli.kode}</td>
                    <td>{poli.nama}</td>
                    <td>
                      {isAdmin ? (
                        <button
                          type="button"
                          onClick={() => handleDelete(poli)}
                          className="btn btn-danger-sm"
                        >
                          <Trash2 size={14} />
                          <span>Hapus</span>
                        </button>
                      ) : (
                        <span className="muted-sm">Hapus khusus Admin</span>
                      )}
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
