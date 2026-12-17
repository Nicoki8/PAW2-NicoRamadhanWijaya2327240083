# 2327240083-frontend

Proyek Frontend React + Vite untuk **Kuis 2, Kuis 3, dan Tugas 4 PAW II**, mengonsumsi API **Sistem Klinik (Poli & Pasien)** dari repo UTS (`uts-paw2-2327240083Nico`).

- **NPM:** `2327240083`
- **Nama:** Nico

## Fitur Utama

1. **Kuis 2 – Build Tools (Vite):**
   - Struktur proyek modular (`src/api`, `src/components`, `src/context`, `src/layouts`, `src/pages`, `src/utils`).
   - Konfigurasi `vite.config.js` (port `5173`, alias `@`) dan `.env` (`VITE_API_BASE_URL`, `VITE_NPM`, `VITE_APP_NAME`).
   - Routing SPA (`react-router-dom`) dan tampilan data Poli serta Pasien (filter `golonganDarah`, `sort`, dan detail `populate` poli).
2. **Kuis 3 – Form & Validasi:**
   - Form Register (`/register`) dengan validasi sisi klien (`nama`, `email`, `password`, `confirmPassword`).
   - Form Data Pasien (`/pasien/tambah`, `/pasien/:id/edit`) dengan **state bersarang** (`alamat.jalan`, `alamat.kota`) dan validasi sisi klien.
3. **Tugas 4 – Axios & JWT:**
   - `axiosInstance` dengan request interceptor (`Authorization: Bearer <token>`) dan response interceptor (`401` auto-logout).
   - Halaman wajib login (`ProtectedRoute`).
   - CRUD lengkap Pasien (`GET`, `POST`, `PUT`, `DELETE`) dengan tombol **Hapus khusus role `admin`**.
4. **Identitas NPM:**
   - Badge `NPM: 2327240083` selalu tampil di Navbar, AuthLayout, dan Footer pada setiap halaman.

## Menjalankan Proyek

```bash
npm install
cp .env.example .env
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`.

## Endpoint Backend yang Diharapkan

- `POST /auth/register` -> `{ nama, email, password, role }`
- `POST /auth/login` -> `{ email, password }` mengembalikan `{ token, user: { id, nama, email, role } }`
- `GET /poli`, `POST /poli`, `DELETE /poli/:id`
- `GET /pasien` (query `golonganDarah`, `sort`), `GET /pasien/:id`, `POST /pasien`, `PUT /pasien/:id`, `DELETE /pasien/:id`
