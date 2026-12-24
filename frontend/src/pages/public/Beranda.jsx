import { Link } from 'react-router-dom';
import { Newspaper, Store, MapPin } from 'lucide-react';

export default function Beranda() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Selamat Datang di <span>Desa Dayeuhluhur</span></h1>
          <p>
            Portal informasi dan layanan digital resmi Desa Dayeuhluhur, Kecamatan Tempuran, Kabupaten Karawang.
            Transparansi informasi, potensi lokal, dan layanan masyarakat dalam satu tempat.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/profil-desa" className="btn-primary">Lihat Profil Desa</Link>
            <Link to="/kontak" className="btn-primary" style={{ backgroundColor: '#1e293b' }}>Kontak & Layanan</Link>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid-3">
          <div className="card">
            <Newspaper color="#10b981" size={24} style={{ marginBottom: '0.75rem' }} />
            <h3>Berita & Pengumuman</h3>
            <p>Informasi terbaru kegiatan warga, jadwal pelayanan, dan pengumuman resmi pemerintah desa.</p>
          </div>
          <div className="card">
            <Store color="#10b981" size={24} style={{ marginBottom: '0.75rem' }} />
            <h3>Potensi & UMKM Desa</h3>
            <p>Katalog produk unggulan masyarakat dan potensi lokal yang ada di Desa Dayeuhluhur.</p>
          </div>
          <div className="card">
            <MapPin color="#10b981" size={24} style={{ marginBottom: '0.75rem' }} />
            <h3>Layanan & Pengaduan</h3>
            <p>Panduan syarat administrasi kependudukan serta kanal aspirasi warga desa.</p>
          </div>
        </div>
      </section>
    </>
  );
}
