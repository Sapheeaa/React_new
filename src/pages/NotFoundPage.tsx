import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <span className="catalog-badge">LOST IN THE MULTIVERSE</span>
      <h1 className="not-found-code">404</h1>
      <h2 className="not-found-title">Page not found</h2>
      <p className="not-found-text">This page might be in another dimension.</p>
      <Link to="/characters" className="about-back-link">
        ← Go back to catalog
      </Link>
    </div>
  );
}
export default NotFoundPage;
