import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * Scrolls the window to the top on every route change.
 * Without this, navigating to a new page keeps the scroll position of the
 * previous page — confusing UX.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);
  return null;
}
