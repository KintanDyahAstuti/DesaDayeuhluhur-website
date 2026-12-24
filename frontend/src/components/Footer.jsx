export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <strong>Pemerintah Desa Dayeuhluhur</strong>
          <p style={{ marginTop: '0.4rem', opacity: 0.85 }}>
            Kecamatan Tempuran, Kabupaten Karawang, Jawa Barat.
          </p>
        </div>
        <div style={{ opacity: 0.85 }}>
          © 2026 KKN Desa Dayeuhluhur — Portal Resmi Desa
        </div>
      </div>
    </footer>
  );
}
