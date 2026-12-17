export const GOLONGAN_DARAH_OPTIONS = ['A', 'B', 'AB', 'O'];

export function validateLoginForm(values) {
  const errors = {};
  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Format email tidak valid';
  }

  if (!values.password) {
    errors.password = 'Password wajib diisi';
  }

  return errors;
}

export function validateRegisterForm(values) {
  const errors = {};

  if (!values.nama.trim()) {
    errors.nama = 'Nama lengkap wajib diisi';
  } else if (values.nama.trim().length < 3) {
    errors.nama = 'Nama minimal 3 karakter';
  }

  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Format email tidak valid';
  }

  if (!values.password) {
    errors.password = 'Password wajib diisi';
  } else if (values.password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Konfirmasi password wajib diisi';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Konfirmasi password tidak cocok';
  }

  return errors;
}

export function validatePasienForm(values) {
  const errors = {
    alamat: {},
  };

  if (!values.noRekamMedis.trim()) {
    errors.noRekamMedis = 'No Rekam Medis wajib diisi';
  } else if (values.noRekamMedis.trim().length < 3) {
    errors.noRekamMedis = 'No Rekam Medis minimal 3 karakter';
  }

  if (!values.nama.trim()) {
    errors.nama = 'Nama pasien wajib diisi';
  } else if (values.nama.trim().length < 2) {
    errors.nama = 'Nama pasien minimal 2 karakter';
  }

  if (values.umur === '' || values.umur === null || values.umur === undefined) {
    errors.umur = 'Umur wajib diisi';
  } else {
    const num = Number(values.umur);
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      errors.umur = 'Umur harus berupa angka';
    } else if (num < 0) {
      errors.umur = 'Umur minimal adalah 0';
    } else if (num > 150) {
      errors.umur = 'Umur maksimal adalah 150';
    }
  }

  if (!values.golonganDarah.trim()) {
    errors.golonganDarah = 'Golongan darah wajib dipilih';
  } else if (!GOLONGAN_DARAH_OPTIONS.includes(values.golonganDarah.trim().toUpperCase())) {
    errors.golonganDarah = 'Pilih golongan darah yang valid (A, B, AB, O)';
  }

  if (!values.alamat?.jalan?.trim()) {
    errors.alamat.jalan = 'Alamat jalan wajib diisi';
  }

  if (!values.alamat?.kota?.trim()) {
    errors.alamat.kota = 'Kota wajib diisi';
  }

  if (!values.poliId) {
    errors.poliId = 'Poli tujuan wajib dipilih';
  }

  const hasAlamatError = Object.keys(errors.alamat).length > 0;
  if (!hasAlamatError) {
    delete errors.alamat;
  }

  return errors;
}

export function hasFormErrors(errors) {
  return Object.keys(errors).length > 0;
}

export function validatePoliForm(values) {
  const errors = {};
  if (!values.kode.trim()) {
    errors.kode = 'Kode poli wajib diisi';
  } else if (values.kode.trim().length < 2) {
    errors.kode = 'Kode poli minimal 2 karakter';
  }

  if (!values.nama.trim()) {
    errors.nama = 'Nama poli wajib diisi';
  }
  return errors;
}
