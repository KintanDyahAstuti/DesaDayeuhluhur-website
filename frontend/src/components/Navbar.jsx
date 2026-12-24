import { Link } from 'react-router-dom';
import { Building2, LogIn } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand">
          <Building2 color="#10b981" size={28} />
          <div>
            Dayeuhluhur
            <span>KECAMATAN TEMPURAN, KARAWANG</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link to="/">Beranda</Link>
          <Link to="/profil-desa">Profil Desa</Link>
          <Link to="/informasi">Informasi</Link>
          <Link to="/pesona">Pesona & UMKM</Link>
          <Link to="/kontak">Kontak</Link>
        </nav>

        <Link to="/admin" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <LogIn size={16} /> Portal Admin
        </Link>
      </div>
    </header>
  );
}
