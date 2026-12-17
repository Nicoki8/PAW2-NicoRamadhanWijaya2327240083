export default function Footer() {
  const npm = import.meta.env.VITE_NPM || '2327240083';
  const appName = import.meta.env.VITE_APP_NAME || 'Sistem Informasi Klinik PAW II';

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>{appName} &bull; Frontend React + Vite</span>
        <span className="footer-npm">
          Mahasiswa: <strong>Nico ({npm})</strong>
        </span>
      </div>
    </footer>
  );
}
