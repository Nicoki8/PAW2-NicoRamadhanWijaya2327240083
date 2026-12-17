import { useEffect, useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';
import { getAllPoli } from '@/api/poliApi';
import { getApiErrorMessage } from '@/api/axiosInstance';
import {
  GOLONGAN_DARAH_OPTIONS,
  validatePasienForm,
  hasFormErrors,
} from '@/utils/validators';

const EMPTY_FORM = {
  noRekamMedis: '',
  nama: '',
  umur: '',
  golonganDarah: '',
  alamat: {
    jalan: '',
    kota: '',
  },
  poliId: '',
};

export default function PasienForm({
  initialData = null,
  onSubmit,
  submitLabel = 'Simpan Data Pasien',
  submitting = false,
  serverError = '',
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [polis, setPolis] = useState([]);
  const [poliLoading, setPoliLoading] = useState(true);
  const [poliError, setPoliError] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        noRekamMedis: initialData.noRekamMedis || '',
        nama: initialData.nama || '',
        umur: initialData.umur ?? '',
        golonganDarah: initialData.golonganDarah || '',
        alamat: {
          jalan: initialData.alamat?.jalan || '',
          kota: initialData.alamat?.kota || '',
        },
        poliId:
          typeof initialData.poliId === 'object'
            ? initialData.poliId?._id || ''
            : initialData.poliId || '',
      });
    }
  }, [initialData]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setPoliLoading(true);
        const data = await getAllPoli();
        if (active) setPolis(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) setPoliError(getApiErrorMessage(err, 'Gagal memuat daftar poli'));
      } finally {
        if (active) setPoliLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleRootChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    setFormData(next);
    if (touched[name]) {
      setErrors(validatePasienForm(next));
    }
  };

  // Handler khusus nested state: alamat.jalan dan alamat.kota
  const handleAlamatChange = (e) => {
    const { name, value } = e.target;
    const next = {
      ...formData,
      alamat: {
        ...formData.alamat,
        [name]: value,
      },
    };
    setFormData(next);
    if (touched[`alamat.${name}`]) {
      setErrors(validatePasienForm(next));
    }
  };

  const handleBlur = (fieldKey) => {
    setTouched((prev) => ({ ...prev, [fieldKey]: true }));
    setErrors(validatePasienForm(formData));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      noRekamMedis: true,
      nama: true,
      umur: true,
      golonganDarah: true,
      'alamat.jalan': true,
      'alamat.kota': true,
      poliId: true,
    });

    const validationErrors = validatePasienForm(formData);
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;

    onSubmit({
      noRekamMedis: formData.noRekamMedis.trim(),
      nama: formData.nama.trim(),
      umur: Number(formData.umur),
      golonganDarah: formData.golonganDarah.trim(),
      alamat: {
        jalan: formData.alamat.jalan.trim(),
        kota: formData.alamat.kota.trim(),
      },
      poliId: formData.poliId,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="form-stack">
      {serverError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{serverError}</span>
        </div>
      )}

      {poliError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{poliError}</span>
        </div>
      )}

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="noRekamMedis">No Rekam Medis *</label>
          <input
            id="noRekamMedis"
            name="noRekamMedis"
            type="text"
            placeholder="Contoh: RM-001"
            value={formData.noRekamMedis}
            onChange={handleRootChange}
            onBlur={() => handleBlur('noRekamMedis')}
            className={touched.noRekamMedis && errors.noRekamMedis ? 'input-error' : ''}
          />
          {touched.noRekamMedis && errors.noRekamMedis && (
            <span className="field-error">{errors.noRekamMedis}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="nama">Nama Pasien *</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="Nama lengkap pasien"
            value={formData.nama}
            onChange={handleRootChange}
            onBlur={() => handleBlur('nama')}
            className={touched.nama && errors.nama ? 'input-error' : ''}
          />
          {touched.nama && errors.nama && <span className="field-error">{errors.nama}</span>}
        </div>
      </div>

      <div className="form-row-3">
        <div className="form-group">
          <label htmlFor="umur">Umur (tahun) *</label>
          <input
            id="umur"
            name="umur"
            type="number"
            min="0"
            placeholder="0"
            value={formData.umur}
            onChange={handleRootChange}
            onBlur={() => handleBlur('umur')}
            className={touched.umur && errors.umur ? 'input-error' : ''}
          />
          {touched.umur && errors.umur && <span className="field-error">{errors.umur}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="golonganDarah">Golongan Darah *</label>
          <select
            id="golonganDarah"
            name="golonganDarah"
            value={formData.golonganDarah}
            onChange={handleRootChange}
            onBlur={() => handleBlur('golonganDarah')}
            className={touched.golonganDarah && errors.golonganDarah ? 'input-error' : ''}
          >
            <option value="">-- Pilih Golongan Darah --</option>
            {GOLONGAN_DARAH_OPTIONS.map((gol) => (
              <option key={gol} value={gol}>
                {gol}
              </option>
            ))}
          </select>
          {touched.golonganDarah && errors.golonganDarah && (
            <span className="field-error">{errors.golonganDarah}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="poliId">Poli Tujuan *</label>
          <select
            id="poliId"
            name="poliId"
            value={formData.poliId}
            onChange={handleRootChange}
            onBlur={() => handleBlur('poliId')}
            disabled={poliLoading}
            className={touched.poliId && errors.poliId ? 'input-error' : ''}
          >
            <option value="">
              {poliLoading ? 'Memuat daftar poli...' : '-- Pilih Poli --'}
            </option>
            {polis.map((poli) => (
              <option key={poli._id} value={poli._id}>
                {poli.kode} - {poli.nama}
              </option>
            ))}
          </select>
          {touched.poliId && errors.poliId && (
            <span className="field-error">{errors.poliId}</span>
          )}
        </div>
      </div>

      {/* State Bersarang: alamat.jalan & alamat.kota */}
      <fieldset className="nested-fieldset">
        <legend>Alamat Pasien (State Bersarang: alamat.jalan &amp; alamat.kota)</legend>
        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="alamat-jalan">Jalan (alamat.jalan) *</label>
            <input
              id="alamat-jalan"
              name="jalan"
              type="text"
              placeholder="Contoh: Jl. Jenderal Sudirman No. 12"
              value={formData.alamat.jalan}
              onChange={handleAlamatChange}
              onBlur={() => handleBlur('alamat.jalan')}
              className={
                touched['alamat.jalan'] && errors.alamat?.jalan ? 'input-error' : ''
              }
            />
            {touched['alamat.jalan'] && errors.alamat?.jalan && (
              <span className="field-error">{errors.alamat.jalan}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="alamat-kota">Kota (alamat.kota) *</label>
            <input
              id="alamat-kota"
              name="kota"
              type="text"
              placeholder="Contoh: Palembang"
              value={formData.alamat.kota}
              onChange={handleAlamatChange}
              onBlur={() => handleBlur('alamat.kota')}
              className={
                touched['alamat.kota'] && errors.alamat?.kota ? 'input-error' : ''
              }
            />
            {touched['alamat.kota'] && errors.alamat?.kota && (
              <span className="field-error">{errors.alamat.kota}</span>
            )}
          </div>
        </div>
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Save size={16} />
          <span>{submitting ? 'Menyimpan...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
