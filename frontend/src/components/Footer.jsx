import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../lib/data.js';
import { buildNewsletterMailto } from '../lib/emailjs.js';

/**
 * Site footer with company info, quick links, services, and newsletter form.
 *
 * The newsletter form opens the visitor's email client pre-filled with a
 * subscribe request (mailto: link) — no backend or third-party service needed.
 */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    // Open the visitor's email client with a pre-filled subscribe request.
    const mailto = buildNewsletterMailto(email);
    window.location.href = mailto;
    setStatus({
      type: 'success',
      message: 'Your email client should now open with a subscribe request. Just hit send!',
    });
    setEmail('');
  }

  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="footer-info">
                <Link to="/">
                  <h3 style={{ color: 'white' }}>
                    <span className="footer-span" style={{ fontSize: '30px' }}>MJ</span>
                    &nbsp;Programmers
                  </h3>
                </Link>
                <p>
                  <br />
                  <strong>Address: {site.address}</strong><br />
                  <strong>Phone: {site.phone}</strong><br />
                  <strong>Email: {site.email}</strong><br />
                </p>
                <div className="social-links mt-3">
                  <a href={site.social.facebook} className="facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-facebook" />
                  </a>
                  <a href={site.social.instagram} className="instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-instagram" />
                  </a>
                  <a href={site.social.linkedin} className="linkedin" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-linkedin" />
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-links">
              <h4>Useful Links</h4>
              <ul>
                <li><i className="bx bx-chevron-right" /> <Link to="/">Home</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/about">About us</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/services">Services</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/team">Team</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/contact">Contact us</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6 footer-links">
              <h4>Our Services</h4>
              <ul>
                <li><i className="bx bx-chevron-right" /> <Link to="/services/game-development">Game Development</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/services/web-development">Web Development</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/services/seo-aso">SEO / ASO</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/services/software-development">Software Development</Link></li>
                <li><i className="bx bx-chevron-right" /> <Link to="/services/customer-services">Customer Services</Link></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6 footer-newsletter">
              <h4>Our Newsletter</h4>
              <p>By subscribing to our mailing list you will always get latest news and updates from us.</p>
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                />
                <input type="submit" value="Subscribe" />
              </form>
              {status.message && (
                <p style={{ marginTop: 8, fontSize: 13, color: status.type === 'success' ? '#18d26e' : '#ed3c0d' }}>
                  {status.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="copyright">
          <strong><span>MJ-Programmers</span></strong> &copy; Copyright {site.copyrightYear}. All Rights Reserved
        </div>
        <div className="credits">
          Designed by <Link to="/">MJ Programmers</Link>
        </div>
      </div>
    </footer>
  );
}
