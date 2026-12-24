import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/public/Beranda';

function PlaceholderPage({ title, desc }) {
  return (
    <div className="container">
      <div className="page-header">
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      <div className="card">
        <p>Konten halaman <strong>{title}</strong> siap diisi nanti (tinggal sambungkan ke database/API).</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ minHeight: '70vh' }}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/profil-desa" element={<PlaceholderPage title="Profil Desa Dayeuhluhur" desc="Sejarah singkat, visi & misi, struktur aparatur, dan data demografi warga." />} />
          <Route path="/informasi" element={<PlaceholderPage title="Informasi & Berita Desa" desc="Kumpulan berita kegiatan dan pengumuman resmi." />} />
          <Route path="/pesona" element={<PlaceholderPage title="Pesona & UMKM Desa" desc="Daftar produk UMKM lokal dan potensi desa." />} />
          <Route path="/kontak" element={<PlaceholderPage title="Kontak & Layanan Desa" desc="Alamat kantor desa, jam pelayanan, dan persyaratan administrasi." />} />
          <Route path="/admin" element={<PlaceholderPage title="Portal Admin Desa" desc="Halaman login untuk mengelola berita, galeri, dan data desa." />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
