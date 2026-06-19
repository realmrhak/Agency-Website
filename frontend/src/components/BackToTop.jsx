import { useEffect, useState } from 'react';

/**
 * Floating "back to top" button that appears after the user scrolls 100px.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      type="button"
      className={`back-to-top d-flex align-items-center justify-content-center ${visible ? 'active' : ''}`}
      onClick={scrollTop}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up-short" />
    </button>
  );
}
