import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, PlusCircle, ShieldCheck, AlertCircle } from 'lucide-react';
import { getAllPasien } from '@/api/pasienApi';
import { getAllPoli } from '@/api/poliApi';
import { getApiErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({ pasienCount: 0, poliCount: 0 });
  const [recentPasien, setRecentPasien] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const [pasiens, polis] = await Promise.all([
          getAllPasien({ sort: 'nama' }),
          getAllPoli(),
        ]);
        if (!active) return;

        const pasienArr = Array.isArray(pasiens) ? pasiens : [];
        const poliArr = Array.isArray(polis) ? polis : [];

        setStats({
          pasienCount: pasienArr.length,
          poliCount: poliArr.length,
        });
        setRecentPasien(pasienArr.slice(0, 5));
      } catch (err) {
        if (active) setError(getApiErrorMessage(err, 'Gagal memuat ringkasan dashboard'));
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Dashboard Klinik</h1>
          <p className="muted">
            Selamat datang, <strong>{user?.nama || user?.email}</strong>. Akses saat ini:{' '}
            <strong>{isAdmin ? 'Admin (CRUD Lengkap + Hapus)' : 'User (Baca, Tambah, Edit)'}</strong>.
          </p>
        </div>
        <Link to="/pasien/tambah" className="btn btn-primary">
          <PlusCircle size={16} />
          <span>Tambah Pasien</span>
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon-teal">
            <Users size={22} />
          </div>
          <div>
            <div className="stat-label">Total Pasien</div>
            <div className="stat-value">{loading ? '...' : stats.pasienCount}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-blue">
            <Building2 size={22} />
          </div>
          <div>
            <div className="stat-label">Total Poli</div>
            <div className="stat-value">{loading ? '...' : stats.poliCount}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-amber">
            <ShieldCheck size={22} />
          </div>
          <div>
            <div className="stat-label">Hak Akses JWT</div>
            <div className="stat-value stat-value-sm">
              {isAdmin ? 'ADMIN' : (user?.role || 'USER').toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      <section className="card">
        <div className="card-header">
          <h2>Daftar Pasien Terbaru</h2>
          <Link to="/pasien" className="text-link">
            Lihat semua pasien &rarr;
          </Link>
        </div>

        {loading ? (
          <p className="muted">Memuat data pasien...</p>
        ) : recentPasien.length === 0 ? (
          <p className="muted">Belum ada data pasien di database.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No. RM</th>
                  <th>Nama</th>
                  <th>Umur</th>
                  <th>Gol. Darah</th>
                  <th>Kota</th>
                </tr>
              </thead>
              <tbody>
                {recentPasien.map((item) => (
                  <tr key={item._id}>
                    <td className="mono">{item.noRekamMedis}</td>
                    <td>
                      <Link to={`/pasien/${item._id}`} className="text-link">
                        {item.nama}
                      </Link>
                    </td>
                    <td>{item.umur} th</td>
                    <td>
                      <span className="blood-badge">{item.golonganDarah}</span>
                    </td>
                    <td>{item.alamat?.kota || '-'}</td>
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
