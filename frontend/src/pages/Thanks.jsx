import { Link } from 'react-router-dom';

/**
 * Thank-you page shown after a successful contact form submission.
 * (Currently the contact form shows inline success feedback; this page is
 * kept for marketing campaigns that may link directly to /thanks.)
 */
export default function Thanks() {
  return (
    <div className="thanks-page">
      <div className="container">
        <h1><span>Thank you!</span></h1>
        <h2>Your message has been sent.</h2>
        <p style={{ color: '#666', maxWidth: 500, margin: '0 auto 24px' }}>
          We appreciate you reaching out. Our team will get back to you within 1-2 business days.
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
