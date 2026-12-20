import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="page page--narrow">
      <h1>Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}

export default NotFoundPage;
