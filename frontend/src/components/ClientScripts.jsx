import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Replaces the original `main.js` from the BootstrapMade template.
 * Wires up AOS (Animate On Scroll), Swiper sliders, and GLightbox after
 * every route change.
 *
 * Vendor scripts are loaded via <script defer> in index.html, so they may
 * not be ready on first render — we poll for them with a small interval.
 */
export default function ClientScripts() {
  const location = useLocation();
  const initialisedRef = useRef(new Set());

  // Wait for a global to be available, then call cb.
  function waitForGlobal(name, cb, attempts = 0) {
    if (window[name]) {
      cb();
    } else if (attempts < 40) {
      // ~2s total wait (40 × 50ms)
      setTimeout(() => waitForGlobal(name, cb, attempts + 1), 50);
    }
  }

  useLayoutEffect(() => {
    // Refresh AOS so animations fire for newly-mounted content.
    waitForGlobal('AOS', () => {
      if (!initialisedRef.current.has('aos')) {
        window.AOS.init({ duration: 1000, easing: 'ease-in-out', once: true, mirror: false });
        initialisedRef.current.add('aos');
      } else {
        window.AOS.refresh();
      }
    });

    // Init / refresh Swiper sliders. We re-init on every route change because
    // React unmounts/remounts the slider DOM nodes between routes.
    waitForGlobal('Swiper', () => {
      ['.testimonials-slider', '.clients-slider', '.portfolio-details-slider'].forEach((sel) => {
        document.querySelectorAll(sel).forEach((el, idx) => {
          const instanceKey = `${sel}-${location.pathname}-${idx}`;
          // Skip if already initialised for this route (StrictMode double-mount)
          if (initialisedRef.current.has(instanceKey)) return;
          initialisedRef.current.add(instanceKey);

          // Find or create the pagination element INSIDE this slider.
          let pagEl = el.querySelector('.swiper-pagination');
          if (!pagEl) {
            pagEl = document.createElement('div');
            pagEl.className = 'swiper-pagination';
            el.appendChild(pagEl);
          }

          // eslint-disable-next-line no-new
          new window.Swiper(el, {
            speed: sel === '.testimonials-slider' ? 600 : 400,
            loop: true,
            autoplay: { delay: 5000, disableOnInteraction: false },
            slidesPerView: 'auto',
            spaceBetween: 30,
            pagination: {
              el: pagEl,
              clickable: true,
              renderBullet: (index, className) => `<span class="${className}"></span>`,
            },
            breakpoints: sel === '.clients-slider' ? {
              320: { slidesPerView: 2, spaceBetween: 40 },
              480: { slidesPerView: 3, spaceBetween: 60 },
              640: { slidesPerView: 4, spaceBetween: 80 },
              992: { slidesPerView: 6, spaceBetween: 120 },
            } : undefined,
          });
        });
      });
    });

    // Init GLightbox on portfolio lightbox links.
    waitForGlobal('GLightbox', () => {
      if (!initialisedRef.current.has('glightbox')) {
        initialisedRef.current.add('glightbox');
        window.GLightbox({ selector: '.portfolio-lightbox' });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Clear the initialised set on route change so sliders get re-initialised
  // for the new page's DOM nodes.
  useEffect(() => {
    return () => {
      // Clean up keys specific to the route we're leaving
      const prefix = `-${location.pathname}-`;
      initialisedRef.current.forEach((key) => {
        if (key.includes(prefix)) {
          initialisedRef.current.delete(key);
        }
      });
    };
  }, [location.pathname]);

  // Refresh AOS after fonts/images load.
  useEffect(() => {
    const onLoad = () => window.AOS && window.AOS.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return null;
}
