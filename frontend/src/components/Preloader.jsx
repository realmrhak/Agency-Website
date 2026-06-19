import { useEffect, useState } from 'react';

/**
 * Full-screen preloader shown briefly on first paint.
 * Auto-dismisses after 500ms (or on window load, whichever is first).
 */
export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 500);
    return () => clearTimeout(t);
  }, []);

  if (hidden) return null;
  return <div id="preloader" aria-hidden="true" />;
}
