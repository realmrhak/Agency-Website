import { Link } from 'react-router-dom';

/**
 * 404 page shown for any unknown route.
 * (Also reused by ServiceDetail when an unknown slug is requested.)
 */
export default function NotFound() {
  return (
    <div className="thanks-page">
      <div className="container">
        <h1><span>404</span></h1>
        <h2>Oops! The page you&apos;re looking for doesn&apos;t exist.</h2>
        <p style={{ color: '#666', maxWidth: 500, margin: '0 auto 24px' }}>
          The page may have been moved, deleted, or the URL might be mistyped.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            background: '#ffc451',
            color: '#151515',
            fontWeight: 600,
            padding: '12px 32px',
            borderRadius: 4,
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
